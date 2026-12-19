-- Informatiehouder op ideeën. Eenmalig uitvoeren in de Supabase SQL-editor.
-- Bestaande rijen, kolommen en relaties blijven staan.
-- Bestaande ideeën krijgen een lege informatiehouder.
-- De bestaande RLS-policies gelden voor de hele tabel, dus ook voor deze kolom.
-- Iedereen mag ideeën blijven lezen. Alleen ingelogde gebruikers mogen de informatiehouder wijzigen.

alter table public.ideeen
  add column if not exists informatiehouder text not null default '';
