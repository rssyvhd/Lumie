import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, ArrowRight, ArrowUpLeft, Loader2, MailCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/features/auth/AuthProvider'
import { translateAuthError } from '@/features/auth/authErrors'
import { validateEmail } from '@/features/auth/validation'
import { SUPABASE_SETUP_MESSAGE } from '@/lib/supabase'

export default function ForgotPasswordPage() {
  const { sendPasswordReset, configured } = useAuth()
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setFormError(null)
    const emailError = validateEmail(email)
    setError(emailError)
    if (emailError) return

    setSubmitting(true)
    try {
      await sendPasswordReset(email)
      setSent(true)
    } catch (caught) {
      setFormError(translateAuthError(caught))
    } finally {
      setSubmitting(false)
    }
  }

  if (sent) {
    return (
      <div className="text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-porcelain text-gold-deep">
          <MailCheck className="h-6 w-6" strokeWidth={1.5} />
        </span>
        <h1 className="mt-6 text-[1.6rem] font-semibold text-brown">لینک بازیابی ارسال شد</h1>
        <p className="mt-3 text-sm leading-[1.95] text-brown/60">
          اگر <span dir="ltr" className="font-medium text-brown">{email}</span> در سیستم ثبت شده باشد، ایمیلی حاوی
          لینک بازیابی دریافت می‌کنید. لینک تا ۶۰ دقیقه معتبر است.
        </p>
        <Button to="/login" className="mt-8" fullWidth size="lg" variant="outline">
          بازگشت به ورود
          <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
        </Button>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-[1.8rem] font-semibold text-brown">بازیابی رمز عبور</h1>
      <p className="mt-2 text-sm leading-relaxed text-brown/55">
        ایمیل حساب خود را وارد کنید تا لینک تعیین رمز جدید برایتان ارسال شود.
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
          label="ایمیل"
          type="email"
          dir="ltr"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setError(null)
          }}
          error={error}
          placeholder="you@example.com"
          className="text-start"
          required
        />

        <Button type="submit" fullWidth size="lg" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} />
              در حال ارسال…
            </>
          ) : (
            <>
              ارسال لینک بازیابی
              <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
            </>
          )}
        </Button>
      </form>

      <Link
        to="/login"
        className="mt-7 inline-flex items-center gap-2 text-xs text-brown/60 transition-colors hover:text-brown"
      >
        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
        بازگشت به صفحه ورود
      </Link>
    </div>
  )
}
