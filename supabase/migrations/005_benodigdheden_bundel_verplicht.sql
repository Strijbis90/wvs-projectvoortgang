-- Elke titel heeft hoogstens één rij met benodigdheden. Alleen het schema.
-- Bestaande rijen moeten eerst een bundel_id hebben.

alter table public.bundel_benodigdheden
  alter column bundel_id set not null;

alter table public.bundel_benodigdheden
  add constraint bundel_benodigdheden_bundel_id_key unique (bundel_id);
