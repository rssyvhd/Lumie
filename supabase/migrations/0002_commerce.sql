-- LUMIÉ — commerce: products, cart, orders
-- Run after 0001_profiles.sql in the Supabase SQL editor (or `supabase db push`).
--
-- Design notes
--  * The `products` table is the trusted source of price and stock. The app
--    catalogue (`src/data/products.ts`) only carries editorial copy and images.
--  * Cart rows are per user and protected by RLS.
--  * Orders are written only through `place_order()`, a SECURITY DEFINER
--    function that re-reads prices, verifies stock, creates the order and its
--    items, decrements inventory and clears the cart in one transaction.
--  * `request_id` makes submissions idempotent: a retried request returns the
--    order it already created instead of creating a second one.

-- ---------------------------------------------------------------------------
-- 1. Products (trusted price + stock)
-- ---------------------------------------------------------------------------
create table if not exists public.products (
  id text primary key,
  name text not null,
  price integer not null check (price >= 0),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.products enable row level security;

drop policy if exists "products_public_read" on public.products;
create policy "products_public_read"
  on public.products for select
  to anon, authenticated
  using (true);

grant select on public.products to anon, authenticated;

-- Seed the catalogue with the ids/prices used by the app. Re-running the
-- migration never overwrites stock that has already been sold.
insert into public.products (id, name, price, stock_quantity)
values
  ('yalda', 'شمع معطر «یلدا»', 420000, 12),
  ('bagh-maryam', 'شمع معطر «باغ مریم»', 390000, 12),
  ('khak-res', 'شمع دست‌ساز «خاک رس»', 480000, 8),
  ('shab-kavir', 'شمع معطر «شب کویر»', 560000, 10),
  ('mah-o-ayeneh', 'شمع دکوراتیو «ماه و آینه»', 620000, 6),
  ('chai-sefid', 'شمع معطر «چای سفید»', 350000, 14),
  ('koohsetan', 'شمع دست‌ساز «کوهستان»', 445000, 9),
  ('baran-bahari', 'شمع معطر «باران بهاری»', 375000, 12),
  ('jabeh-noor', 'ست هدیه «جعبه نور»', 890000, 5),
  ('sotoon-talaei', 'شمع دکوراتیو «ستون طلایی»', 540000, 7),
  ('cafe-lumie', 'شمع معطر «کافه لومیه»', 410000, 11),
  ('do-nafareh', 'ست هدیه «دو نفره»', 720000, 0)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- 2. Cart items (one row per user + product)
-- ---------------------------------------------------------------------------
create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  product_id text not null references public.products (id) on delete cascade,
  quantity integer not null check (quantity between 1 and 10),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, product_id)
);

create index if not exists cart_items_user_idx on public.cart_items (user_id);

alter table public.cart_items enable row level security;

grant select, insert, update, delete on public.cart_items to authenticated;

drop policy if exists "cart_items_select_own" on public.cart_items;
create policy "cart_items_select_own"
  on public.cart_items for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "cart_items_insert_own" on public.cart_items;
create policy "cart_items_insert_own"
  on public.cart_items for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "cart_items_update_own" on public.cart_items;
create policy "cart_items_update_own"
  on public.cart_items for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "cart_items_delete_own" on public.cart_items;
create policy "cart_items_delete_own"
  on public.cart_items for delete
  to authenticated
  using (auth.uid() = user_id);

grant select, insert, update, delete on public.cart_items to authenticated;

-- The database refuses a cart line that exceeds live stock, even if a client
-- skips the UI check.
create or replace function public.guard_cart_stock()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_stock integer;
  v_name text;
begin
  select stock_quantity, name into v_stock, v_name
  from public.products
  where id = new.product_id and is_active;

  if not found then
    raise exception 'product_unavailable';
  end if;

  if new.quantity > v_stock then
    raise exception 'insufficient_stock:%', v_name;
  end if;

  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists cart_items_stock_guard on public.cart_items;
create trigger cart_items_stock_guard
  before insert or update on public.cart_items
  for each row execute function public.guard_cart_stock();

-- ---------------------------------------------------------------------------
-- 3. Order status enum
-- ---------------------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'order_status') then
    create type public.order_status as enum (
      'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'
    );
  end if;
end
$$;

-- ---------------------------------------------------------------------------
-- 4. Orders (read-only for their owner; written by place_order only)
-- ---------------------------------------------------------------------------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  order_number text not null unique,
  request_id uuid not null,
  status public.order_status not null default 'pending',
  customer_name text not null,
  phone text not null,
  shipping_address text not null,
  subtotal integer not null check (subtotal >= 0),
  shipping_cost integer not null default 0 check (shipping_cost >= 0),
  total integer not null check (total >= 0),
  payment_method text not null default 'cash_on_delivery'
    check (payment_method in ('cash_on_delivery', 'manual')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, request_id)
);

