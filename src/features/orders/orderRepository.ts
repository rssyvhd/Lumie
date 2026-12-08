import { requireSupabase } from '@/lib/supabase'
import type { Order } from '@/types'

export interface PlaceOrderInput {
  requestId: string
  fullName: string
  phone: string
  address: string
}

export interface PlaceOrderResult {
  id: string
  order_number: string
  subtotal: number
  total: number
  duplicate: boolean
}

const ORDER_SELECT =
  'id, order_number, status, customer_name, phone, shipping_address, subtotal, shipping_cost, total, payment_method, created_at, order_items(id, order_id, product_id, product_name, unit_price, quantity, line_total)'

/**
 * Creates the order atomically in Postgres.
 *
 * The function re-reads every price from `products`, verifies stock, inserts
 * the order and its items, decrements inventory and clears the cart in a single
 * transaction. Nothing the browser sends about money is trusted.
 */
export async function placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
  const client = requireSupabase()
  const { data, error } = await client.rpc('place_order', {
    p_request_id: input.requestId,
    p_customer_name: input.fullName,
    p_phone: input.phone,
    p_shipping_address: input.address,
  })

  if (error) throw error
  return data as PlaceOrderResult
}

export async function fetchOrders(): Promise<Order[]> {
  const client = requireSupabase()
  const { data, error } = await client
    .from('orders')
    .select(ORDER_SELECT)
    .order('created_at', { ascending: false })

  if (error) throw error
  return (data ?? []) as unknown as Order[]
}

const ORDER_ERRORS: Record<string, string> = {
  empty_cart: 'سبد خرید شما خالی است؛ ابتدا محصولی انتخاب کنید.',
  not_authenticated: 'برای ثبت سفارش باید وارد حساب کاربری شوید.',
  invalid_name: 'نام و نام خانوادگی را کامل وارد کنید.',
  invalid_phone: 'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.',
  invalid_address: 'نشانی ارسال را کامل‌تر وارد کنید.',
  product_unavailable: 'یکی از محصولات سبد دیگر در دسترس نیست. سبد خرید را بازبینی کنید.',
}

/** Turns a Postgres/RPC error into a message a customer can act on. */
export function translateOrderError(error: unknown): string {
  const message =
    typeof error === 'object' && error !== null && 'message' in error
      ? String((error as { message?: unknown }).message ?? '')
      : ''

  if (message.startsWith('insufficient_stock')) {
    const name = message.split(':')[1]?.trim()
    return name
      ? `موجودی «${name}」 کافی نیست. تعداد را در سبد خرید کاهش دهید و دوباره تلاش کنید.`
      : 'موجودی یکی از محصولات سبد کافی نیست. سبد خرید را بازبینی کنید.'
  }

  if (ORDER_ERRORS[message]) return ORDER_ERRORS[message]

  return 'ثبت سفارش انجام نشد. اتصال اینترنت را بررسی کنید و دوباره تلاش کنید.'
}
