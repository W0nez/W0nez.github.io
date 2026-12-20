-- Public playback, administrator-only uploads for the personal music page.
-- Run this in Supabase SQL Editor after supabase/guestbook.sql.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('music', 'music', true, 52428800, array['audio/mpeg'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "music_admin_select" on storage.objects;
create policy "music_admin_select"
on storage.objects for select
to authenticated
using (
  bucket_id = 'music'
  and exists (
    select 1 from public.guestbook_admins
    where user_id = (select auth.uid())
  )
);

drop policy if exists "music_admin_insert" on storage.objects;
create policy "music_admin_insert"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'music'
  and exists (
    select 1 from public.guestbook_admins
    where user_id = (select auth.uid())
  )
);

drop policy if exists "music_admin_update" on storage.objects;
create policy "music_admin_update"
on storage.objects for update
to authenticated
using (
  bucket_id = 'music'
  and exists (
    select 1 from public.guestbook_admins
    where user_id = (select auth.uid())
  )
)
with check (
  bucket_id = 'music'
  and exists (
    select 1 from public.guestbook_admins
    where user_id = (select auth.uid())
  )
);
