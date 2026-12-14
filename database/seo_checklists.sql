-- Private AI Search checklist progress
-- Run once in Supabase Dashboard > SQL Editor.

create table if not exists public.seo_checklists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  audit_url text not null default 'https://www.pillangoelmeny.hu/',
  checked text[] not null default '{}'::text[],
  notes jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id)
);

create or replace function public.set_seo_checklist_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists seo_checklists_updated_at on public.seo_checklists;
create trigger seo_checklists_updated_at
before update on public.seo_checklists
for each row execute function public.set_seo_checklist_updated_at();

alter table public.seo_checklists enable row level security;

revoke all on table public.seo_checklists from public, anon, authenticated;
grant select, insert, update, delete on table public.seo_checklists to authenticated;

drop policy if exists "Users read own SEO checklist" on public.seo_checklists;
create policy "Users read own SEO checklist"
on public.seo_checklists for select
using ((select auth.uid()) = user_id);

drop policy if exists "Users insert own SEO checklist" on public.seo_checklists;
create policy "Users insert own SEO checklist"
on public.seo_checklists for insert
with check ((select auth.uid()) = user_id);

drop policy if exists "Users update own SEO checklist" on public.seo_checklists;
create policy "Users update own SEO checklist"
on public.seo_checklists for update
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users delete own SEO checklist" on public.seo_checklists;
create policy "Users delete own SEO checklist"
on public.seo_checklists for delete
using ((select auth.uid()) = user_id);
