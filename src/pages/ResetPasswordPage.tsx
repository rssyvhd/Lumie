import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, ArrowUpLeft, CheckCircle2, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/features/auth/AuthProvider'
import { translateAuthError } from '@/features/auth/authErrors'
import { validateConfirmPassword, validatePassword } from '@/features/auth/validation'
import type { FieldErrors } from '@/features/auth/validation'

export default function ResetPasswordPage() {
  const { updatePassword, session, initialising, configured, signOut } = useAuth()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setFormError(null)

    const nextErrors: FieldErrors = {}
    const passwordError = validatePassword(password)
    const confirmError = validateConfirmPassword(password, confirm)
    if (passwordError) nextErrors.password = passwordError
    if (confirmError) nextErrors.confirm = confirmError
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    try {
      await updatePassword(password)
      await signOut()
      setDone(true)
    } catch (error) {
      setFormError(translateAuthError(error))
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <div className="text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-700/25 bg-emerald-700/8 text-emerald-800">
          <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
        </span>
        <h1 className="mt-6 text-[1.6rem] font-semibold text-brown">رمز عبور تغییر کرد</h1>
        <p className="mt-3 text-sm leading-[1.95] text-brown/60">
          اکنون می‌توانید با رمز جدید وارد حساب خود شوید.
        </p>
        <Button to="/login" className="mt-8" fullWidth size="lg">
          ورود با رمز جدید
          <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
        </Button>
      </div>
    )
  }

  const linkInvalid = configured && !initialising && !session

  return (
    <div>
      <h1 className="text-[1.8rem] font-semibold text-brown">تعیین رمز عبور جدید</h1>
      <p className="mt-2 text-sm leading-relaxed text-brown/55">
        رمز تازه‌ای برای حساب خود انتخاب کنید. پس از ذخیره، با رمز جدید وارد شوید.
      </p>

      {linkInvalid ? (
        <div
          role="alert"
          className="mt-6 flex items-start gap-2.5 rounded-xl border border-rose/30 bg-rose/10 px-4 py-3 text-xs leading-relaxed text-rose"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.7} />
          لینک بازیابی معتبر نیست یا منقضی شده است. لطفاً دوباره درخواست بازیابی ثبت کنید.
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
          label="رمز عبور جدید"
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
          label="تکرار رمز عبور جدید"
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

        <Button type="submit" fullWidth size="lg" disabled={submitting || !configured || linkInvalid}>
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} />
              در حال ذخیره…
            </>
          ) : (
            'ذخیره رمز جدید'
          )}
        </Button>
      </form>

      <p className="mt-7 text-center text-xs text-brown/55">
        لینک را دوباره می‌خواهید؟{' '}
        <Link to="/forgot-password" className="font-medium text-gold-deep hover:underline">
          درخواست بازیابی جدید
        </Link>
      </p>
    </div>
  )
}
