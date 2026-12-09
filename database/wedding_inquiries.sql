-- Pillangó Élmény: public wedding inquiry submission
-- Run this once in Supabase Dashboard > SQL Editor.

create table if not exists public.wedding_inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  wedding_date date,
  venue text not null,
  experience text not null,
  guest_count integer,
  message text not null default '',
  consent boolean not null,
  consent_version text not null default '2026-12-08'
);

alter table public.wedding_inquiries enable row level security;

create index if not exists wedding_inquiries_email_created_idx
  on public.wedding_inquiries (email, created_at);

revoke all on table public.wedding_inquiries from public, anon, authenticated;
grant all on table public.wedding_inquiries to service_role;

create or replace function public.submit_wedding_inquiry(
  p_name text,
  p_email text,
  p_phone text,
  p_wedding_date date default null,
  p_venue text default '',
  p_experience text default 'Még nem tudom',
  p_guest_count integer default null,
  p_message text default ''
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  new_id uuid;
begin
  perform pg_advisory_xact_lock(hashtext(lower(p_email)));

  if (
    select count(*)
    from public.wedding_inquiries
    where email = lower(p_email)
      and created_at > now() - interval '15 minutes'
  ) >= 3 then
    raise exception 'Too many requests';
  end if;

  insert into public.wedding_inquiries (
    name, email, phone, wedding_date, venue, experience,
    guest_count, message, consent
  ) values (
    p_name, lower(p_email), p_phone, p_wedding_date, p_venue,
    p_experience, p_guest_count, p_message, true
  )
  returning id into new_id;

  return new_id;
end;
$$;

revoke all on function public.submit_wedding_inquiry(
  text, text, text, date, text, text, integer, text
) from public, anon, authenticated;

grant execute on function public.submit_wedding_inquiry(
  text, text, text, date, text, text, integer, text
) to service_role;
