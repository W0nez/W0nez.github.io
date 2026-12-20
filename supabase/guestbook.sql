-- Выполни этот файл целиком в Supabase → SQL Editor → New query.
create extension if not exists pgcrypto;

create table if not exists public.guestbook_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 40),
  message text not null check (char_length(trim(message)) between 2 and 1000),
  created_at timestamptz not null default now()
);

create table if not exists public.guestbook_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.guestbook_messages enable row level security;
alter table public.guestbook_admins enable row level security;

grant select, insert, delete on public.guestbook_messages to anon, authenticated;
grant select on public.guestbook_admins to authenticated;

 drop policy if exists "Anyone can read guestbook" on public.guestbook_messages;
create policy "Anyone can read guestbook" on public.guestbook_messages
  for select to anon, authenticated using (true);

drop policy if exists "Anyone can add a guestbook message" on public.guestbook_messages;
create policy "Anyone can add a guestbook message" on public.guestbook_messages
  for insert to anon, authenticated with check (true);

drop policy if exists "Only admins can delete guestbook messages" on public.guestbook_messages;
create policy "Only admins can delete guestbook messages" on public.guestbook_messages
  for delete to authenticated using (
    exists (select 1 from public.guestbook_admins a where a.user_id = auth.uid())
  );

drop policy if exists "Admins can read their own admin record" on public.guestbook_admins;
create policy "Admins can read their own admin record" on public.guestbook_admins
  for select to authenticated using (user_id = auth.uid());

-- После создания пользователя администратора в Supabase Auth выполни отдельно,
-- заменив адрес на email своего аккаунта:
-- insert into public.guestbook_admins (user_id)
-- select id from auth.users where email = 'ТВОЙ_EMAIL';
