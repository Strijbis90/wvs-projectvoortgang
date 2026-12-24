-- Titels waaronder meerdere ideeën staan. Ideeën zelf blijven in ideeen.
-- Alleen het schema. De startindeling staat niet in dit bestand.

create table public.bundels (
  id uuid primary key default gen_random_uuid(),
  titel text not null,
  volgorde integer not null default 0
);

create table public.bundel_ideeen (
  id uuid primary key default gen_random_uuid(),
  bundel_id uuid not null references public.bundels (id) on delete cascade,
  idee_id uuid not null references public.ideeen (id) on delete cascade,
  volgorde integer not null default 0,
  unique (idee_id)
);

create index bundel_ideeen_bundel_id_idx on public.bundel_ideeen (bundel_id);

revoke all on table public.bundels from public, anon, authenticated;
revoke all on table public.bundel_ideeen from public, anon, authenticated;

grant select on table public.bundels to anon, authenticated;
grant insert, update, delete on table public.bundels to authenticated;

grant select on table public.bundel_ideeen to anon, authenticated;
grant insert, update, delete on table public.bundel_ideeen to authenticated;

alter table public.bundels enable row level security;
alter table public.bundel_ideeen enable row level security;

create policy "Iedereen mag bundels lezen"
on public.bundels
for select
to anon, authenticated
using (true);

create policy "Ingelogde gebruikers mogen bundels toevoegen"
on public.bundels
for insert
to authenticated
with check (true);

create policy "Ingelogde gebruikers mogen bundels wijzigen"
on public.bundels
for update
to authenticated
using (true)
with check (true);

create policy "Ingelogde gebruikers mogen bundels verwijderen"
on public.bundels
for delete
to authenticated
using (true);

create policy "Iedereen mag bundelideeen lezen"
on public.bundel_ideeen
for select
to anon, authenticated
using (true);

create policy "Ingelogde gebruikers mogen bundelideeen toevoegen"
on public.bundel_ideeen
for insert
to authenticated
with check (true);

create policy "Ingelogde gebruikers mogen bundelideeen wijzigen"
on public.bundel_ideeen
for update
to authenticated
using (true)
with check (true);

create policy "Ingelogde gebruikers mogen bundelideeen verwijderen"
on public.bundel_ideeen
for delete
to authenticated
using (true);
