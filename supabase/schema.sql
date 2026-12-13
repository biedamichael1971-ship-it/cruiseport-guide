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
                     ('mediterranean','northern-europe','north-america','caribbean','asia-pacific','middle-east')),
  timezone         text not null,
  currency         char(3) not null,
  google_place_id  text,
  google_maps_uri  text,
  is_seed          boolean not null default true,
  updated_at       timestamptz not null default now()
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
  is_sample   boolean not null default false,
  updated_at  timestamptz not null default now()
);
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
