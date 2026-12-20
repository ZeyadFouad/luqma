-- Luqma database: run once in Supabase → SQL Editor → New query → Run
create table if not exists public.items (
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  col        text not null,          -- meals | favs | products | weights | days | settings
  id         text not null,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, col, id)
);

alter table public.items enable row level security;

drop policy if exists "own rows" on public.items;
create policy "own rows" on public.items
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create index if not exists items_user_col on public.items (user_id, col);

-- New Supabase projects do not grant Data API access by default
grant select, insert, update, delete on public.items to authenticated, service_role;

-- Notifications scheduler (every 15 min). Reads its key from items (col='sys', id='crontoken'), created when you enable notifications.
create extension if not exists pg_cron with schema pg_catalog;
create extension if not exists pg_net;
select cron.schedule('luqma-notify','*/15 * * * *',$$select net.http_post(url:='https://luqma-nine.vercel.app/api/cron',headers:=jsonb_build_object('Content-Type','application/json','Authorization','Bearer '||coalesce((select data->>'token' from public.items where col='sys' and id='crontoken' limit 1),'')),body:='{}'::jsonb,timeout_milliseconds:=25000)$$);
