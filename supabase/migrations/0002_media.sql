-- Media uploads: image/document columns + a public Storage bucket.
-- Run this after 0001_schema.sql. Safe to run more than once.

-- 1) New image columns on content tables.
alter table public.office_bearers add column if not exists photo_url text not null default '';
alter table public.advisors      add column if not exists photo_url text not null default '';
alter table public.chapters      add column if not exists logo_url  text not null default '';
alter table public.events        add column if not exists image_url text not null default '';

-- 2) Public Storage bucket for admin uploads (images and documents).
--    Uploads are performed server-side with the service-role key (which
--    bypasses RLS); the bucket is public so files are served by URL.
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

-- 3) Allow anyone to read objects in the media bucket (public website assets).
drop policy if exists "Public read for media" on storage.objects;
create policy "Public read for media"
  on storage.objects for select
  using (bucket_id = 'media');
