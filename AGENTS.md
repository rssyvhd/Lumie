# AGENTS.md — LUMIÉ

Persian (RTL) luxury candle storefront. React 18 + TypeScript + Vite 6 + Tailwind 3.
No backend of its own: product copy is local seed data, authentication is Supabase.

## Run it

```bash
docker compose -f docker-compose.base44.yml up -d
```

- Vite dev server listens on `5173` inside the container, published on **host port 3000** (the preview entry).
- Dependencies install into the named volume `app_node_modules` via `npm ci` on every container start, using the committed `package-lock.json`. If you add a dependency, run `npm install` so the lockfile updates — the container will not resolve new packages without it.
- File watching uses polling (`CHOKIDAR_USEPOLLING=1` in Compose → `server.watch.usePolling`).

Type-check (no runtime needed on the host):

```bash
docker compose -f docker-compose.base44.yml exec -T web npx tsc --noEmit
```

## Things that are not obvious

- **RTL everywhere.** `<html lang="fa" dir="rtl">`. Use Tailwind logical utilities (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `border-s/e`). Physical `ml/mr/left/right` will look wrong in one direction.
- **Persian numerals.** Never call `toLocaleString()` directly; use `formatToman` / `formatNumber` / `toPersianDigits` from `src/lib/utils.ts` so digits and the `٬` separator stay consistent.
- **Fonts are self-hosted** in `public/fonts` (Vazirmatn 300–800 for Persian, Cormorant Garamond for the Latin wordmark). `@font-face` rules live in `src/index.css`. B Nazanin was not available in the repo, so Vazirmatn is the primary face with Tahoma/system fallbacks.
- **Product data is a repository, not a component import.** Components call `src/features/shop/productRepository.ts`; the seed catalogue is `src/data/products.ts`. Swapping in Supabase means changing only the repository bodies (the function signatures are already async).
- **No invented data.** The reviews sections render an empty state on purpose; do not add fake testimonials, ratings or order history. Buttons whose feature is not built are labelled as such (checkout, newsletter delivery, order history).
- **Cart** is client state persisted in `localStorage` (`lumie-cart-v1`). That is *not* authentication — auth state lives only in the Supabase session.
- **Auth** requires `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY`. Without them `isSupabaseConfigured` is false and the auth pages explain that instead of pretending to sign in. Never put the service-role key in a `VITE_` variable.
- **Where the Supabase keys come from.** They are app secrets delivered by the platform to `/run/base44/app.env`, which Compose mounts as the `web` service's `env_file` — never commit them or add them to a repo `.env`. Vite inlines `VITE_*` values when the dev server starts, so after a secret changes the container must be recreated (`docker compose -f docker-compose.base44.yml up -d --force-recreate web`); a page refresh is not enough.
- **Profiles** are created by a database trigger on `auth.users` (see `supabase/migrations/0001_profiles.sql`). RLS is owner-only and a trigger blocks self-promotion to `admin`.
- **`/admin`** is gated twice: `RequireAuth` plus a `role === 'admin'` check that renders an access notice. Promote a user by updating `profiles.role` in Supabase.
- **Preview host allowlist** is preview-only: `vite.config.ts` adds `BASE44_SANDBOX_HOST_DOMAIN` / `BASE44_PUBLIC_HOST_SUFFIX` hosts when `BASE44_PREVIEW_MODE === "1"`. Unset, Vite's default host checking applies.

## Layout map

```
src/
├── components/ui/       Button, Input, Price, Badge, SectionHeading, EmptyState, Logo, QuantityStepper, Reveal
├── components/layout/   Header, MobileMenu, SearchOverlay, CartDrawer, Footer
├── components/home/     Hero, FeaturedCategories, BestSellers, BrandStory, SpecialCollection, ReviewsSection, Newsletter
├── features/auth/       AuthProvider, RequireAuth, validation, Persian error mapping
├── features/cart/       CartProvider (context + localStorage)
├── features/shop/       productRepository, ProductCard
├── layouts/             AppLayout (RTL shell), AuthLayout (split screen)
├── pages/               Home, Shop, Product, Categories, Cart, About, Contact, Profile, Admin, auth pages, 404
├── data/products.ts     seed catalogue + categories
└── lib/                 supabase client, utils (Persian formatting), clsx
```

## Verifying a change

1. `curl -s -o /dev/null -w '%{http_code}' http://localhost:3000/` → `200`.
2. Exercise the real flow in the preview (filters, add to cart, form validation), not just a page load.
3. Signed-in screens cannot be checked without Supabase keys; report them as not automatically verified instead of stubbing auth.
