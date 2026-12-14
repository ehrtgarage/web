-- Optional Supabase schema for EHRT Garage dynamic showcase
-- Jalankan di SQL Editor Supabase jika ingin mengelola portofolio & testimoni dari database.

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  chassis text not null,
  category text not null check (category in ('Convert', 'Restoration', 'Repaint', 'Maintenance')),
  summary text not null,
  image_url text not null,
  is_published boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  car_model text not null,
  quote text not null,
  rating int default 5 check (rating between 1 and 5),
  is_published boolean default true,
  created_at timestamptz default now()
);

alter table public.projects enable row level security;
alter table public.testimonials enable row level security;

create policy "Public read published projects"
  on public.projects for select
  using (is_published = true);

create policy "Public read published testimonials"
  on public.testimonials for select
  using (is_published = true);
