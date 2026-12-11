-- DIXIT is bespoke only: drop "Ready to Wear" from the consultation services,
-- and let clients attach their measurements to an enquiry.

begin;

-- Stops instead of guessing if an enquiry still uses the old service.
do $$
begin
  if exists (select 1 from public.consultation_requests where service = 'Ready to Wear') then
    raise exception 'Some enquiries use "Ready to Wear". Change their service first.';
  end if;
end $$;

alter table public.consultation_requests
  drop constraint if exists consultation_requests_service_check;

alter table public.consultation_requests
  add constraint consultation_requests_service_check
  check (service in (
    'Bespoke',
    'Womenswear',
    'Menswear',
    'Occasion Wear',
    'Styling',
    'Other'
  ));

-- { "unit": "in" | "cm", "values": { "chest": 40, ... } }, validated by the website.
alter table public.consultation_requests
  add column if not exists measurements jsonb;

alter table public.consultation_requests
  drop constraint if exists consultation_requests_measurements_check;

alter table public.consultation_requests
  add constraint consultation_requests_measurements_check
  check (
    measurements is null
    or (
      jsonb_typeof(measurements) = 'object'
      and measurements->>'unit' in ('in', 'cm')
      and jsonb_typeof(measurements->'values') = 'object'
      and pg_column_size(measurements) < 2000
    )
  );

-- The public form may send measurements; staff read them with the rest of the row.
grant insert (measurements) on table public.consultation_requests to anon;

commit;
