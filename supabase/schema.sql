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

alter table public.ideeen enable row level security;
alter table public.acties enable row level security;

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
