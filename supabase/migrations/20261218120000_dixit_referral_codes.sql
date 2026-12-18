-- Influencer referral codes.
-- Clients pay the normal price; a code gives them faster making (1 week instead of 1½)
-- and earns the influencer a fixed amount each time that client pays for an order.
--   referral_codes:    one row per influencer code (super admins manage them)
--   referral_earnings: one row per paid order credited to a code (staff record, super admins mark paid)
--   consultation_requests.referral_code: the code a client entered or arrived with

begin;

create table if not exists public.referral_codes (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Z0-9]{3,20}$'),
  influencer_name text not null check (char_length(influencer_name) between 1 and 120),
  contact text check (char_length(contact) <= 200),
  payout_ghs numeric(10, 2) not null default 400 check (payout_ghs >= 0),
  active boolean not null default true,
  notes text check (char_length(notes) <= 2000),
  created_at timestamptz not null default now()
);

create table if not exists public.referral_earnings (
  id uuid primary key default gen_random_uuid(),
  code_id uuid not null references public.referral_codes (id) on delete restrict,
  enquiry_id uuid references public.consultation_requests (id) on delete set null,
  client_name text not null check (char_length(client_name) between 1 and 120),
  order_note text check (char_length(order_note) <= 300),
  amount_ghs numeric(10, 2) not null check (amount_ghs >= 0),
  ordered_on date not null default current_date,
  paid_out_at timestamptz,
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now()
);
create index if not exists referral_earnings_code_idx on public.referral_earnings (code_id);
create index if not exists referral_earnings_enquiry_idx on public.referral_earnings (enquiry_id);

alter table public.referral_codes enable row level security;
alter table public.referral_earnings enable row level security;

-- Codes: all staff can read (to see who referred an enquiry); super admins manage.
drop policy if exists "Staff can read referral codes" on public.referral_codes;
create policy "Staff can read referral codes" on public.referral_codes
  for select to authenticated using ((select public.is_staff()));

drop policy if exists "Super admins manage referral codes" on public.referral_codes;
create policy "Super admins manage referral codes" on public.referral_codes
  for all to authenticated
  using ((select private.is_super_admin())) with check ((select private.is_super_admin()));

-- Earnings: staff read and record paid orders; super admins mark payouts and correct mistakes.
drop policy if exists "Staff can read referral earnings" on public.referral_earnings;
create policy "Staff can read referral earnings" on public.referral_earnings
  for select to authenticated using ((select public.is_staff()));

drop policy if exists "Staff can record referral earnings" on public.referral_earnings;
create policy "Staff can record referral earnings" on public.referral_earnings
  for insert to authenticated with check ((select public.is_staff()) and paid_out_at is null);

drop policy if exists "Super admins update referral earnings" on public.referral_earnings;
create policy "Super admins update referral earnings" on public.referral_earnings
  for update to authenticated
  using ((select private.is_super_admin())) with check ((select private.is_super_admin()));

drop policy if exists "Super admins delete referral earnings" on public.referral_earnings;
create policy "Super admins delete referral earnings" on public.referral_earnings
  for delete to authenticated using ((select private.is_super_admin()));

grant select, insert, update, delete on public.referral_codes to authenticated;
grant select, insert, update, delete on public.referral_earnings to authenticated;

-- The code on an enquiry. The website only saves codes that are active.
alter table public.consultation_requests
  add column if not exists referral_code text;
alter table public.consultation_requests
  drop constraint if exists consultation_requests_referral_code_check;
alter table public.consultation_requests
  add constraint consultation_requests_referral_code_check
  check (referral_code is null or referral_code ~ '^[A-Z0-9]{3,20}$');

grant insert (referral_code) on table public.consultation_requests to anon;
-- Staff can attach a code by hand (for example a client who gave it on WhatsApp).
grant update (referral_code) on table public.consultation_requests to authenticated;

-- Lets the public website check a code without seeing the table.
create or replace function public.referral_code_active(p_code text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.referral_codes
    where code = upper(trim(p_code)) and active
  );
$$;
revoke execute on function public.referral_code_active(text) from public;
grant execute on function public.referral_code_active(text) to anon, authenticated;

commit;