create index if not exists orders_user_idx on public.orders (user_id, created_at desc);

alter table public.orders enable row level security;

grant select on public.orders to authenticated;

drop policy if exists "orders_read_own" on public.orders;
create policy "orders_read_own"
  on public.orders for select
  to authenticated
  using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- 5. Order items (price/name snapshot at purchase time)
-- ---------------------------------------------------------------------------
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id text not null references public.products (id),
  product_name text not null,
  unit_price integer not null check (unit_price >= 0),
  quantity integer not null check (quantity > 0),
  line_total integer not null check (line_total >= 0),
  created_at timestamptz not null default now()
);

create index if not exists order_items_order_idx on public.order_items (order_id);

alter table public.order_items enable row level security;

grant select on public.order_items to authenticated;

drop policy if exists "order_items_select_own" on public.order_items;
create policy "order_items_select_own"
  on public.order_items for select
  to authenticated
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id and o.user_id = auth.uid()
    )
  );

-- ---------------------------------------------------------------------------
-- 7. place_order -- atomic checkout
-- ---------------------------------------------------------------------------
create or replace function public.place_order(
  p_request_id uuid,
  p_customer_name text,
  p_phone text,
  p_shipping_address text
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  v_order public.orders%rowtype;
  v_line record;
  v_subtotal integer := 0;
  v_line_count integer := 0;
begin
  if v_uid is null then
    raise exception 'not_authenticated';
  end if;

  if p_request_id is null then
    raise exception 'invalid_request';
  end if;

  if char_length(btrim(coalesce(p_customer_name, ''))) < 3
     or char_length(p_customer_name) > 120 then
    raise exception 'invalid_name';
  end if;

  if p_phone !~ '^09[0-9]{9}$' then
    raise exception 'invalid_phone';
  end if;

  if char_length(btrim(coalesce(p_shipping_address, ''))) < 10
     or char_length(p_shipping_address) > 600 then
    raise exception 'invalid_address';
  end if;

  -- Idempotent retry: the same submission returns the order it already created.
  select * into v_order
  from public.orders
  where user_id = v_uid and request_id = p_request_id;

  if found then
    return jsonb_build_object(
      'id', v_order.id,
      'order_number', v_order.order_number,
      'subtotal', v_order.subtotal,
      'total', v_order.total,
      'duplicate', true
    );
  end if;

  -- Lock the cart so two tabs cannot submit the same lines concurrently.
  perform 1 from public.cart_items where user_id = v_uid for update;

  if not found then
    raise exception 'empty_cart';
  end if;

  -- Trusted prices and stock, locked for the duration of the transaction.
  for v_line in
    select p.id, p.name, p.price, p.stock_quantity, c.quantity
    from public.cart_items c
    join public.products p on p.id = c.product_id
    where c.user_id = v_uid and p.is_active
    order by p.id
    for update of p
  loop
    if v_line.quantity > v_line.stock_quantity then
      raise exception 'insufficient_stock:%', v_line.name;
    end if;

    v_subtotal := v_subtotal + (v_line.price * v_line.quantity);
    v_line_count := v_line_count + 1;
  end loop;

  if v_line_count = 0 then
    raise exception 'product_unavailable';
  end if;

  insert into public.orders (
    user_id, order_number, request_id, status, customer_name, phone,
    shipping_address, subtotal, shipping_cost, total, payment_method
  )
  values (
    v_uid,
    'LM-' || to_char(now(), 'YYMMDD') || '-' ||
      upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6)),
    p_request_id,
    'pending',
    btrim(p_customer_name),
    p_phone,
    btrim(p_shipping_address),
    v_subtotal,
    0,
    v_subtotal,
    'cash_on_delivery'
  )
  returning * into v_order;

  insert into public.order_items (order_id, product_id, product_name, unit_price, quantity, line_total)
  select v_order.id, p.id, p.name, p.price, c.quantity, p.price * c.quantity
  from public.cart_items c
  join public.products p on p.id = c.product_id
  where c.user_id = v_uid;

  update public.products p
  set stock_quantity = p.stock_quantity - c.quantity,
      updated_at = now()
  from public.cart_items c
  where c.product_id = p.id and c.user_id = v_uid;

  delete from public.cart_items where user_id = v_uid;

  return jsonb_build_object(
    'id', v_order.id,
    'order_number', v_order.order_number,
    'subtotal', v_order.subtotal,
    'total', v_order.total,
    'duplicate', false
  );
end;
$$;

revoke all on function public.place_order(uuid, text, text, text) from public;
grant execute on function public.place_order(uuid, text, text, text) to authenticated;
