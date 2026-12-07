import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { AlertCircle, ArrowUpLeft, Loader2, MailCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/features/auth/AuthProvider'
import { translateAuthError } from '@/features/auth/authErrors'
import {
  validateConfirmPassword,
  validateEmail,
  validateFullName,
  validatePassword,
} from '@/features/auth/validation'
import { SUPABASE_SETUP_MESSAGE } from '@/lib/supabase'
import type { FieldErrors } from '@/features/auth/validation'

export default function RegisterPage() {
  const { signUp, user, configured, initialising } = useAuth()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [awaitingConfirmation, setAwaitingConfirmation] = useState(false)

  if (!initialising && user) return <Navigate to="/profile" replace />

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setFormError(null)

    const nextErrors: FieldErrors = {}
    const nameError = validateFullName(fullName)
    const emailError = validateEmail(email)
    const passwordError = validatePassword(password)
    const confirmError = validateConfirmPassword(password, confirm)
    if (nameError) nextErrors.fullName = nameError
    if (emailError) nextErrors.email = emailError
    if (passwordError) nextErrors.password = passwordError
    if (confirmError) nextErrors.confirm = confirmError
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    try {
      const result = await signUp({ fullName, email, password })
      if (result.duplicate) {
        setFormError('این ایمیل قبلاً ثبت شده است. وارد شوید یا رمز عبور را بازیابی کنید.')
        return
      }
      if (result.needsEmailConfirmation) {
        setAwaitingConfirmation(true)
        return
      }
      navigate('/profile', { replace: true })
    } catch (error) {
      setFormError(translateAuthError(error))
    } finally {
      setSubmitting(false)
    }
  }

  if (awaitingConfirmation) {
    return (
      <div className="text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-porcelain text-gold-deep">
          <MailCheck className="h-6 w-6" strokeWidth={1.5} />
        </span>
        <h1 className="mt-6 text-[1.6rem] font-semibold text-brown">ایمیل تأیید ارسال شد</h1>
        <p className="mt-3 text-sm leading-[1.95] text-brown/60">
          یک لینک تأیید به <span dir="ltr" className="font-medium text-brown">{email}</span> فرستادیم. برای فعال‌سازی
          حساب، لینک را باز کنید و سپس وارد شوید.
        </p>
        <Button to="/login" className="mt-8" fullWidth size="lg">
          رفتن به صفحه ورود
          <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
        </Button>
        <p className="mt-4 text-[0.7rem] text-brown/45">
          ایمیل را دریافت نکردید؟ پوشه اسپم را بررسی کنید یا دوباره ثبت‌نام کنید.
        </p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-[1.8rem] font-semibold text-brown">ساخت حساب کاربری</h1>
      <p className="mt-2 text-sm leading-relaxed text-brown/55">
        عضویت در لومیه رایگان است و فقط چند ثانیه وقت می‌گیرد.
      </p>

      {!configured ? (
        <div
          role="alert"
          className="mt-6 flex items-start gap-2.5 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-xs leading-relaxed text-brown/75"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.7} />
          {SUPABASE_SETUP_MESSAGE}
        </div>
      ) : null}

      {formError ? (
        <div
          role="alert"
          aria-live="polite"
          className="mt-6 flex items-start gap-2.5 rounded-xl border border-rose/30 bg-rose/10 px-4 py-3 text-xs leading-relaxed text-rose"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.7} />
          {formError}
        </div>
      ) : null}

      <form onSubmit={submit} noValidate className="mt-7 space-y-5">
        <Input
          label="نام و نام خانوادگی"
          autoComplete="name"
          value={fullName}
          onChange={(event) => {
            setFullName(event.target.value)
            setErrors((current) => ({ ...current, fullName: '' }))
          }}
          error={errors.fullName}
          placeholder="مثلاً سارا احمدی"
          required
        />

        <Input
          label="ایمیل"
          type="email"
          dir="ltr"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setErrors((current) => ({ ...current, email: '' }))
          }}
          error={errors.email}
          placeholder="you@example.com"
          className="text-start"
          required
        />

        <Input
          label="رمز عبور"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value)
            setErrors((current) => ({ ...current, password: '', confirm: '' }))
          }}
          error={errors.password}
          hint="حداقل ۸ کاراکتر، شامل حرف و عدد."
          placeholder="••••••••"
          required
        />

        <Input
          label="تکرار رمز عبور"
          type="password"
          autoComplete="new-password"
          value={confirm}
          onChange={(event) => {
            setConfirm(event.target.value)
            setErrors((current) => ({ ...current, confirm: '' }))
          }}
          error={errors.confirm}
          placeholder="••••••••"
          required
        />

        <Button type="submit" fullWidth size="lg" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} />
              در حال ساخت حساب…
            </>
          ) : (
            <>
              ثبت‌نام
              <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
            </>
          )}
        </Button>
      </form>

      <p className="mt-7 text-center text-xs text-brown/55">
        قبلاً ثبت‌نام کرده‌اید؟{' '}
        <Link to="/login" className="font-medium text-gold-deep hover:underline">
          وارد شوید
        </Link>
      </p>
    </div>
  )
}
