-- Run once in Supabase → SQL Editor.

-- Invited guests. Not used by the site yet: ready for personal links and seating.
create table if not exists public.guests (
  id          uuid primary key default gen_random_uuid(),
  full_name   text not null,
  phone       text,
  side        text check (side in ('bride', 'groom')),
  table_no    int,
  created_at  timestamptz not null default now()
);

create table if not exists public.rsvps (
  id          uuid primary key,              -- created in the browser, so a retry never duplicates
  guest_id    uuid references public.guests (id) on delete set null,
  full_name   text not null check (char_length(full_name) between 2 and 120),
  attending   boolean not null,
  guests      int not null check (guests between 0 and 20),
  message     text check (char_length(message) <= 500),
  created_at  timestamptz not null default now(),
  check (attending or guests = 0)
);

alter table public.guests enable row level security;
alter table public.rsvps  enable row level security;

revoke all on public.guests from anon;
revoke all on public.rsvps  from anon;
grant insert (id, full_name, attending, guests, message) on public.rsvps to anon;

-- Visitors may add an answer. No select policy: nobody can read the list with the public key.
drop policy if exists "visitors can rsvp" on public.rsvps;
create policy "visitors can rsvp" on public.rsvps for insert to anon with check (guest_id is null);

-- Totals for the hosts (open it in the Supabase table editor).
create or replace view public.rsvp_summary with (security_invoker = true) as
select
  count(*) filter (where attending)       as families_coming,
  coalesce(sum(guests), 0)                as people_coming,
  count(*) filter (where not attending)   as declined
from public.rsvps;
revoke all on public.rsvp_summary from anon;
