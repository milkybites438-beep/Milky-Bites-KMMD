
create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),

  customer_name text not null,
  customer_phone text not null,
  region text not null,
  town text not null,
  delivery_address text not null,

  items jsonb not null default '[]'::jsonb,

  total numeric(10, 2) not null default 0
    check (total >= 0),

  status text not null default 'Pending'
    check (
      status in (
        'Pending',
        'Processing',
        'Completed',
        'Cancelled'
      )
    ),

  created_at timestamptz not null default now()
);

create index if not exists orders_created_at_idx
on public.orders (created_at desc);

alter table public.orders enable row level security;

grant insert on public.orders to anon, authenticated;
grant select, update on public.orders to authenticated;

drop policy if exists "Customers can submit orders"
on public.orders;

create policy "Customers can submit orders"
on public.orders
for insert
to anon, authenticated
with check (
  length(trim(customer_name)) > 0
  and length(trim(customer_phone)) > 0
  and length(trim(region)) > 0
  and length(trim(town)) > 0
  and length(trim(delivery_address)) > 0
  and jsonb_typeof(items) = 'array'
  and total >= 0
);

drop policy if exists "Admins can view orders"
on public.orders;

create policy "Admins can view orders"
on public.orders
for select
to authenticated
using (
  (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

drop policy if exists "Admins can update orders"
on public.orders;

create policy "Admins can update orders"
on public.orders
for update
to authenticated
using (
  (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
)
with check (
  (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);
