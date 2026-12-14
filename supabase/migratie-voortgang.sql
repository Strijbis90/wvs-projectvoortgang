-- Voortgang op ideeën. Eenmalig uitvoeren in de Supabase SQL-editor.
-- Bestaande rijen, kolommen en relaties blijven staan.
-- Een nieuwe kolom met een vaste standaardwaarde vult bestaande ideeën met 0 en een lege toelichting.
-- De bestaande RLS-policies gelden voor de hele tabel, dus ook voor deze kolommen.
-- Iedereen mag ideeën blijven lezen. Alleen ingelogde gebruikers mogen de voortgang wijzigen.

alter table public.ideeen
  add column if not exists voortgang integer not null default 0;

alter table public.ideeen
  add column if not exists voortgang_toelichting text not null default '';

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'ideeen_voortgang_check'
      and conrelid = 'public.ideeen'::regclass
  ) then
    alter table public.ideeen
      add constraint ideeen_voortgang_check check (voortgang between 0 and 100);
  end if;
end $$;
