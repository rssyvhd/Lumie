import { requireSupabase } from '@/lib/supabase'
import type { CartLine } from '@/types'

export const MAX_CART_QUANTITY = 10

/**
 * Cart persistence for signed-in users.
 *
 * Row Level Security keeps every row scoped to `auth.uid()`; the stock trigger
 * in the database rejects a line larger than the live stock, so the checks in
 * the provider are only for friendly, immediate feedback.
 */
export async function fetchServerCart(userId: string): Promise<CartLine[]> {
  const client = requireSupabase()
  const { data, error } = await client
    .from('cart_items')
    .select('product_id, quantity')
    .eq('user_id', userId)
    .order('created_at', { ascending: true })

  if (error) throw error

  return ((data ?? []) as { product_id: string; quantity: number }[]).map((row) => ({
    productId: row.product_id,
    quantity: row.quantity,
  }))
}

export async function upsertCartLine(userId: string, productId: string, quantity: number): Promise<void> {
  const client = requireSupabase()
  const { error } = await client
    .from('cart_items')
    .upsert(
      { user_id: userId, product_id: productId, quantity },
      { onConflict: 'user_id,product_id' },
    )
  if (error) throw error
}

export async function deleteCartLine(userId: string, productId: string): Promise<void> {
  const client = requireSupabase()
  const { error } = await client
    .from('cart_items')
    .delete()
    .eq('user_id', userId)
    .eq('product_id', productId)
  if (error) throw error
}

export async function clearServerCart(userId: string): Promise<void> {
  const client = requireSupabase()
  const { error } = await client.from('cart_items').delete().eq('user_id', userId)
  if (error) throw error
}

/**
 * Fold the guest cart into the signed-in cart once, clamped to live stock.
 */
export async function mergeGuestCart(
  userId: string,
  serverLines: CartLine[],
  guestLines: CartLine[],
  stockById: Map<string, number>,
): Promise<CartLine[]> {
  const merged = new Map(serverLines.map((line) => [line.productId, line.quantity]))

  for (const line of guestLines) {
    const stock = stockById.get(line.productId) ?? 0
    if (stock <= 0) continue
    const quantity = Math.min(MAX_CART_QUANTITY, (merged.get(line.productId) ?? 0) + line.quantity, stock)
    if (quantity < 1) continue
    await upsertCartLine(userId, line.productId, quantity)
    merged.set(line.productId, quantity)
  }

  return [...merged].map(([productId, quantity]) => ({ productId, quantity }))
}
