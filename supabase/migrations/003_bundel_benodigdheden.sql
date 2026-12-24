-- Aantekeningen onderaan de pagina Gebundelde ideeën.
-- Alleen het schema. Geen startdata.

create table public.bundel_benodigdheden (
  id uuid primary key default gen_random_uuid(),
  tekst text not null default ''
);

revoke all on table public.bundel_benodigdheden from public, anon, authenticated;

grant select on table public.bundel_benodigdheden to anon, authenticated;
grant insert, update, delete on table public.bundel_benodigdheden to authenticated;

alter table public.bundel_benodigdheden enable row level security;

create policy "Iedereen mag benodigdheden lezen"
on public.bundel_benodigdheden
for select
to anon, authenticated
using (true);

create policy "Ingelogde gebruikers mogen benodigdheden toevoegen"
on public.bundel_benodigdheden
for insert
to authenticated
with check (true);

create policy "Ingelogde gebruikers mogen benodigdheden wijzigen"
on public.bundel_benodigdheden
for update
to authenticated
using (true)
with check (true);

create policy "Ingelogde gebruikers mogen benodigdheden verwijderen"
on public.bundel_benodigdheden
for delete
to authenticated
using (true);
