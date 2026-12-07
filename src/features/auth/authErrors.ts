/**
 * Persian messages for Supabase auth failures.
 * Supabase returns English `message` strings; we translate the ones a user can
 * actually hit and fall back to a generic sentence.
 */
export function translateAuthError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error ?? '')
  const lower = message.toLowerCase()

  if (lower.includes('invalid login credentials')) return 'ایمیل یا رمز عبور نادرست است.'
  if (lower.includes('email not confirmed')) return 'ایمیل شما هنوز تأیید نشده است. لینک تأیید را در صندوق ورودی خود بررسی کنید.'
  if (lower.includes('user already registered') || lower.includes('already been registered'))
    return 'این ایمیل قبلاً ثبت شده است. وارد شوید یا رمز عبور را بازیابی کنید.'
  if (lower.includes('password should be at least')) return 'رمز عبور باید حداقل ۶ کاراکتر باشد.'
  if (lower.includes('password is too short')) return 'رمز عبور کوتاه است. رمز قوی‌تری انتخاب کنید.'
  if (lower.includes('weak password')) return 'رمز عبور انتخابی به‌اندازه کافی قوی نیست.'
  if (lower.includes('rate limit') || lower.includes('only request this after') || lower.includes('too many'))
    return 'تعداد درخواست‌ها زیاد است. لطفاً چند دقیقه بعد دوباره تلاش کنید.'
  if (lower.includes('unable to validate email') || lower.includes('invalid email')) return 'ایمیل وارد شده معتبر نیست.'
  if (lower.includes('signups not allowed') || lower.includes('signup is disabled'))
    return 'ثبت‌نام در این لحظه غیرفعال است. لطفاً بعداً تلاش کنید.'
  if (lower.includes('same password')) return 'رمز جدید باید با رمز قبلی متفاوت باشد.'
  if (lower.includes('session') && lower.includes('expired'))
    return 'نشست شما منقضی شده است. لطفاً دوباره وارد شوید.'
  if (lower.includes('failed to fetch') || lower.includes('network') || lower.includes('load failed'))
    return 'ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کنید.'
  if (lower.includes('vite_supabase') || lower.includes('supabase هنوز تنظیم نشده'))
    return 'اتصال به Supabase هنوز تنظیم نشده است. کلیدهای عمومی پروژه را در متغیرهای محیطی قرار دهید.'

  return 'خطایی رخ داد. لطفاً دوباره تلاش کنید.'
}
