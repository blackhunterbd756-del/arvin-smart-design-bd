-- কমল কলি স্পোর্টিং ক্লাব: আবেদন ও আপডেটের ইনবক্স
-- Supabase → SQL Editor-এ পুরোটা পেস্ট করে একবার "Run" চাপুন।

create table if not exists public.applications (
  id         bigint generated always as identity primary key,
  kind       text not null check (char_length(kind) between 1 and 40),
  message    text not null check (char_length(message) between 5 and 4000),
  status     text not null default 'new' check (status in ('new','seen','approved','rejected')),
  created_at timestamptz not null default now()
);

alter table public.applications enable row level security;

-- যে কেউ (লগইন ছাড়া) শুধু নতুন আবেদন জমা দিতে পারবে, কিছু পড়তে বা বদলাতে পারবে না
drop policy if exists "anyone can submit" on public.applications;
create policy "anyone can submit" on public.applications
  for insert to anon, authenticated
  with check (status = 'new');

-- শুধু লগইন করা কমিটির সদস্যরা দেখতে, বদলাতে ও মুছতে পারবে
drop policy if exists "committee can read" on public.applications;
create policy "committee can read" on public.applications
  for select to authenticated using (true);

drop policy if exists "committee can update" on public.applications;
create policy "committee can update" on public.applications
  for update to authenticated using (true) with check (true);

drop policy if exists "committee can delete" on public.applications;
create policy "committee can delete" on public.applications
  for delete to authenticated using (true);

revoke all on public.applications from anon;
grant insert on public.applications to anon;
grant select, insert, update, delete on public.applications to authenticated;

-- ধাপ ২: সাইটের লেখা (নোটিশ, কমিটি, টুর্নামেন্ট ইত্যাদি) এখানে থাকে
create table if not exists public.site_content (
  key text primary key check (char_length(key) <= 40),
  value jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.site_content enable row level security;
drop policy if exists "public read content" on public.site_content;
create policy "public read content" on public.site_content for select to anon, authenticated using (true);
drop policy if exists "committee write content" on public.site_content;
create policy "committee write content" on public.site_content for all to authenticated using (true) with check (key = 'site');
revoke all on public.site_content from anon;
grant select on public.site_content to anon;
grant select, insert, update, delete on public.site_content to authenticated;
notify pgrst, 'reload schema';

-- নিরাপত্তা: ফরম-বন্যা ঠেকানো (১০ মিনিটে ৬০টির বেশি আবেদন নিলে বাকিগুলো বাদ)
alter table public.applications drop constraint if exists applications_kind_format;
alter table public.applications add constraint applications_kind_format check (kind ~ '^[a-z0-9:_-]+$');
create or replace function public.limit_applications() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.applications where created_at > now() - interval '10 minutes') >= 60 then
    raise exception 'too many submissions, try later';
  end if;
  return new;
end $$;
revoke all on function public.limit_applications() from public, anon, authenticated;
drop trigger if exists limit_applications on public.applications;
create trigger limit_applications before insert on public.applications for each row execute function public.limit_applications();
