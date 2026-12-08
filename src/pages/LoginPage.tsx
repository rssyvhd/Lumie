import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { AlertCircle, ArrowUpLeft, CheckCircle2, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/features/auth/AuthProvider'
import { translateAuthError } from '@/features/auth/authErrors'
import { validateEmail, validateLoginPassword } from '@/features/auth/validation'
import { SUPABASE_SETUP_MESSAGE } from '@/lib/supabase'
import type { FieldErrors } from '@/features/auth/validation'

export default function LoginPage() {
  const { signIn, user, configured, initialising } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const verified = params.get('verified') === '1'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const from = (location.state as { from?: string } | null)?.from ?? '/profile'

  if (!initialising && user) return <Navigate to={from} replace />

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setFormError(null)

    const nextErrors: FieldErrors = {}
    const emailError = validateEmail(email)
    const passwordError = validateLoginPassword(password)
    if (emailError) nextErrors.email = emailError
    if (passwordError) nextErrors.password = passwordError
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    try {
      await signIn(email, password)
      navigate(from, { replace: true })
    } catch (error) {
      setFormError(translateAuthError(error))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <h1 className="text-[1.8rem] font-semibold text-brown">ورود به حساب</h1>
      <p className="mt-2 text-sm leading-relaxed text-brown/55">
        به حلقه لومیه خوش آمدید. سفارش‌ها و اطلاعات حساب شما اینجاست.
      </p>

      {verified ? (
        <div
          role="status"
          className="mt-6 flex items-start gap-2.5 rounded-xl border border-emerald-700/20 bg-emerald-700/8 px-4 py-3 text-xs leading-relaxed text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.7} />
          ایمیل شما با موفقیت تأیید شد. اکنون می‌توانید وارد شوید.
        </div>
      ) : null}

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
          autoComplete="current-password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value)
            setErrors((current) => ({ ...current, password: '' }))
          }}
          error={errors.password}
          placeholder="••••••••"
          labelAction={
            <Link to="/forgot-password" className="text-xs text-gold-deep hover:underline">
              رمز عبور را فراموش کرده‌اید؟
            </Link>
          }
          required
        />

        <Button type="submit" fullWidth size="lg" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} />
              در حال ورود…
            </>
          ) : (
            <>
              ورود به حساب
              <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
            </>
          )}
        </Button>
      </form>

      <p className="mt-7 text-center text-xs text-brown/55">
        حساب کاربری ندارید؟{' '}
        <Link to="/register" className="font-medium text-gold-deep hover:underline">
          ثبت‌نام کنید
        </Link>
      </p>
    </div>
  )
}
