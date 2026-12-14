-- ============================================================
-- CruisePort Guide – Supabase / PostgreSQL Schema
-- Im Supabase SQL-Editor ausführen. Idempotent (mehrfach ausführbar).
-- ============================================================

create extension if not exists "pgcrypto";

-- ---------- Häfen ----------
create table if not exists public.ports (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique,
  name             text not null,
  country_code     char(2) not null,
  locode           text not null unique,
  region           text not null check (region in
                     ('mediterranean','canary-islands','northern-europe','norwegian-fjords','north-america','caribbean','asia-pacific','middle-east')),
  timezone         text not null,
  currency         char(3) not null,
  google_place_id  text,
  google_maps_uri  text,
  is_seed          boolean not null default true,
  updated_at       timestamptz not null default now()
);

-- Falls Tabelle ports bereits existiert, Region-Check idempotent aktualisieren:
alter table public.ports drop constraint if exists ports_region_check;
alter table public.ports add constraint ports_region_check check (
  region in ('mediterranean','canary-islands','northern-europe','norwegian-fjords','north-america','caribbean','asia-pacific','middle-east')
);

-- ---------- Übersetzungen (7 Sprachen) ----------
create table if not exists public.port_translations (
  port_id       uuid not null references public.ports(id) on delete cascade,
  lang          text not null check (lang in ('de','en','fr','es','zh','ja','ru')),
  content       jsonb not null,            -- sights, features, tips, shops (lokalisiert)
  content_hash  text not null,             -- SHA-256 zur Änderungserkennung
  updated_at    timestamptz not null default now(),
  primary key (port_id, lang)
);

-- ---------- Terminals ----------
create table if not exists public.port_terminals (
  id       uuid primary key default gen_random_uuid(),
  port_id  uuid not null references public.ports(id) on delete cascade,
  name     text not null
);
create index if not exists port_terminals_port_idx on public.port_terminals(port_id);

-- ---------- Schiffs-Liegezeiten ----------
create table if not exists public.port_calls (
  id          uuid primary key default gen_random_uuid(),
  port_id     uuid not null references public.ports(id) on delete cascade,
  ship        text not null,
  line        text not null default '',
  terminal    text not null default '',
  call_date   date not null,
  eta         text,
  etd         text,
  next_port   text,
  is_sample   boolean not null default false,
  updated_at  timestamptz not null default now()
);
alter table public.port_calls add column if not exists next_port text;
create index if not exists port_calls_port_date_idx on public.port_calls(port_id, call_date);
create index if not exists port_calls_ship_idx on public.port_calls(ship);

-- ---------- Top-5 Google-Reviews ----------
create table if not exists public.port_google_reviews (
  id               uuid primary key default gen_random_uuid(),
  port_id          uuid not null references public.ports(id) on delete cascade,
  rank             smallint not null check (rank between 1 and 5),
  author           text not null default '',
  rating           numeric(2,1) not null,
  text             jsonb not null default '{}'::jsonb,   -- { "en": "...", "de": "..." }
  google_maps_uri  text not null,
  publish_time     timestamptz,
  is_sample        boolean not null default false,
  fetched_at       timestamptz not null default now(),
  unique (port_id, rank)
);

-- ---------- Ausflüge (Affiliate) ----------
create table if not exists public.port_excursions (
  id           uuid primary key default gen_random_uuid(),
  port_id      uuid not null references public.ports(id) on delete cascade,
  external_id  text not null,
  provider     text not null check (provider in ('getyourguide','viator')),
  topic        text not null default 'shore',
  title        jsonb,
  duration_min integer,
  rating       numeric(3,2),
  review_count integer,
  price_from   numeric(10,2),
  currency     char(3) not null default 'EUR',
  url          text,
  guarantee    boolean not null default false,
  is_sample    boolean not null default false,
  updated_at   timestamptz not null default now()
);
create index if not exists port_excursions_port_idx on public.port_excursions(port_id);

-- ---------- Row Level Security: öffentlich lesbar, Schreiben nur per Service-Role ----------
alter table public.ports               enable row level security;
alter table public.port_translations   enable row level security;
alter table public.port_terminals      enable row level security;
alter table public.port_calls          enable row level security;
alter table public.port_google_reviews enable row level security;
alter table public.port_excursions     enable row level security;

