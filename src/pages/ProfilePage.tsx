import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpLeft, CheckCircle2, LogOut, Package, Shield, User } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { EmptyState } from '@/components/ui/EmptyState'
import { Badge } from '@/components/ui/Badge'
import { useAuth } from '@/features/auth/AuthProvider'
import { translateAuthError } from '@/features/auth/authErrors'
import { validateFullName } from '@/features/auth/validation'
import { toPersianDigits } from '@/lib/utils'

const ROLE_LABEL: Record<string, string> = {
  customer: 'مشتری',
  admin: 'مدیر',
}

function formatDate(value?: string) {
  if (!value) return '—'
  try {
    return new Intl.DateTimeFormat('fa-IR', { dateStyle: 'long' }).format(new Date(value))
  } catch {
    return '—'
  }
}

export default function ProfilePage() {
  const { user, profile, profileLoading, updateProfile, signOut } = useAuth()
  const [fullName, setFullName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setFullName(profile?.full_name ?? '')
  }, [profile?.full_name])

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setSaved(false)
    setFormError(null)
    const nameError = validateFullName(fullName)
    setError(nameError)
    if (nameError) return

    setSaving(true)
    try {
      await updateProfile({ full_name: fullName.trim() })
      setSaved(true)
    } catch (caught) {
      setFormError(translateAuthError(caught))
    } finally {
      setSaving(false)
    }
  }

  const initial = (profile?.full_name || user?.email || 'L').trim().charAt(0).toUpperCase()
  const role = profile?.role ?? 'customer'

  return (
    <>
      <PageHeader eyebrow="حساب کاربری" title="پروفایل من" description="اطلاعات حساب، سفارش‌ها و تنظیمات شخصی شما." />

      <section className="bg-cream py-12 sm:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[18rem_1fr] lg:items-start">
          <aside className="rounded-[1.4rem] border border-gold/30 bg-porcelain p-6">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brown font-display text-xl text-cream">
                {initial}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[0.95rem] font-semibold text-brown">
                  {profile?.full_name || 'مهمان لومیه'}
                </p>
                <p dir="ltr" className="truncate text-start text-xs text-brown/50">
                  {user?.email}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Badge tone="gold">{ROLE_LABEL[role] ?? role}</Badge>
              {user?.email_confirmed_at ? <Badge tone="muted">ایمیل تأیید شده</Badge> : <Badge tone="ember">ایمیل تأیید نشده</Badge>}
            </div>

            <nav aria-label="بخش‌های حساب" className="mt-6 space-y-1 border-t border-brown/10 pt-5 text-sm">
              <span className="flex items-center gap-2.5 rounded-xl bg-brown/5 px-3 py-2.5 font-medium text-brown">
                <User className="h-4 w-4" strokeWidth={1.6} />
                اطلاعات حساب
              </span>
              <span className="flex items-center justify-between rounded-xl px-3 py-2.5 text-brown/50">
                <span className="flex items-center gap-2.5">
                  <Package className="h-4 w-4" strokeWidth={1.6} />
                  سفارش‌های من
                </span>
                <span className="text-[0.65rem]">به‌زودی</span>
              </span>
              {role === 'admin' ? (
                <Link
                  to="/admin"
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-brown/70 transition-colors hover:bg-brown/5 hover:text-brown"
                >
                  <Shield className="h-4 w-4" strokeWidth={1.6} />
                  پنل مدیریت
                </Link>
              ) : null}
            </nav>

            <button
              type="button"
              onClick={() => void signOut()}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-brown/15 px-4 py-2.5 text-xs text-brown/70 transition-colors hover:border-rose/40 hover:text-rose"
            >
              <LogOut className="h-3.5 w-3.5" strokeWidth={1.7} />
              خروج از حساب
            </button>
          </aside>

          <div className="space-y-8">
            <section className="rounded-[1.4rem] border border-brown/10 bg-porcelain p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-base font-semibold text-brown">اطلاعات حساب</h2>
                  <p className="mt-1 text-xs text-brown/50">نام نمایشی خود را ویرایش کنید؛ ایمیل قابل تغییر نیست.</p>
                </div>
                {profileLoading ? <span className="text-[0.7rem] text-brown/40">در حال بارگذاری…</span> : null}
              </div>

              <form onSubmit={submit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
                <Input
                  label="نام و نام خانوادگی"
                  value={fullName}
                  onChange={(event) => {
                    setFullName(event.target.value)
                    setError(null)
                    setSaved(false)
                  }}
                  error={error}
                  autoComplete="name"
                  placeholder="مثلاً سارا احمدی"
                />
                <div>
                  <label className="field-label" htmlFor="profile-email">
                    ایمیل
                  </label>
                  <input
                    id="profile-email"
                    type="email"
                    dir="ltr"
                    value={user?.email ?? ''}
                    readOnly
                    disabled
                    className="field-control cursor-not-allowed bg-cream/60 text-start text-brown/60"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
                  <Button type="submit" size="md" disabled={saving}>
                    {saving ? 'در حال ذخیره…' : 'ذخیره تغییرات'}
                  </Button>
                  {saved ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-emerald-800" role="status">
                      <CheckCircle2 className="h-4 w-4" strokeWidth={1.7} />
                      تغییرات ذخیره شد.
                    </span>
                  ) : null}
                </div>

                {formError ? (
                  <p role="alert" className="sm:col-span-2 text-xs text-rose">
                    {formError}
                  </p>
                ) : null}
              </form>

              <dl className="mt-8 grid gap-4 border-t border-brown/10 pt-6 text-xs sm:grid-cols-3">
                <div>
                  <dt className="text-brown/45">تاریخ عضویت</dt>
                  <dd className="mt-1 text-brown/80">{formatDate(profile?.created_at ?? user?.created_at)}</dd>
                </div>
                <div>
                  <dt className="text-brown/45">آخرین بروزرسانی</dt>
                  <dd className="mt-1 text-brown/80">{formatDate(profile?.updated_at)}</dd>
                </div>
                <div>
                  <dt className="text-brown/45">شناسه کاربر</dt>
                  <dd dir="ltr" className="mt-1 truncate text-start text-brown/60">
                    {toPersianDigits(user?.id?.slice(0, 8) ?? '—')}
                  </dd>
                </div>
              </dl>
            </section>

            <section>
              <h2 className="text-base font-semibold text-brown">سفارش‌های من</h2>
              <p className="mt-1 text-xs text-brown/50">تاریخچه سفارش‌ها پس از اتصال درگاه پرداخت در این بخش نمایش داده می‌شود.</p>
              <EmptyState
                className="mt-5"
                icon={<Package className="h-5 w-5" strokeWidth={1.4} />}
                title="هنوز سفارشی ثبت نشده است"
                description="پس از فعال‌شدن پرداخت، همه سفارش‌ها با وضعیت ارسال در همین صفحه قابل پیگیری خواهند بود."
                action={
                  <Button to="/shop" size="sm" variant="outline">
                    مشاهده مجموعه
                    <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
                  </Button>
                }
              />
            </section>

            <section className="rounded-[1.4rem] border border-brown/10 bg-porcelain p-6">
              <h2 className="text-base font-semibold text-brown">امنیت و نشست</h2>
              <p className="mt-1 text-xs leading-relaxed text-brown/55">
                نشست شما به‌صورت امن توسط Supabase نگهداری و به‌طور خودکار تازه می‌شود. برای پایان دادن به نشست در
                این دستگاه، از دکمه زیر استفاده کنید.
              </p>
              <button
                type="button"
                onClick={() => void signOut()}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-brown/15 px-4 py-2 text-xs text-brown/70 transition-colors hover:border-rose/40 hover:text-rose"
              >
                <LogOut className="h-3.5 w-3.5" strokeWidth={1.7} />
                خروج از این دستگاه
              </button>
            </section>
          </div>
        </div>
      </section>
    </>
  )
}
