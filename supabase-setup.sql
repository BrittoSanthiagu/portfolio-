-- BRITTO S PORTFOLIO — Supabase database and security setup
-- 1. Create a Supabase project.
-- 2. Create your admin user in Authentication > Users (do NOT enable public sign-ups).
-- 3. Copy that user's UUID and replace ADMIN_USER_UUID below.
-- 4. Run this entire script in Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text,
  description text not null,
  tools text,
  project_date text,
  cover_url text,
  gallery_urls text[] not null default '{}',
  video_url text,
  video_file_url text,
  model_url text,
  model_type text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
on public.projects for select
using (published = true or auth.uid() = 'ADMIN_USER_UUID'::uuid);

drop policy if exists "Only portfolio admin can insert projects" on public.projects;
create policy "Only portfolio admin can insert projects"
on public.projects for insert
to authenticated
with check (auth.uid() = 'ADMIN_USER_UUID'::uuid);

drop policy if exists "Only portfolio admin can update projects" on public.projects;
create policy "Only portfolio admin can update projects"
on public.projects for update
to authenticated
using (auth.uid() = 'ADMIN_USER_UUID'::uuid)
with check (auth.uid() = 'ADMIN_USER_UUID'::uuid);

drop policy if exists "Only portfolio admin can delete projects" on public.projects;
create policy "Only portfolio admin can delete projects"
on public.projects for delete
to authenticated
using (auth.uid() = 'ADMIN_USER_UUID'::uuid);

-- Public file bucket. Visitors can view files; only the admin can upload/delete.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-files',
  'portfolio-files',
  true,
  52428800,
  array[
    'image/jpeg','image/png','image/webp','image/gif',
    'video/mp4','video/webm','video/quicktime',
    'model/gltf-binary','model/gltf+json','model/stl','application/octet-stream',
    'application/step','application/x-step','application/iges'
  ]
)
on conflict (id) do update set public = true, file_size_limit = 52428800;

drop policy if exists "Public can view portfolio files" on storage.objects;
create policy "Public can view portfolio files"
on storage.objects for select
using (bucket_id = 'portfolio-files');

drop policy if exists "Admin can upload portfolio files" on storage.objects;
create policy "Admin can upload portfolio files"
on storage.objects for insert
to authenticated
with check (bucket_id = 'portfolio-files' and auth.uid() = 'ADMIN_USER_UUID'::uuid);

drop policy if exists "Admin can update portfolio files" on storage.objects;
create policy "Admin can update portfolio files"
on storage.objects for update
to authenticated
using (bucket_id = 'portfolio-files' and auth.uid() = 'ADMIN_USER_UUID'::uuid)
with check (bucket_id = 'portfolio-files' and auth.uid() = 'ADMIN_USER_UUID'::uuid);

drop policy if exists "Admin can delete portfolio files" on storage.objects;
create policy "Admin can delete portfolio files"
on storage.objects for delete
to authenticated
using (bucket_id = 'portfolio-files' and auth.uid() = 'ADMIN_USER_UUID'::uuid);

-- IMPORTANT:
-- Keep Supabase Auth public sign-ups disabled.
-- Never expose the service_role key in js/config.js.
-- Change the admin UUID in every policy above before running this script.