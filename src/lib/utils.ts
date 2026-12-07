export { clsx as cn } from './clsx'

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

/** Converts latin digits inside a string to Persian digits. */
export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => FA_DIGITS[Number(digit)])
}

const priceFormatter = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 })

/** 380000 -> "۳۸۰٬۰۰۰" */
export function formatNumber(value: number): string {
  return priceFormatter.format(Math.round(value))
}

/** 380000 -> "۳۸۰٬۰۰۰ تومان" */
export function formatToman(value: number): string {
  return `${formatNumber(value)} تومان`
}

export function discountPercent(price: number, compareAt?: number | null): number | null {
  if (!compareAt || compareAt <= price) return null
  return Math.round(((compareAt - price) / compareAt) * 100)
}

export function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9\-\u0600-\u06FF]/g, '')
}

export const isValidEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(value.trim())

export function scrollToTop(): void {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