do $$
declare t text;
begin
  foreach t in array array['ports','port_translations','port_terminals','port_calls','port_google_reviews','port_excursions']
  loop
    execute format('drop policy if exists "public read" on public.%I', t);
    execute format('create policy "public read" on public.%I for select using (true)', t);
  end loop;
end $$;

-- ============================================================
-- Kunden-Tipps pro Hafen (anonyme Einreichung, Webadmin-Moderation,
-- maximal 3 freigegebene Tipps je Hafen)
-- ============================================================

-- ---------- Webadmin-E-Mail-Liste ----------
create table if not exists public.tip_admins (
  email text primary key
);
alter table public.tip_admins enable row level security;

-- Standard-Admin-Adressen eintragen (bei Bedarf weitere per INSERT ergänzen):
insert into public.tip_admins (email) values
  ('webmaster@ambergsulzbach.de'),
  ('bieda.michael.1971@gmail.com'),
  ('michael.bieda.1971@gmail.com')
on conflict (email) do nothing;

-- Hilfsfunktion: prüft, ob der angemeldete Supabase-Nutzer ein Webadmin ist
create or replace function public.is_tip_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.tip_admins a
    where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- ---------- Kunden-Tipps ----------
create table if not exists public.port_customer_tips (
  id           uuid primary key default gen_random_uuid(),
  port_slug    text not null check (char_length(trim(port_slug)) between 2 and 80),
  author_name  text not null check (char_length(trim(author_name)) between 2 and 60),
  tip_text     text not null check (char_length(trim(tip_text)) between 10 and 600),
  lang         text not null default 'de' check (lang in ('de','en','fr','es','zh','ja','ru')),
  status       text not null default 'pending' check (status in ('pending','approved')),
  created_at   timestamptz not null default now(),
  approved_at  timestamptz
);

create index if not exists port_customer_tips_slug_status_idx
  on public.port_customer_tips (port_slug, status, created_at desc);

-- Datenbank-Trigger: maximal 3 freigegebene Tipps pro Hafen
create or replace function public.enforce_max_three_approved_tips()
returns trigger
language plpgsql
as $$
declare
  approved_count integer;
begin
  if new.status = 'approved' then
    -- Serialisiert parallele Freigaben pro Hafen
    perform pg_advisory_xact_lock(hashtext('port_tips:' || new.port_slug));
    select count(*)
      into approved_count
      from public.port_customer_tips
     where port_slug = new.port_slug
       and status = 'approved'
       and id <> coalesce(new.id, '00000000-0000-0000-0000-000000000000'::uuid);

    if approved_count >= 3 then
      raise exception 'MAX_TIPS_REACHED: Maximal 3 freigegebene Tipps pro Hafen erlaubt.';
    end if;

    if new.approved_at is null then
      new.approved_at := now();
    end if;
  else
    new.approved_at := null;
  end if;

  return new;
end;
$$;

drop trigger if exists trg_enforce_max_three_approved_tips on public.port_customer_tips;
create trigger trg_enforce_max_three_approved_tips
  before insert or update on public.port_customer_tips
  for each row execute function public.enforce_max_three_approved_tips();

-- Row Level Security für Kunden-Tipps
alter table public.port_customer_tips enable row level security;

drop policy if exists "public read approved tips" on public.port_customer_tips;
create policy "public read approved tips"
  on public.port_customer_tips
  for select
  to anon, authenticated
  using (status = 'approved');

drop policy if exists "public submit pending tips" on public.port_customer_tips;
create policy "public submit pending tips"
  on public.port_customer_tips
  for insert
  to anon, authenticated
  with check (status = 'pending' and approved_at is null);

drop policy if exists "admin read all tips" on public.port_customer_tips;
create policy "admin read all tips"
  on public.port_customer_tips
  for select
  to authenticated
  using (public.is_tip_admin());

drop policy if exists "admin update tips" on public.port_customer_tips;
create policy "admin update tips"
  on public.port_customer_tips
  for update
  to authenticated
  using (public.is_tip_admin())
  with check (public.is_tip_admin());

drop policy if exists "admin delete tips" on public.port_customer_tips;
create policy "admin delete tips"
  on public.port_customer_tips
  for delete
  to authenticated
  using (public.is_tip_admin());

