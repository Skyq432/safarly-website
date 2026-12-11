-- Safarly Travels: database setup. Run once in Supabase → SQL Editor → New query → paste all → Run.
-- Safe to run again: it only creates what is missing and does not duplicate the starting trips.

create extension if not exists pgcrypto;

-- Keeps updated_at current on every edit
create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- ───────────────── Trips (what the website shows) ─────────────────
create table if not exists public.trips (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null check (slug ~ '^[a-z0-9-]+$'),
  type          text not null check (type in ('umrah','girls','guys','family')),
  type_label    text not null,
  name          text not null,
  where_text    text not null,
  origin        text not null check (origin in ('LON','LAG','ABV','ANY')),
  origin_label  text not null,
  month         text not null,                 -- YYYY-MM, or 'any' for tailor-made
  when_label    text not null,
  dates         text,
  currency      text not null default 'GBP' check (currency in ('GBP','NGN')),
  price         numeric(10,2),                 -- empty = "On request"
  on_request    boolean not null default false,
  state         text not null default 'open' check (state in ('open','few','sold','postponed')),
  state_label   text not null default 'Booking open',
  places_left   int check (places_left >= 0),
  capacity      int check (capacity > 0),
  image         text not null,
  gallery       text[] not null default '{}',   -- extra photos, in display order
  dest_code     text,                          -- airport code for the homepage globe: MED, JED, RAK, TIA, DOH
  published     boolean not null default true,
  sort          int not null default 100,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
alter table public.trips add column if not exists gallery text[] not null default '{}';  -- for databases set up before photos
drop trigger if exists trips_touch on public.trips;
create trigger trips_touch before update on public.trips for each row execute function public.touch_updated_at();

-- ───────────────── Trip requests (Request a Trip form) ─────────────────
create table if not exists public.trip_requests (
  id            uuid primary key default gen_random_uuid(),
  ref           text unique not null,
  status        text not null default 'new' check (status in ('new','contacted','quoted','booked','closed')),
  trip_type     text,
  destinations  text[] not null default '{}',
  when_text     text,
  flexibility   text,
  departing     text,
  hotel_level   text,
  adults        int not null default 1,
  children      int not null default 0,
  infants       int not null default 0,
  budget        text,
  currency      text,
  notes         text,
  name          text not null,
  email         text not null,
  phone         text,
  contact_pref  text,
  staff_notes   text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
drop trigger if exists trip_requests_touch on public.trip_requests;
create trigger trip_requests_touch before update on public.trip_requests for each row execute function public.touch_updated_at();

-- ───────────────── Bookings (provisional bookings and waiting list) ─────────────────
create table if not exists public.bookings (
  id            uuid primary key default gen_random_uuid(),
  ref           text unique not null,
  status        text not null default 'provisional' check (status in ('provisional','confirmed','waitlist','cancelled')),
  trip_slug     text not null,
  trip_name     text not null,
  waitlist      boolean not null default false,
  lead_name     text not null,
  email         text not null,
  phone         text not null,
  country       text,
  adults        int not null default 1,
  children      int not null default 0,
  infants       int not null default 0,
  travellers    jsonb not null default '[]',   -- [{first, last, kind, meal}]
  notes         text,
  marketing_ok  boolean not null default false,
  staff_notes   text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
drop trigger if exists bookings_touch on public.bookings;
create trigger bookings_touch before update on public.bookings for each row execute function public.touch_updated_at();

-- ───────────────── Contact messages ─────────────────
create table if not exists public.contact_messages (
  id            uuid primary key default gen_random_uuid(),
  status        text not null default 'new' check (status in ('new','replied','closed')),
  name          text not null,
  email         text not null,
  phone         text,
  topic         text,
  message       text not null,
  staff_notes   text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
drop trigger if exists contact_messages_touch on public.contact_messages;
create trigger contact_messages_touch before update on public.contact_messages for each row execute function public.touch_updated_at();

-- ───────────────── Staff (who may open the admin area) ─────────────────
create table if not exists public.staff (
  email         text primary key check (email = lower(email)),
  name          text,
  created_at    timestamptz not null default now()
);

-- ───────────────── Security ─────────────────
-- Row Level Security is on for every table. The only public permission is reading published trips.
-- Forms and the admin area write through the website's server with the secret key, never from the browser.
alter table public.trips            enable row level security;
alter table public.trip_requests    enable row level security;
alter table public.bookings         enable row level security;
alter table public.contact_messages enable row level security;
alter table public.staff            enable row level security;

-- Table access (new Supabase projects grant nothing by default).
-- Visitors (anon) may only read trips, and RLS below limits that to published ones. The website's server (service_role) does the rest.
grant usage on schema public to anon, authenticated, service_role;
grant select on public.trips to anon, authenticated;
grant select, insert, update, delete on public.trips, public.trip_requests, public.bookings, public.contact_messages, public.staff to service_role;

drop policy if exists "public reads published trips" on public.trips;
create policy "public reads published trips" on public.trips for select to anon, authenticated using (published);

create index if not exists trip_requests_created on public.trip_requests (created_at desc);
create index if not exists bookings_created on public.bookings (created_at desc);
create index if not exists contact_messages_created on public.contact_messages (created_at desc);

-- ───────────────── Starting trips (edit or replace them in the admin area) ─────────────────
insert into public.trips (slug, type, type_label, name, where_text, origin, origin_label, month, when_label, dates, currency, on_request, state, state_label, places_left, capacity, image, dest_code, sort) values
  ('ramadan-umrah-2027','umrah','Group Umrah','Ramadan Umrah · last 10 nights','Madinah + Makkah','LON','London','2027-03','Mar 2027','12–22 March 2027 · 10 nights · Madinah 4 + Makkah 6 · departs London Heathrow','GBP',false,'few','6 places left',6,30,'/media/card_umbrellas.jpg','MED',10),
  ('umrah-february-2027-lagos','umrah','Group Umrah','Umrah · 10 nights','Makkah + Madinah','LAG','Lagos','2027-02','Feb 2027',null,'NGN',false,'open','Booking open',null,null,'/media/trip-makkah.jpg','JED',20),
  ('umrah-may-2027-abuja','umrah','Group Umrah','Umrah · 7 nights','Makkah + Madinah','ABV','Abuja','2027-05','May 2027',null,'NGN',false,'open','Booking open',null,null,'/media/card_tower_16.jpg','JED',30),
  ('personalised-umrah','umrah','Personalised Umrah','Your dates, your hotel','Makkah + Madinah','ANY','London or Lagos','any','Any month',null,'GBP',true,'open','Tailor-made',null,null,'/media/card_tawaf.jpg',null,40),
  ('marrakech-girls-trip-april-2027','girls','Girls'' Trip','Marrakech · 5 nights','Riad + desert camp','LON','London','2027-04','Apr 2027',null,'GBP',false,'few','4 places left',4,null,'/media/trip-riad.jpg','RAK',50),
  ('marrakech-girls-trip-october-2027','girls','Girls'' Trip','Marrakech in autumn · 4 nights','Riad + rooftops','LON','London','2027-10','Oct 2027',null,'GBP',false,'open','Booking open',null,null,'/media/mar-tea.jpg','RAK',60),
  ('albania-guys-trip-2027','guys','Guys'' Trip','Albania · 6 nights','Tirana + the coast','LON','London','2027-06','Jun 2027',null,'GBP',false,'sold','Sold out',null,null,'/media/trip-albania.jpg','TIA',70),
  ('doha-family-holiday-2027','family','Family holiday','Doha · 5 nights','City + desert','LAG','Lagos','2027-08','Aug 2027',null,'NGN',false,'open','Booking open',null,null,'/media/trip-doha.jpg','DOH',80)
on conflict (slug) do nothing;

-- ───────────────── Admin access ─────────────────
-- 1. Supabase → Authentication → Users → Add user → enter the staff email and a password (tick "Auto Confirm User").
-- 2. Put the same email here (lower case) and run this line. Repeat for each person who should see the admin area.
insert into public.staff (email, name) values ('admin@safarlytravels.com', 'Safarly admin') on conflict (email) do nothing;
