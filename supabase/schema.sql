-- Organisatieontwikkeling Zuiveren
-- Eenmalig uitvoeren in de Supabase SQL-editor.
-- Ideeën zijn openbaar leesbaar. Alleen ingelogde gebruikers mogen schrijven.
-- Acties zijn alleen voor ingelogde gebruikers.

create table public.ideeen (
  id uuid primary key default gen_random_uuid(),
  actienummer text not null unique,
  onderwerp text not null,
  toelichting text not null default '',
  eigenaar text not null,
  actiehouder text not null default '',
  informatiehouder text not null default '',
  winst text not null default '',
  obstakels text not null default '',
  status text not null default 'Nieuw'
    check (status in ('Nieuw', 'In uitvoering', 'Geparkeerd', 'Afgerond')),
  prioriteit text not null default 'Normaal'
    check (prioriteit in ('Laag', 'Normaal', 'Hoog')),
  planning text not null default '',
  voortgang integer not null default 0
    check (voortgang between 0 and 100),
  voortgang_toelichting text not null default ''
);

create table public.acties (
  id uuid primary key default gen_random_uuid(),
  idee_id uuid not null references public.ideeen (id) on delete cascade,
  naam text not null,
  toelichting text not null default '',
  actiehouder text not null,
  informatiehouder text not null default '',
  deadline date,
  status text not null default 'Open'
    check (status in ('Open', 'Bezig', 'Afgerond')),
  volgende_stap text not null default '',
  opmerkingen text not null default ''
);

create index acties_idee_id_idx on public.acties (idee_id);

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

create table public.bundel_benodigdheden (
  id uuid primary key default gen_random_uuid(),
  bundel_id uuid not null unique references public.bundels (id) on delete cascade,
  tekst text not null default ''
);

-- Actienummer 001, 002, ... als de invoer leeg is.
create sequence public.idee_actienummer_seq;

create or replace function public.zet_actienummer()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  kandidaat text;
begin
  if new.actienummer is null or btrim(new.actienummer) = '' then
    loop
      kandidaat := lpad(nextval('public.idee_actienummer_seq')::text, 3, '0');
      exit when not exists (
        select 1 from public.ideeen where actienummer = kandidaat
      );
    end loop;
    new.actienummer := kandidaat;
  end if;
  return new;
end;
$$;

create trigger ideeen_actienummer
before insert on public.ideeen
for each row
execute function public.zet_actienummer();

-- Geen openbare schrijfrechten. Anon mag acties niet zien.
revoke all on table public.ideeen from public, anon, authenticated;
revoke all on table public.acties from public, anon, authenticated;

grant select on table public.ideeen to anon, authenticated;
grant insert, update, delete on table public.ideeen to authenticated;

grant select, insert, update, delete on table public.acties to authenticated;

revoke all on table public.bundels from public, anon, authenticated;
revoke all on table public.bundel_ideeen from public, anon, authenticated;

grant select on table public.bundels to anon, authenticated;
grant insert, update, delete on table public.bundels to authenticated;

grant select on table public.bundel_ideeen to anon, authenticated;
grant insert, update, delete on table public.bundel_ideeen to authenticated;

revoke all on table public.bundel_benodigdheden from public, anon, authenticated;

grant select on table public.bundel_benodigdheden to anon, authenticated;
grant insert, update, delete on table public.bundel_benodigdheden to authenticated;

alter table public.ideeen enable row level security;
alter table public.acties enable row level security;
alter table public.bundels enable row level security;
alter table public.bundel_ideeen enable row level security;
alter table public.bundel_benodigdheden enable row level security;

create policy "Iedereen mag ideeen lezen"
on public.ideeen
for select
to anon, authenticated
using (true);

create policy "Ingelogde gebruikers mogen ideeen toevoegen"
on public.ideeen
for insert
to authenticated
with check (true);

create policy "Ingelogde gebruikers mogen ideeen wijzigen"
on public.ideeen
for update
to authenticated
using (true)
with check (true);

create policy "Ingelogde gebruikers mogen ideeen verwijderen"
on public.ideeen
for delete
to authenticated
using (true);

create policy "Ingelogde gebruikers mogen acties lezen"
on public.acties
for select
to authenticated
using (true);

create policy "Ingelogde gebruikers mogen acties toevoegen"
on public.acties
for insert
to authenticated
with check (true);

create policy "Ingelogde gebruikers mogen acties wijzigen"
on public.acties
for update
to authenticated
using (true)
with check (true);

create policy "Ingelogde gebruikers mogen acties verwijderen"
on public.acties
for delete
to authenticated
using (true);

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
