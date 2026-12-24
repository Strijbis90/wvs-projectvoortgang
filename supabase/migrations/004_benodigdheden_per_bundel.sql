-- Benodigdheden horen bij één titel. Alleen het schema.

alter table public.bundel_benodigdheden
  add column bundel_id uuid references public.bundels (id) on delete cascade;
