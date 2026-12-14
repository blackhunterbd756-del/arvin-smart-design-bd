-- কমল কলি স্পোর্টিং ক্লাব: সদস্যের নোটিশ প্রস্তাব + অনুমোদনকারী
-- Supabase → SQL Editor-এ পুরোটা পেস্ট করে একবার "Run" চাপুন। (শেষে বাড়তি কোনো চিহ্ন যোগ হলে মুছে দিন)

-- ১) অনুমোদনকারীদের তালিকা (এরা সাইটের সব লেখা বদলাতে ও নোটিশ অনুমোদন করতে পারবে)
create table if not exists public.approvers (email text primary key);
alter table public.approvers enable row level security;
insert into public.approvers (email) values ('sagar@komolkoli.club') on conflict do nothing;

create or replace function public.is_approver() returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.approvers where email = lower(coalesce(auth.jwt() ->> 'email', '')))
$$;
revoke all on function public.is_approver() from public, anon;
grant execute on function public.is_approver() to authenticated;

-- ২) সাইটের লেখা শুধু অনুমোদনকারীরা বদলাতে পারবে
drop policy if exists "committee write content" on public.site_content;
drop policy if exists "approvers write content" on public.site_content;
create policy "approvers write content" on public.site_content for all to authenticated
  using (public.is_approver()) with check (key = 'site' and public.is_approver());

-- ৩) নোটিশ প্রস্তাব
create table if not exists public.notice_proposals (
  id         bigint generated always as identity primary key,
  author     text not null default lower(coalesce(auth.jwt() ->> 'email', '')),
  title      text not null check (char_length(title) between 3 and 150),
  body       text not null check (char_length(body) between 5 and 4000),
  status     text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);
alter table public.notice_proposals enable row level security;

drop policy if exists "member can propose" on public.notice_proposals;
create policy "member can propose" on public.notice_proposals for insert to authenticated
  with check (status = 'pending' and author = lower(coalesce(auth.jwt() ->> 'email', '')));

drop policy if exists "read own or approver" on public.notice_proposals;
create policy "read own or approver" on public.notice_proposals for select to authenticated
  using (author = lower(coalesce(auth.jwt() ->> 'email', '')) or public.is_approver());

drop policy if exists "approver can update" on public.notice_proposals;
create policy "approver can update" on public.notice_proposals for update to authenticated
  using (public.is_approver()) with check (public.is_approver());

drop policy if exists "approver can delete" on public.notice_proposals;
create policy "approver can delete" on public.notice_proposals for delete to authenticated
  using (public.is_approver());

revoke all on public.notice_proposals from anon;
grant select, insert, update, delete on public.notice_proposals to authenticated;
revoke all on public.approvers from anon, authenticated;
notify pgrst, 'reload schema';
