-- Ridhvick Uniforms catalogue: run this in Supabase SQL Editor.
-- Replace admin@example.com below with the exact admin email you will create in Supabase Auth.

create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  brand text not null default 'Ridhvick Uniforms' check (brand in ('Ridhvick Uniforms', 'PARQUE', 'WEAVORA', 'VAYRO', 'CREWON')),
  main_category text not null default 'School Uniforms',
  subcategory text not null default 'Knitted',
  category text not null default '',
  description text not null default '',
  image_url text not null default '',
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- Compatibility for an existing V2 table created before brand-based catalogues.
alter table public.products add column if not exists brand text not null default 'Ridhvick Uniforms';
alter table public.products add column if not exists main_category text not null default 'School Uniforms';
alter table public.products add column if not exists subcategory text not null default 'General';
alter table public.products alter column category drop default;
alter table public.products drop constraint if exists products_category_check;
alter table public.products drop constraint if exists products_brand_check;
alter table public.products add constraint products_brand_check
  check (brand in ('Ridhvick Uniforms', 'PARQUE', 'WEAVORA', 'VAYRO', 'CREWON'));


-- Initial Ridhvick Uniforms products. Existing products are inserted only once by name.
insert into public.products (name, brand, main_category, subcategory, category, description, image_url, is_published, sort_order)
select v.name, 'Ridhvick Uniforms', 'School Uniforms', v.subcategory, v.category, v.description, v.image_url, true, v.sort_order
from (values
  ('Classic Polo Uniform', 'Knitted', 'Polo T-shirts', 'Premium polo shirts in breathable knitted fabrics for all-day comfort.', '/images/classic-polo.jpg', 1),
  ('Performance Sports Set', 'Knitted', 'Sportswear', 'Lightweight, moisture-wicking sports uniforms for active use.', '/images/performance-set.jpg', 2),
  ('School Tracksuit', 'Knitted', 'Tracksuits', 'Durable and comfortable tracksuits for sports and daily activities.', '/images/tracksuit.jpg', 3),
  ('House Colour Polo', 'Knitted', 'House T-shirts', 'House T-shirts in vibrant, long-lasting colours for school events and activities.', '/images/house-colour-polo.jpg', 4),
  ('Formal Uniform Shirt', 'Woven', 'Uniform Shirts', 'School and institutional shirts in comfortable, durable woven fabrics.', '/images/formal-shirt.jpg', 5),
  ('Woven Uniform Bottoms', 'Woven', 'Trousers & Skirts', 'Trousers and skirts in sturdy, easy-care fabrics for everyday use.', '/images/woven-bottoms.jpg', 6),
  ('School Blazer', 'Woven', 'Blazers', 'Smart and well-structured blazers for a formal and premium look.', '/images/school-blazer.jpg', 7),
  ('Pinafore', 'Woven', 'Pinafores', 'Classic pinafores with a neat fit and comfortable wear.', '/images/pinafore.jpg', 8)
) as v(name, subcategory, category, description, image_url, sort_order)
where not exists (select 1 from public.products p where p.name = v.name and p.brand = 'Ridhvick Uniforms');

alter table public.products enable row level security;

-- Public visitors can only read published products.
drop policy if exists "Public can view published products" on public.products;
create policy "Public can view published products"
on public.products for select
using (is_published = true);

-- Only the configured admin email can view all records and modify products.
drop policy if exists "Admin can view all products" on public.products;
create policy "Admin can view all products"
on public.products for select to authenticated
using ((auth.jwt() ->> 'email') = 'admin@example.com');

drop policy if exists "Admin can insert products" on public.products;
create policy "Admin can insert products"
on public.products for insert to authenticated
with check ((auth.jwt() ->> 'email') = 'admin@example.com');

drop policy if exists "Admin can update products" on public.products;
create policy "Admin can update products"
on public.products for update to authenticated
using ((auth.jwt() ->> 'email') = 'admin@example.com')
with check ((auth.jwt() ->> 'email') = 'admin@example.com');

drop policy if exists "Admin can delete products" on public.products;
create policy "Admin can delete products"
on public.products for delete to authenticated
using ((auth.jwt() ->> 'email') = 'admin@example.com');

-- Public image bucket. Anyone can view images; only admin can upload/update/delete.
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view product images" on storage.objects;
create policy "Public can view product images"
on storage.objects for select
using (bucket_id = 'product-images');

drop policy if exists "Admin can upload product images" on storage.objects;
create policy "Admin can upload product images"
on storage.objects for insert to authenticated
with check (bucket_id = 'product-images' and (auth.jwt() ->> 'email') = 'admin@example.com');

drop policy if exists "Admin can update product images" on storage.objects;
create policy "Admin can update product images"
on storage.objects for update to authenticated
using (bucket_id = 'product-images' and (auth.jwt() ->> 'email') = 'admin@example.com')
with check (bucket_id = 'product-images' and (auth.jwt() ->> 'email') = 'admin@example.com');

drop policy if exists "Admin can delete product images" on storage.objects;
create policy "Admin can delete product images"
on storage.objects for delete to authenticated
using (bucket_id = 'product-images' and (auth.jwt() ->> 'email') = 'admin@example.com');

-- Convert legacy school-uniform products into the approved three-level hierarchy.
update public.products set main_category='School Uniforms', subcategory=case when lower(category)='knitted' then 'Knitted' when lower(category)='woven' then 'Woven' else coalesce(nullif(subcategory,''),'General') end, category=case name when 'Classic Polo Uniform' then 'Polo T-shirts' when 'Performance Sports Set' then 'Sportswear' when 'School Tracksuit' then 'Tracksuits' when 'House Colour Polo' then 'House T-shirts' when 'Formal Uniform Shirt' then 'Uniform Shirts' when 'Woven Uniform Bottoms' then 'Trousers & Skirts' when 'School Blazer' then 'Blazers' when 'Pinafore' then 'Pinafores' else category end where brand='Ridhvick Uniforms' and (lower(category) in ('knitted','woven') or main_category is null);
