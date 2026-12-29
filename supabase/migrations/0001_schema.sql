-- ============================================================================
-- Youth Insight - database schema
-- Run this in the Supabase SQL editor (or via `supabase db push`).
-- Everything the public site shows lives here and is managed from the
-- Admin / SuperAdmin portals.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
do $$ begin
  create type membership_role as enum ('volunteer','member','associate','provisional','executive');
exception when duplicate_object then null; end $$;

do $$ begin
  create type application_status as enum ('pending','approved','rejected');
exception when duplicate_object then null; end $$;

do $$ begin
  create type wing_type as enum ('west','east','central');
exception when duplicate_object then null; end $$;

-- ---------------------------------------------------------------------------
-- Profiles (one row per auth user)
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name       text not null default '',
  whatsapp        text not null default '',
  email           text not null default '',
  gender          text,
  city            text,
  university      text,
  degree_program  text,
  semester        text,
  resident_type   text,          -- 'hostelite' | 'day_scholar'
  area_of_interest text,         -- 'Media' | 'R&D' | 'Finance' | 'Library' | 'Events'
  motivation      text,
  consent         boolean not null default false,
  skills          text,
  prev_experience text,
  hours_available text,
  how_heard       text,
  photo_url       text,
  role            membership_role not null default 'volunteer',
  wing            wing_type,
  status          application_status not null default 'pending',
  is_admin        boolean not null default false,
  is_super_admin  boolean not null default false,
  code_verified   boolean not null default false,
  approved_by     uuid references auth.users(id),
  approved_at     timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- Helper: is the current user a staff member? SECURITY DEFINER avoids
-- recursive RLS when used inside policies on `profiles`.
create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists(
    select 1 from public.profiles p
    where p.id = auth.uid() and (p.is_admin or p.is_super_admin)
  );
$$;

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists(
    select 1 from public.profiles p
    where p.id = auth.uid() and p.is_super_admin
  );
$$;

-- ---------------------------------------------------------------------------
-- Registration codes
-- ---------------------------------------------------------------------------
create table if not exists public.registration_codes (
  id         uuid primary key default gen_random_uuid(),
  code       text not null unique,
  email      text,
  user_id    uuid references auth.users(id) on delete cascade,
  used       boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Singleton content (narrative blocks keyed by name, value is JSON)
-- ---------------------------------------------------------------------------
create table if not exists public.site_content (
  key        text primary key,
  value      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Collections
-- ---------------------------------------------------------------------------
create table if not exists public.figures (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  value text not null,
  sort int not null default 0
);

create table if not exists public.office_bearers (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  name text not null,
  sort int not null default 0
);

create table if not exists public.departments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  head text not null default '',
  description text not null default '',
  sort int not null default 0
);

create table if not exists public.advisors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  designation text not null default '',
  sort int not null default 0
);

create table if not exists public.chapters (
  id uuid primary key default gen_random_uuid(),
  university text not null,
  president text not null default '',
  active boolean not null default true,
  sort int not null default 0
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null default 'upcoming' check (type in ('upcoming','recent')),
  event_date date,
  description text,
  sort int not null default 0
);

create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  image_url text not null default '',
  caption text not null default '',
  sort int not null default 0
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  author text not null default '',
  published_date date not null default current_date,
  excerpt text not null default '',
  cover_image text,
  body text not null default '',
  status text not null default 'draft' check (status in ('draft','published')),
  sort int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category text not null default 'Other',
  url text not null default '#',
  sort int not null default 0
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null default '',
  sort int not null default 0
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null default '',
  message text not null,
  handled boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- updated_at trigger
-- ---------------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists trg_profiles_touch on public.profiles;
create trigger trg_profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

drop trigger if exists trg_site_content_touch on public.site_content;
create trigger trg_site_content_touch before update on public.site_content
  for each row execute function public.touch_updated_at();

-- ============================================================================
-- Row Level Security
-- ============================================================================
alter table public.profiles            enable row level security;
alter table public.registration_codes  enable row level security;
alter table public.site_content         enable row level security;
alter table public.figures              enable row level security;
alter table public.office_bearers       enable row level security;
alter table public.departments          enable row level security;
alter table public.advisors             enable row level security;
alter table public.chapters             enable row level security;
alter table public.events               enable row level security;
alter table public.gallery              enable row level security;
alter table public.articles             enable row level security;
alter table public.resources            enable row level security;
alter table public.faqs                 enable row level security;
alter table public.contact_messages     enable row level security;

-- Public-readable content: everyone can SELECT, only staff can write. -------
do $$
declare t text;
begin
  foreach t in array array[
    'site_content','figures','office_bearers','departments','advisors',
    'chapters','events','gallery','resources','faqs'
  ]
  loop
    execute format('drop policy if exists %I on public.%I', t||'_public_read', t);
    execute format('create policy %I on public.%I for select using (true)', t||'_public_read', t);

    execute format('drop policy if exists %I on public.%I', t||'_staff_write', t);
    execute format('create policy %I on public.%I for all using (public.is_staff()) with check (public.is_staff())', t||'_staff_write', t);
  end loop;
end $$;

-- Articles: public sees published only; staff see & manage everything. ------
drop policy if exists articles_public_read on public.articles;
create policy articles_public_read on public.articles
  for select using (status = 'published' or public.is_staff());
drop policy if exists articles_staff_write on public.articles;
create policy articles_staff_write on public.articles
  for all using (public.is_staff()) with check (public.is_staff());

-- Contact messages: anyone can submit, staff can read/manage. ---------------
drop policy if exists contact_messages_insert on public.contact_messages;
create policy contact_messages_insert on public.contact_messages
  for insert with check (true);
drop policy if exists contact_messages_staff on public.contact_messages;
create policy contact_messages_staff on public.contact_messages
  for select using (public.is_staff());
drop policy if exists contact_messages_staff_upd on public.contact_messages;
create policy contact_messages_staff_upd on public.contact_messages
  for update using (public.is_staff()) with check (public.is_staff());
drop policy if exists contact_messages_staff_del on public.contact_messages;
create policy contact_messages_staff_del on public.contact_messages
  for delete using (public.is_staff());

-- Profiles --------------------------------------------------------------------
drop policy if exists profiles_self_read on public.profiles;
create policy profiles_self_read on public.profiles
  for select using (auth.uid() = id or public.is_staff());

drop policy if exists profiles_self_update on public.profiles;
create policy profiles_self_update on public.profiles
  for update using (auth.uid() = id)
  with check (auth.uid() = id);

-- Staff can read all (covered above) and update membership/approvals.
drop policy if exists profiles_staff_update on public.profiles;
create policy profiles_staff_update on public.profiles
  for update using (public.is_staff()) with check (public.is_staff());

-- (Profile INSERT and role/admin changes are done server-side with the
--  service-role key, which bypasses RLS - see the app's server actions.)

-- Registration codes: staff only via anon/auth; the app uses service role. --
drop policy if exists registration_codes_staff on public.registration_codes;
create policy registration_codes_staff on public.registration_codes
  for select using (public.is_staff());
