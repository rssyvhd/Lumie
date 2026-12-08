import { isValidEmail } from '@/lib/utils'

export type FieldErrors = Record<string, string>

export function validateFullName(value: string): string | null {
  const name = value.trim()
  if (!name) return 'نام و نام خانوادگی را وارد کنید.'
  if (name.length < 3) return 'نام باید حداقل ۳ کاراکتر باشد.'
  if (!/^[\u0600-\u06FFa-zA-Z\s'.-]+$/.test(name)) return 'نام فقط می‌تواند شامل حروف باشد.'
  return null
}

export function validateEmail(value: string): string | null {
  if (!value.trim()) return 'ایمیل را وارد کنید.'
  if (!isValidEmail(value)) return 'ایمیل وارد شده معتبر نیست.'
  return null
}

export function validatePassword(value: string): string | null {
  if (!value) return 'رمز عبور را وارد کنید.'
  if (value.length < 8) return 'رمز عبور باید حداقل ۸ کاراکتر باشد.'
  if (!/[A-Za-z\u0600-\u06FF]/.test(value) || !/\d/.test(value))
    return 'رمز عبور باید شامل حرف و عدد باشد.'
  return null
}

export function validateConfirmPassword(password: string, confirm: string): string | null {
  if (!confirm) return 'تکرار رمز عبور را وارد کنید.'
  if (password !== confirm) return 'تکرار رمز عبور با رمز عبور یکسان نیست.'
  return null
}

export function validateLoginPassword(value: string): string | null {
  if (!value) return 'رمز عبور را وارد کنید.'
  return null
}
