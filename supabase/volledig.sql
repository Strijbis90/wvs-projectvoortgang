-- Organisatieontwikkeling Zuiveren
-- Een bestand met alle velden en de huidige ideeën.
-- Uitvoeren in de Supabase SQL-editor. Bestaande rijen worden niet gewist en niet overschreven.
-- Acties kunnen hier niet worden uitgelezen: die tabel is alleen zichtbaar voor ingelogde gebruikers.

alter table public.ideeen add column if not exists informatiehouder text not null default '';
alter table public.ideeen add column if not exists voortgang integer not null default 0;
alter table public.ideeen add column if not exists voortgang_toelichting text not null default '';
alter table public.ideeen add column if not exists planning text not null default '';

alter table public.acties add column if not exists informatiehouder text not null default '';
alter table public.acties add column if not exists deadline date;
alter table public.acties add column if not exists volgende_stap text not null default '';
alter table public.acties add column if not exists opmerkingen text not null default '';

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'ideeen_voortgang_check'
      and conrelid = 'public.ideeen'::regclass
  ) then
    alter table public.ideeen
      add constraint ideeen_voortgang_check check (voortgang between 0 and 100);
  end if;
end $$;

insert into public.ideeen (
  id, actienummer, onderwerp, toelichting, eigenaar, actiehouder,
  winst, obstakels, status, prioriteit, planning, voortgang, voortgang_toelichting
) values
  ('48606279-c21c-45e7-8541-a288db4855e0', '001', 'Registratie standen rioolgemalen *', 'bijv. via AI', 'Robert postma', '', 'tijdswinst minimaal', '', 'Geparkeerd', 'Laag', '', 62, ''),
  ('a4c5f433-a5ad-4826-a348-0bc39ecc6101', '002', 'Inspectie gemalen', 'frequentie en specifieke werkzaamheden', 'Pieter', 'Erwin', 'kwaliteit, minder risico - uniforme manier van werken.', '', 'In uitvoering', 'Normaal', '01-01-2027', 14, ''),
  ('8c1d0b02-80f1-4d97-8f66-303969396193', '003', 'Flexibelere inzet personeel', 'Pieterplan, aanwezigheidsplanning. Bezetting zuiveringen', 'Pieter', 'dick --> contact pieter', 'efficientie', 'software...', 'In uitvoering', 'Hoog', '', 20, ''),
  ('f3855f00-f865-48bb-9f34-bebc9efbdf35', '004', 'Basis data rioolgemalen', 'database met standaard kerngetallen voor rioolgemalen
- centrale plek (app) voor alle gegevens rioolgemalen, vergunningen ed', 'robert', 'Harry/robert', 'overzicht', '', 'In uitvoering', 'Laag', '', 0, ''),
  ('5bdcb4ae-74bb-4ee5-9d0e-a858af5a058e', '005', 'Toepassing AI bij storingen en gemalen', 'Meer gebruik bij storingen/gemalen. Boomstructuur bepalen', 'robert', 'Harry/robert', 'Beheersinformatie gebundeld', 'it.', 'In uitvoering', 'Normaal', '', 0, ''),
  ('6e52b18f-a2a9-4561-8957-0516b10b5a31', '006', 'Uniforme datacontrole', 'Systemen op dezelfde wijze naar data laten kijken. Welk systeem is leidend?', 'Johan', 'Harry', '1 standaard gebruiken. minder foutgevoelig.', '', 'In uitvoering', 'Normaal', '', 0, ''),
  ('3641a695-cd1e-4b0a-9862-0ecbba7b6e27', '007', 'LZP/Chemlog *', 'Mogelijkheden onderzoeken " Via foto"  bestellen/ pakbon', 'Harry', '', '', '', 'Geparkeerd', 'Normaal', '', 0, ''),
  ('7a203595-efa6-43a7-a3b1-833b473ec6b6', '008', 'Het opstellen en verzenden van Contractverlengingen automatiseren', 'AI-module ontwikkelen die contracten inleest en hierin zoekt naar de voorwaarden m.b.t. het verlengen van een contract, de contactgegevens, contractnummer etc. Zet deze gegevens vervolgens om naar een contractverlengbrief welke ter onderteking aangeboden kan worden bij betreffende Contracteigenaar, vervolgens kan deze per mail verstuurd worden naar betreffende Firma (ook deze laatste 2 stappen zouden geautomatiseerd kunnen worden)', 'Gonda/Tom', 'Tom/Gonda', 'Veel tijdswinst, minder grote kans op fouten mits alle gegevens correct opgevoerd zijn', 'Contracten moeten worden ingelezen door een AI-module, mag dit juridisch? Indien verregaande automatisering (volledig) dient het AI-model ook toegang te krijgen tot bijvoorbeeld Mercell/Validsign', 'In uitvoering', 'Normaal', '', 0, ''),
  ('3690b7fc-eb55-458f-ae13-f39d4feffa11', '009', 'Prestatieverklaringen aanleveren per foto waarna deze automatisch verder verwerkt worden *', 'AI-module ontwikkelen die gegevens van foto''s inleest m.b.t. prestatieverklaringen, denk aan Ordernummer/Leverdatum/Controledatum/Handtekening voor ontvangst en controle', 'Gonda', '', 'Tijdswinst', 'Er zal een koppeling moeten worden gemaakt naar AllSolutions', 'Geparkeerd', 'Normaal', '', 0, ''),
  ('19f73a68-6556-47c4-bb52-9ea730f5b5e9', '010', 'Aan de hand van een trend qua chemicalienverbruik, automatisch chemicalien bestellingen laten plaatsvinden (kan ook d.m.v. een niveausensor)', 'Bij de wetenschap van een relatief constant chemicalienverbruik van een proces, kan er a.d.h.v. de trending worden bepaald wanneer er chemicalien bijbesteld dienen te worden (vooraf rekening houdend met levertijden etc.) voor zowel de waterlijn/sliblijn alsook de lab-chemicalien. Kan eventueel gekoppeld worden aan bestaande niveausensoren', 'Tom', '', 'Tijdswinst, gemak en indien juist geconfigureerd ook minder kans op fouten', '', 'Geparkeerd', 'Laag', '', 0, ''),
  ('bcb66891-2d44-4bd8-bebe-f19dd6e9cf9b', '011', 'Slibplanning automatiseren', 'Centraal model opstellen dat van alle locaties de slib-niveau''s ophaalt/bijhoudt en a.d.h. daarvan automatisch de slibplanningen opstelt', 'Tom', '', 'Tijdswinst, constantere aanvoer', 'Kans dat de "menselijke" factor  hier wellicht te weinig in meegenomen wordt, er kunnen uiteraard factoren van buitenaf zijn die niet in deze berekening mee worden genomen, dus hier dient nog verder over gediscusieerd te worden', 'Geparkeerd', 'Normaal', '', 0, ''),
  ('2de896d9-1154-46fa-a310-a0925252016a', '012', 'Automatisch verwerken contract indexaties', 'Mailadres waarop alle indexering m.b.t. de contracten binnenkomen (is nu vaak een wirwar). Deze kunnen vervolgens door een AI-model ingelezen worden en verder worden verwerkt. Er kan tevens een koppeling worden gemaakt met de contracten zodat het AI-model kan nagaan of de toegepaste indexen wel de juist zijn', 'Tom', 'Tom/Gonda', 'Veel tijdswinst, minder grote kans op fouten mits alle gegevens correct opgevoerd zijn', 'Contracten moeten eventueel worden ingelezen door een AI-module, mag dit juridisch?', 'In uitvoering', 'Hoog', '', 0, ''),
  ('8dd4a8ce-74b3-4e30-93d0-8f45e200a44b', '013', 'Jaarplanningen m.b.t. Onderhoud geautomatiseerd laten toevoegen aan betreffende agenda''s *', 'Een AI-model de jaarplanningen van de bij ons werkzame Firma''s laten inlezen en deze geautomatiseerd in betreffende agenda''s laten zetten (geldt ook voor T&O)', 'Tom', 'Dick', 'Veel tijdswinst, minder grote kans op fouten mits alle gegevens correct opgevoerd zijn', '', 'Geparkeerd', 'Laag', '', 0, ''),
  ('614fcf3b-9d19-40bb-a58c-95af274e0df0', '014', 'Jaarplanningen m.b.t. Bemonsteringen geautomatiseerd laten toevoegen aan betreffende agenda''s', 'Een AI-model de jaarplanningen van Aqualysis/WVS laten inlezen en deze geautomatiseerd in betreffende agenda''s laten zetten', 'Tom', 'Dick', 'Veel tijdswinst, minder grote kans op fouten mits alle gegevens correct opgevoerd zijn', '', 'In uitvoering', 'Laag', '', 0, ''),
  ('1d99d45b-de4b-450d-a848-44250389ba7c', '015', 'Industrieel reinigen: Slimmer verwerken van orders m.b.v. Codes', 'Per WE en per uitgevoerd type werkzaamheden een eigen Code, deze code dient terug te komen op de factuur van betreffende Firma. Onze inkopers hebben vervolgens dezelfde code-lijst en kunnen a.d.h.v. deze codes sneller zien op welke post de uitgevoerde werkzaamheden geboekt dienen te worden. Hierdoor zijn we aan de achterkant ook meer in control over onze financien (kans op verkeerde boekingen is nihil t.o.v. nu) en scheelt dit tevens veel heen en weer gebel/gemail', 'Tom', 'Tom', 'Veel tijdswinst, minder grote kans op fouten', 'Opdrachtnemers en de aanvragers vanuit WVS dienen aan de voorkant, bij de uitvraag, scherp te zijn op het juiste gebruik van de codes', 'In uitvoering', 'Hoog', '', 0, ''),
  ('a2c003c6-b440-4a9b-a6f1-d1e8c2885c6b', '016', 'Zelf klein preventief onderhoud uitvoeren aan Hach apparatuur', 'Aantal collega''s verder opleiden zodat simpele onderhoudswerkzaamheden zelf opgepakt kunnen worden. Hierdoor opbouw van kennis/affiniteit/plezier, mogelijk minder downtime bij een storing en uiteraard ook kostenbesparend.

hoge correlatie met SPO', 'Tom', 'Pieter', 'Financieel gewin, kennis opbouw en uiteindelijk tijdswinst', 'Kost aan de voorkant tijd om tot een bepaald niveau te komen', 'In uitvoering', 'Hoog', 'Is al deels opgezet, echter alleen voor Endress Hauser apparatuur', 37, ''),
  ('fe04aeac-44bd-405f-8cfc-ad48a3859df5', '017', 'Centrale plek waar alle vergunningen per locatie terug te vinden zijn', 'Momenteel veel versplintering qua opslaglocaties m.b.t. de vergunningen. Deze zouden prima onder de "Tegel-structuur" per RWZI kunnen worden ondergebracht', 'ZB-overleg', 'Johan', 'Tijdswinst, structuur', '', 'Geparkeerd', 'Normaal', '', 0, ''),
  ('61a83140-096e-46cf-ae99-9d6c9c8885ed', '018', 'Standaardisering van Trendlijnen Procesverloop per RWZI', 'Op niet alle zuiveringen zijn alle processen inzichtelijk door een trendlijn die in een oogopslag toont of de processen goed verlopen. Soms moeten deze dagelijks met de hand worden opgebouwd. (NEREDA Vr''veen) Opslaan voor volgend gebruik is soms niet mogelijk. Gebruik van vaste kleuren of en markeringen kan de operator helpen processen makkelijker te beoordelen', 'Rob', 'Johan, CRK', 'meteen duidelijk hoe een proces verloopt voor alle operators', 'mogelijke bevoegdheid voor opslaan trendlijnen binnen Scada.', 'Geparkeerd', 'Normaal', '', 0, ''),
  ('b5ada36d-b472-4b82-be1f-b5a6703eae48', '019', 'Wachtdienstrooster/dutyflow *', 'Elk jaar wordt er een rooster voor de wachtdienst gemaakt en dit kost veel tijd omdat er rekening gehouden dient te worden met personen die al eventuele vakanties in de planning hebben staan. Er dient ook rekening gehouden te worden met dat de feestdagen ook eerlijk worden afgewisseld zodat niet dezelfde persoon rond de jaarwisseling aan de beurt is. Nadat de planning klaar is dient deze vervolgens nog in dutyflow te worden ingevoerd.', 'Chris', 'Pieter', 'Tijdswinst en veel achteraf wijzigingen. Daarnaast dient deze planning handmatig in Dutyflow en je eigen agenda gezet te worden.', '', 'Geparkeerd', 'Normaal', '', 0, ''),
  ('c7b23d4f-f43b-47ad-be44-cbb4a4a9ec8d', '020', 'Externe slibbemonstering', 'Iedere week worden de externslibmonsters gemend en de ds en asrest bepaald dit is heel arbeidsintensief. Proefopstelling/test. Frequentie', 'Robert', 'Johan', 'tijdswinst, minder fouten', 'Andere werkwijze LZP, operators en transporteurs.', 'In uitvoering', 'Hoog', '', 0, ''),
  ('c858e33a-a486-4a5e-8237-a3b34db82970', '021', 'Checklisten digitaliseren', 'Momenteel wordt ieder jaar een checklist gemaakt voor de wekelijkse en maandelijkse werkzaamheden. Dit digitaliseren of een app van maken.', 'Robert', 'Robert/Harry', 'tijdswinst, minder fouten en meer inzicht voor operators en zuiveringsbeheerders.', '- vrij eenvoudig te maken zelf te maken.....', 'In uitvoering', 'Normaal', '', 0, ''),
  ('5df0fbda-4948-4c82-ad7c-4eb2a0f1a595', '022', 'Duidelijkheid creeren welke taken behoren bij een bepaalde functie (zuiveringsoperator, zuiveringsspecialist)', 'Soms is niet voor iedereen duidelijk welke taken en verantwoordelijkheden behoren bij een bepaalde functie. Door dit vast te leggen in een zo compleet mogelijke functieomschrijving kan dit dienen als leidraad voor het inwerken van nieuwe medewerkers maar ook als reminder voor reeds bestaande medewerkers.', 'j.gerrits', 'Johan', 'Betere inschatting krijgen van hoeveel tijd er besteed moet worden aan een functie.', '', 'In uitvoering', 'Normaal', '', 0, ''),
  ('6225efad-55de-4dee-b551-467253e2ccda', '023', 'Maak 1 iemand per WE verantwoordelijk voor Storingsnotitie RWZI en RG.', 'Duidelijkheid creeren voor iedereen zodat sneller de juiste informatie voorhanden is', 'j.gerrits', 'Pieter', 'Tijdsbesparing met zoeken informatie', '', 'Geparkeerd', 'Normaal', '', 0, ''),
  ('c44a43a1-7094-4ce8-94ea-785e4483eede', '025', 'Microscopie  (microscopen) optimalisere', '(vraag ligt bij Johan en Dick voor verdere afstemming met Pieter', 'Zwiggelaar', '', '', '', 'Geparkeerd', 'Normaal', '', 0, ''),
  ('40e5a20b-6f22-4c97-aaf2-18e9ea0db804', '026', 'Carousselbemonstering voor bijzondere verstorende aanvoeren', 'concept memo aan het maken', 'Zwiggelaar', '', '', '', 'Geparkeerd', 'Normaal', '', 0, ''),
  ('e205d5ff-6535-45e0-8e1a-dc17adf92964', '027', '1000 bloemen Warmte van naastliggend de bakkerij voor rwzi Vriezenveen', 'geen tijd voor, doorgeschoven naar later', 'Zwiggelaar', '', '', '', 'In uitvoering', 'Normaal', '', 0, ''),
  ('1d62cec5-8b69-408f-ac97-0558c39d4266', '028', 'Onderhoudsbeheerssysteem voor Beluchtingscapaciteit', '(periodiek onderzoek OC / O2 trajectmetingen) en Zand (metingen en planning schoonmaken door de tijd) (nog niets mee gedaan.. alleen een idee die ik vaker roep', 'Zwiggelaar', 'Nordin', '', '', 'In uitvoering', 'Normaal', '', 0, ''),
  ('6fb4870e-bf77-4b10-80b4-35e93d7c8325', '029', 'AI scanmodule inclusief verwerking', '- Registratie standen rioolgemalen
- (LZP/Chemlog
-Prestatieverklaringen aanleveren per foto waarna deze automatisch verder verwerkt worden --> All solution ed', 'beheer en ondersteuners', '', '', '', 'In uitvoering', 'Normaal', '', 0, ''),
  ('85f2c835-e151-4cd2-8df7-ef2db686d229', '030', 'Gecentraliseerd planningsprogramma', '- Een AI-model de jaarplanningen van de bij ons werkzame Firma''s laten inlezen en deze geautomatiseerd in betreffende agenda''s laten zetten (geldt ook voor T&O)
- Een AI-model de jaarplanningen van Aqualysis/WVS laten inlezen en deze geautomatiseerd in betreffende agenda''s laten zetten
- Wachtdienstrooster/dutyflow', 'beheer en ondersteuners', '', '', '', 'In uitvoering', 'Normaal', '', 0, ''),
  ('827660f0-34ad-4c6f-9e01-2ea3a90f4c6e', '031', 'centrale resetknoppen voor gemalen', 'Op dit moment moet je bij stroingen per gemaal per gebied ieder gemaal resetten bij de we Emmen hebben we dit nu gecentraliseerd', 'robert', 'Johan', 'Tijdsbesparing', '', 'In uitvoering', 'Normaal', '', 0, ''),
  ('9f4053de-d433-4727-8f16-3f738dda966d', '032', 'Toets data slibkoeksilo''s', 'Harry Strijbis <strijbis1990@gmail.com>
08:49 (0 minuten geleden)
aan mij

T.b.v. de toets van de facturaties van SNB worden de gegevens getoetst aan de hand van de registraties, dit is op zich redelijk eenvoudig. Daarnaast worden de registraties feitelijk getoetst aan de data van de Slibkoeksilo''s, dit wordt gedaan aan de hand van trenddata uit Scada naast Excel data te leggen wat vooral voor Hengelo redelijk complex is. Het moet naar mijn mening redelijk eenvoudig zijn om vanuit Scada een format te genereren wat langs een op te maken of te genereren format uit de registraties komt te leggen om te kijken of dit overeenkomt. Hiermee toetsen we de de feitelijke afgevoerde hoeveelheden uit de Slibkoeksilo''s aan de opgelegde facturen zodat we op een rechtmatige manier kunnen factureren.', 'Joost van Dijk', 'Johan/Harry', 'Tijdsbesparing', '', 'In uitvoering', 'Normaal', '', 0, ''),
  ('3a39a646-811a-4f94-aa21-7d45ca52c1ae', '033', 'Storingen registreren met oplossingen.', 'Alle storingen registreren, tevens de oplossingen etc. erbij en dit in een database plaatsen. zodat een AI agent op een gegeven moment mogelijke oplossingen kan aandragen bij storingen. ook systeem/locatiekennis dat bijvoorbeeld bij een persleidingbreuk als je de locatie/coordinaten invult het systeem kan aangeven welke leidingen diameters en materialen er in de grond zitten.', 'rutger', '', 'kennisdeling, zelfstandig stroingsdient lopen en sneller storingen oplossen. tevens zorgt dit voor beter inzicht.', '', 'In uitvoering', 'Normaal', '', 0, ''),
  ('32e22f47-5291-4cb7-8000-511876df5f8d', '034', 'bedrijfswater effluent op RWZi vervangen door bronpomp', 'indien mogelijk bedrijfswater op basis van effluent vervangen door bronpomp.', 'rob', '', 'schoner en hygiënischer bedrijfswater. geen filter meer nodig die vervuilen en moeten woerden gereinigd', '', 'In uitvoering', 'Normaal', '', 0, ''),
  ('3d8166b6-c38e-4418-ae5e-2ee5f35f9657', '035', 'Procedure maken voor FAT/SAT', 'werkzaamheden kunnen alle relevante zaken worden meegenomen en gecontroleerd. denk aan in de PA-waarschuwing toevoegen bij metingen.

- Besturingsbladen bijwerken
-testen van de metingen/regelingen
-bijwerken E-tekeningen
-Controle P&ID
-SC1000 bereikbaar maken op afstand', '?', '', 'Geeft overzicht en borging van kwaliteit', '', 'In uitvoering', 'Normaal', '', 0, '')
on conflict (id) do nothing;

select setval(
  'public.idee_actienummer_seq',
  greatest((select coalesce(max(actienummer::integer), 1) from public.ideeen), 1)
);
