-- Informatiehouder op acties. Eenmalig uitvoeren in de Supabase SQL-editor.
-- Bestaande rijen, kolommen en relaties blijven staan.
-- Bestaande acties krijgen een lege informatiehouder.
-- Deadline, eerstvolgende stap en opmerkingen blijven in de database staan.
-- De bestaande RLS-policies gelden voor de hele tabel, dus ook voor deze kolom.
-- Alleen ingelogde gebruikers mogen acties lezen en de informatiehouder wijzigen.

alter table public.acties
  add column if not exists informatiehouder text not null default '';
