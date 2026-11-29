-- Explore catalogue (Nov 2026): pieces now belong to these categories.
--   Menswear: kaftans, casual, suits, gym-wear
--   Womenswear: womenswear      Accessories: accessories
-- Stops instead of guessing if any piece still uses an old collection name.

begin;

do $$
begin
  if exists (
    select 1 from public.pieces
    where collection not in ('kaftans', 'casual', 'suits', 'gym-wear', 'womenswear', 'accessories')
  ) then
    raise exception 'Some pieces still use an old collection. Move them to a new category first.';
  end if;
end
$$;

alter table public.pieces drop constraint if exists pieces_collection_check;
alter table public.pieces
  add constraint pieces_collection_check
  check (collection in ('kaftans', 'casual', 'suits', 'gym-wear', 'womenswear', 'accessories'));

commit;
