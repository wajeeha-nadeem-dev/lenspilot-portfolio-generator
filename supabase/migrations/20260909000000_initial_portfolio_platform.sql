create extension if not exists pgcrypto;

create type public.app_role as enum ('user', 'admin');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  role public.app_role not null default 'user',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.portfolios (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'Untitled portfolio',
  theme text not null default 'sandstone',
  content jsonb not null default '{}'::jsonb,
  slug text unique,
  is_public boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index portfolios_user_id_updated_at_idx on public.portfolios (user_id, updated_at desc);
create index portfolios_public_slug_idx on public.portfolios (slug) where is_public = true;

create table public.portfolio_assets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  portfolio_id uuid not null references public.portfolios(id) on delete cascade,
  storage_path text not null,
  asset_type text not null check (asset_type in ('profile-image', 'resume')),
  original_filename text,
  created_at timestamptz not null default now()
);

create table public.analytics_events (
  id bigint generated always as identity primary key,
  portfolio_id uuid references public.portfolios(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  event_type text not null check (event_type in ('portfolio_saved', 'portfolio_published', 'portfolio_viewed', 'pdf_downloaded', 'share_clicked', 'portfolio_edited')),
  session_key text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index analytics_events_created_at_idx on public.analytics_events (created_at desc);
create index analytics_events_event_type_idx on public.analytics_events (event_type);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

alter table public.profiles enable row level security;
alter table public.portfolios enable row level security;
alter table public.portfolio_assets enable row level security;
alter table public.analytics_events enable row level security;

create policy "Users can view their profile"
on public.profiles for select to authenticated
using (id = auth.uid() or public.is_admin());

create policy "Users can update their profile"
on public.profiles for update to authenticated
using (id = auth.uid())
with check (id = auth.uid());

create policy "Users can view their portfolios"
on public.portfolios for select to authenticated
using (user_id = auth.uid() or (is_public = true) or public.is_admin());

create policy "Anyone can view published portfolios"
on public.portfolios for select to anon
using (is_public = true);

create policy "Users can create their portfolios"
on public.portfolios for insert to authenticated
with check (user_id = auth.uid());

create policy "Users can update their portfolios"
on public.portfolios for update to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy "Users can delete their portfolios"
on public.portfolios for delete to authenticated
using (user_id = auth.uid());

create policy "Users can manage their assets"
on public.portfolio_assets for all to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy "Users can create their analytics events"
on public.analytics_events for insert to anon, authenticated
with check (user_id is null or user_id = auth.uid());

create policy "Admins can read analytics events"
on public.analytics_events for select to authenticated
using (public.is_admin());

create or replace view public.admin_portfolio_counts
with (security_invoker = true)
as
select
  count(*)::int as total_portfolios,
  count(*) filter (where is_public)::int as published_portfolios,
  count(*) filter (where not is_public)::int as draft_portfolios
from public.portfolios
where public.is_admin();
