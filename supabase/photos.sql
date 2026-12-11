-- Safarly: trip photo galleries + an admin login. Run once in Supabase -> SQL Editor -> New query -> paste -> Run.
alter table public.trips add column if not exists gallery text[] not null default '{}';
insert into public.staff (email, name) values ('your.login@email.com', 'Your name')  -- the email you sign in to /admin with, lower case on conflict do nothing;
