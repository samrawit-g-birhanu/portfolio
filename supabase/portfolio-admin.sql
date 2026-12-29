create table if not exists public.portfolio_content (
  id text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.portfolio_content enable row level security;

-- API roles need table privileges in addition to RLS policies.
grant usage on schema public to anon, authenticated;
revoke all on table public.portfolio_content from anon, authenticated;
grant select on table public.portfolio_content to anon, authenticated;
grant insert, update on table public.portfolio_content to authenticated;

drop policy if exists "Public can read portfolio content" on public.portfolio_content;
create policy "Public can read portfolio content"
on public.portfolio_content
for select
to anon, authenticated
using (true);

drop policy if exists "Authenticated users can insert portfolio content" on public.portfolio_content;
create policy "Authenticated users can insert portfolio content"
on public.portfolio_content
for insert
to authenticated
with check (true);

drop policy if exists "Authenticated users can update portfolio content" on public.portfolio_content;
create policy "Authenticated users can update portfolio content"
on public.portfolio_content
for update
to authenticated
using (true)
with check (true);

insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view portfolio media" on storage.objects;
create policy "Public can view portfolio media"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'portfolio-media');

drop policy if exists "Authenticated users can upload portfolio media" on storage.objects;
create policy "Authenticated users can upload portfolio media"
on storage.objects for insert
to authenticated
with check (bucket_id = 'portfolio-media');

drop policy if exists "Authenticated users can update portfolio media" on storage.objects;
create policy "Authenticated users can update portfolio media"
on storage.objects for update
to authenticated
using (bucket_id = 'portfolio-media')
with check (bucket_id = 'portfolio-media');

drop policy if exists "Authenticated users can delete portfolio media" on storage.objects;
create policy "Authenticated users can delete portfolio media"
on storage.objects for delete
to authenticated
using (bucket_id = 'portfolio-media');
