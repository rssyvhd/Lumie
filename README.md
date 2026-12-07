# LUMIÉ — لومیه

فروشگاه اینترنتی شمع‌های لوکس دست‌ساز، با رابط کاربری کامل فارسی و راست‌به‌چپ.

**Stack:** React 18 · TypeScript · Vite 6 · Tailwind CSS 3 · React Router 6 · Supabase Auth

---

## اجرا

```bash
docker compose -f docker-compose.base44.yml up -d
```

برنامه روی `http://localhost:3000` بالا می‌آید (Vite روی پورت داخلی ۵۱۷۳ اجرا می‌شود).

اجرای محلی بدون Docker:

```bash
npm install
npm run dev
```

## اتصال Supabase

1. در پروژه Supabase، فایل `supabase/migrations/0001_profiles.sql` را در SQL Editor اجرا کنید.
   این فایل جدول `profiles`، تریگر ساخت پروفایل هنگام ثبت‌نام، تریگر `updated_at` و سیاست‌های RLS را می‌سازد.
2. دو متغیر محیطی را تنظیم کنید (فقط کلیدهای عمومی):

```bash
VITE_SUPABASE_URL=https://<project>.supabase.co
VITE_SUPABASE_ANON_KEY=<anon key>
```

> کلید `service_role` هرگز نباید در کد فرانت‌اند یا متغیرهای `VITE_` قرار بگیرد.

3. در Supabase → Authentication → URL Configuration، آدرس سایت را به‌عنوان `Site URL` و
   `http://localhost:3000/**` را در `Redirect URLs` اضافه کنید تا تأیید ایمیل و بازیابی رمز کار کند.

اگر این متغیرها تنظیم نشده باشند، برنامه بالا می‌آید اما فرم‌های ورود/ثبت‌نام پیام می‌دهند که اتصال
Supabase تنظیم نشده است؛ هیچ ورود ساختگی انجام نمی‌شود.

### نقش مدیر

پس از ثبت‌نام، مقدار `role` را در جدول `profiles` روی `admin` بگذارید تا `/admin` باز شود.

## صفحات

| مسیر | توضیح |
| --- | --- |
| `/` | صفحه اصلی (هیرو، دسته‌بندی‌ها، پرفروش‌ها، داستان برند، مجموعه ویژه، نظرات، خبرنامه) |
| `/shop` | فروشگاه با جستجو، فیلتر دسته‌بندی، مرتب‌سازی و «نمایش بیشتر» |
| `/product/:id` | جزئیات محصول، گالری، مشخصات، نظرات، محصولات مشابه |
| `/categories` | مرور دسته‌بندی‌ها |
| `/cart` | سبد خرید |
| `/about` · `/contact` | درباره ما و تماس |
| `/login` · `/register` · `/forgot-password` · `/reset-password` | احراز هویت Supabase |
| `/profile` | پروفایل کاربر (محافظت‌شده) |
| `/admin` | داشبورد مدیریت (فقط نقش admin) |

## ساختار

```
src/
├── components/ui/        اجزای پایه: Button, Input, Price, Badge, EmptyState, Reveal …
├── components/layout/    Header, MobileMenu, SearchOverlay, CartDrawer, Footer
├── components/home/      بخش‌های صفحه اصلی
├── features/auth/        AuthProvider، RequireAuth، اعتبارسنجی و پیام‌های فارسی
├── features/cart/        سبد خرید (Context + localStorage)
├── features/shop/        productRepository و ProductCard
├── layouts/              AppLayout (RTL) و AuthLayout
├── pages/                صفحات مسیرها
├── data/products.ts      کاتالوگ اولیه (آماده تبدیل به جدول Supabase)
├── lib/                  کلاینت Supabase و ابزارهای قالب‌بندی فارسی
└── styles/               توکن‌ها در tailwind.config.js و src/index.css
```

## داده محصولات

داده‌ها در `src/data/products.ts` نگهداری می‌شوند و فقط از طریق
`src/features/shop/productRepository.ts` خوانده می‌شوند. همه توابع این فایل `async` هستند تا
جای‌گذاری کوئری‌های Supabase بدون تغییر در کامپوننت‌ها ممکن باشد.

## دستورها

```bash
npm run dev        # اجرای محلی
npm run build      # بیلد تولیدی
npm run typecheck  # بررسی تایپ‌ها
```

## تصاویر و فونت‌ها

- تصاویر: Unsplash (پروانه استفاده آزاد) در `public/images`.
- فونت‌ها: Vazirmatn (متن فارسی) و Cormorant Garamond (لوگوتایپ لاتین) در `public/fonts`.
