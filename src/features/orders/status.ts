import type { OrderStatus } from '@/types'

type Tone = 'gold' | 'ember' | 'brown' | 'cream' | 'muted'

const LABELS: Record<OrderStatus, string> = {
  pending: 'در انتظار تأیید',
  confirmed: 'تأیید شده',
  processing: 'در حال آماده‌سازی',
  shipped: 'ارسال شده',
  delivered: 'تحویل شده',
  cancelled: 'لغو شده',
}

const TONES: Record<OrderStatus, Tone> = {
  pending: 'gold',
  confirmed: 'gold',
  processing: 'ember',
  shipped: 'brown',
  delivered: 'muted',
  cancelled: 'muted',
}

export function orderStatusLabel(status: string): string {
  return LABELS[status as OrderStatus] ?? status
}

export function orderStatusTone(status: string): Tone {
  return TONES[status as OrderStatus] ?? 'muted'
}

export const ORDER_STATUS_OPTIONS: OrderStatus[] = [
  'pending',
  'confirmed',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
]
