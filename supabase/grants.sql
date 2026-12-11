-- Safarly: give the website access to its tables. Run once in Supabase → SQL Editor → New query → paste → Run.
-- Visitors can only read trips (and only published ones, because of Row Level Security). Everything else goes through the website's server.
grant usage on schema public to anon, authenticated, service_role;
grant select on public.trips to anon, authenticated;
grant select, insert, update, delete on public.trips, public.trip_requests, public.bookings, public.contact_messages, public.staff to service_role;
