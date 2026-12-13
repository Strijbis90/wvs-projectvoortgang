import { ACTIE_STATUSSEN, IDEE_STATUSSEN, PRIORITEITEN } from "../helpers/keuzes";
import { actieNaarDatabase, ideeNaarDatabase } from "./rijen";

const SLEUTEL = "organisatieontwikkeling-zuiveren";
const VLAG = "organisatieontwikkeling-zuiveren-gemigreerd";

export const VERWACHT_IDEEEN = 34;
export const VERWACHT_ACTIES = 18;

let migratieLoopt = false;

function legeTelling() {
  return { ingevoegd: 0, overgeslagen: 0, mislukt: 0 };
}

function maakResultaat({
  gelukt = false,
  alGedaan = false,
  problemen = [],
  ideeen = legeTelling(),
  acties = legeTelling(),
  melding = "",
  hoogsteActienummer = null,
}) {
  return {
    gelukt,
    alGedaan,
    problemen,
    ideeen,
    acties,
    melding,
    hoogsteActienummer,
  };
}

function tekst(waarde) {
  if (waarde === null || waarde === undefined) {
    return "";
  }

  return String(waarde).trim();
}

function ideeLabel(idee, index) {
  const nummer = tekst(idee.actienummer) || String(index + 1);
  const onderwerp = tekst(idee.onderwerp) || "zonder onderwerp";
  return `Idee ${nummer} (${onderwerp})`;
}

function actieLabel(actie, index) {
  const naam = tekst(actie.naam) || `regel ${index + 1}`;
  return `Actie ${naam}`;
}

function geldigeDatum(waarde) {
  if (!waarde) {
    return true;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(waarde)) {
    return false;
  }

  const [jaar, maand, dag] = waarde.split("-").map(Number);
  const datum = new Date(jaar, maand - 1, dag);
  return datum.getFullYear() === jaar && datum.getMonth() === maand - 1 && datum.getDate() === dag;
}

function leesBackup() {
  const ruw = localStorage.getItem(SLEUTEL);

  if (!ruw) {
    return { problemen: ["De lokale backup ontbreekt in deze browser."] };
  }

  try {
    const data = JSON.parse(ruw);

    if (!Array.isArray(data?.ideeen) || !Array.isArray(data?.acties)) {
      return { problemen: ["De lokale backup bevat geen lijsten met ideeën en acties."] };
    }

    return { ruw, data };
  } catch {
    return { problemen: ["De lokale backup is geen geldige JSON."] };
  }
}

function controleer(data) {
  const problemen = [];

  if (data.ideeen.length !== VERWACHT_IDEEEN) {
    problemen.push(`Aantal ideeën is ${data.ideeen.length}, verwacht ${VERWACHT_IDEEEN}.`);
  }

  if (data.acties.length !== VERWACHT_ACTIES) {
    problemen.push(`Aantal acties is ${data.acties.length}, verwacht ${VERWACHT_ACTIES}.`);
  }

  const ideeIds = new Set();
  const actienummers = new Set();

  data.ideeen.forEach((idee, index) => {
    const label = ideeLabel(idee, index);
    const id = tekst(idee.id);
    const nummer = tekst(idee.actienummer);

    if (!id) {
      problemen.push(`${label}: id ontbreekt.`);
    } else if (ideeIds.has(id)) {
      problemen.push(`${label}: id komt vaker voor.`);
    } else {
      ideeIds.add(id);
    }

    if (!nummer) {
      problemen.push(`${label}: actienummer ontbreekt.`);
    } else if (actienummers.has(nummer)) {
      problemen.push(`${label}: actienummer ${nummer} komt vaker voor.`);
    } else {
      actienummers.add(nummer);
    }

    if (!tekst(idee.onderwerp)) {
      problemen.push(`${label}: onderwerp ontbreekt.`);
    }

    if (!tekst(idee.eigenaar)) {
      problemen.push(`${label}: eigenaar ontbreekt.`);
    }

    if (!IDEE_STATUSSEN.includes(idee.status)) {
      problemen.push(`${label}: status "${idee.status ?? ""}" is ongeldig.`);
    }

    if (!PRIORITEITEN.includes(idee.prioriteit)) {
      problemen.push(`${label}: prioriteit "${idee.prioriteit ?? ""}" is ongeldig.`);
    }
  });

  const actieIds = new Set();

  data.acties.forEach((actie, index) => {
    const label = actieLabel(actie, index);
    const id = tekst(actie.id);
    const ideeId = tekst(actie.ideeId);

    if (!id) {
      problemen.push(`${label}: id ontbreekt.`);
    } else if (actieIds.has(id)) {
      problemen.push(`${label}: id komt vaker voor.`);
    } else {
      actieIds.add(id);
    }

    if (!ideeId || !ideeIds.has(ideeId)) {
      problemen.push(`${label}: geen gekoppeld idee.`);
    }

    if (!tekst(actie.naam)) {
      problemen.push(`${label}: naam ontbreekt.`);
    }

    if (!tekst(actie.actiehouder)) {
      problemen.push(`${label}: actiehouder ontbreekt.`);
    }

    if (!ACTIE_STATUSSEN.includes(actie.status)) {
      problemen.push(`${label}: status "${actie.status ?? ""}" is ongeldig.`);
    }

    const deadline = tekst(actie.deadline);

    if (!geldigeDatum(deadline)) {
      problemen.push(`${label}: deadline "${actie.deadline}" is geen geldige datum.`);
    }
  });

  return problemen;
}

function hoogsteNummer(ideeen) {
  let hoogste = 0;

  ideeen.forEach((idee) => {
    const nummer = Number(tekst(idee.actienummer).replace(/\D/g, ""));

    if (nummer > hoogste) {
      hoogste = nummer;
    }
  });

  return hoogste;
}

function ideeVoorDatabase(idee) {
  const rij = ideeNaarDatabase({
    onderwerp: tekst(idee.onderwerp),
    toelichting: idee.toelichting ?? "",
    eigenaar: tekst(idee.eigenaar),
    actiehouder: idee.actiehouder ?? "",
    winst: idee.winst ?? "",
    obstakels: idee.obstakels ?? "",
    status: idee.status,
    prioriteit: idee.prioriteit,
    planning: idee.planning ?? "",
    actienummer: tekst(idee.actienummer),
  });

  delete rij.id;
  return rij;
}

function actieVoorDatabase(actie, nieuweIdeeId) {
  const rij = actieNaarDatabase({
    ideeId: nieuweIdeeId,
    naam: tekst(actie.naam),
    toelichting: actie.toelichting ?? "",
    actiehouder: tekst(actie.actiehouder),
    deadline: tekst(actie.deadline),
    status: actie.status,
    volgendeStap: actie.volgendeStap ?? "",
    opmerkingen: actie.opmerkingen ?? "",
  });

  delete rij.id;
  return rij;
}

function backupOngewijzigd(ruw) {
  return localStorage.getItem(SLEUTEL) === ruw;
}

async function uitvoeren(supabase) {
  if (localStorage.getItem(VLAG)) {
    return maakResultaat({
      alGedaan: true,
      melding: "Deze browser is al gemigreerd. Er is niets opnieuw ingevoegd of gewijzigd.",
    });
  }

  const backup = leesBackup();

  if (backup.problemen) {
    return maakResultaat({
      problemen: backup.problemen,
      melding: "Niets ingevoegd. De lokale backup is ongewijzigd.",
    });
  }

  const problemen = controleer(backup.data);

  if (problemen.length > 0) {
    return maakResultaat({
      problemen,
      melding: "Niets ingevoegd. Los eerst deze punten op. De lokale backup is ongewijzigd.",
    });
  }

  const tellingIdeeen = legeTelling();
  const tellingActies = legeTelling();
  const hoogste = hoogsteNummer(backup.data.ideeen);
  const { data: bestaand, error: leesFout } = await supabase.from("ideeen").select("id, actienummer");

  if (leesFout) {
    return maakResultaat({
      problemen: [leesFout.message],
      melding: "Niets ingevoegd. De ideeën in Supabase konden niet worden gelezen.",
      hoogsteActienummer: hoogste,
    });
  }

  const opNummer = new Map((bestaand ?? []).map((rij) => [tekst(rij.actienummer), rij.id]));
  const oudNaarNieuw = new Map();

  for (const idee of backup.data.ideeen) {
    if (!backupOngewijzigd(backup.ruw)) {
      return maakResultaat({
        ideeen: tellingIdeeen,
        acties: tellingActies,
        hoogsteActienummer: hoogste,
        melding: "Gestopt. De lokale backup veranderde tijdens de migratie en is verder met rust gelaten.",
      });
    }

    const nummer = tekst(idee.actienummer);
    const bestaandId = opNummer.get(nummer);

    if (bestaandId) {
      oudNaarNieuw.set(tekst(idee.id), bestaandId);
      tellingIdeeen.overgeslagen += 1;
      continue;
    }

    const rij = ideeVoorDatabase(idee);

    if (rij.id) {
      tellingIdeeen.mislukt += 1;
      return maakResultaat({
        ideeen: tellingIdeeen,
        acties: tellingActies,
        hoogsteActienummer: hoogste,
        melding: `Gestopt bij idee ${nummer}. Het oude id zou worden meegestuurd. De rest is niet verzonden.`,
      });
    }

    const { data, error } = await supabase.from("ideeen").insert(rij).select("id").single();

    if (error || !data?.id) {
      tellingIdeeen.mislukt += 1;
      return maakResultaat({
        ideeen: tellingIdeeen,
        acties: tellingActies,
        hoogsteActienummer: hoogste,
        problemen: [error?.message || `Idee ${nummer} kreeg geen nieuwe UUID.`],
        melding: `Gestopt bij idee ${nummer}. Wat al was ingevoegd blijft staan en wordt de volgende keer overgeslagen. De lokale backup is ongewijzigd.`,
      });
    }

    oudNaarNieuw.set(tekst(idee.id), data.id);
    opNummer.set(nummer, data.id);
    tellingIdeeen.ingevoegd += 1;
  }

  const { data: bestaandeActies, error: actieLeesFout } = await supabase
    .from("acties")
    .select("idee_id, naam");

  if (actieLeesFout) {
    return maakResultaat({
      ideeen: tellingIdeeen,
      acties: tellingActies,
      hoogsteActienummer: hoogste,
      problemen: [actieLeesFout.message],
      melding: "De ideeën zijn verwerkt, maar de acties zijn niet gelezen. Er is geen vlag gezet.",
    });
  }

  const aantalPerNaam = new Map();

  (bestaandeActies ?? []).forEach((rij) => {
    const sleutel = `${rij.idee_id}\n${tekst(rij.naam)}`;
    aantalPerNaam.set(sleutel, (aantalPerNaam.get(sleutel) ?? 0) + 1);
  });

  for (const actie of backup.data.acties) {
    if (!backupOngewijzigd(backup.ruw)) {
      return maakResultaat({
        ideeen: tellingIdeeen,
        acties: tellingActies,
        hoogsteActienummer: hoogste,
        melding: "Gestopt. De lokale backup veranderde tijdens de migratie en is verder met rust gelaten.",
      });
    }

    const nieuweIdeeId = oudNaarNieuw.get(tekst(actie.ideeId));
    const naam = tekst(actie.naam);

    if (!nieuweIdeeId) {
      tellingActies.mislukt += 1;
      return maakResultaat({
        ideeen: tellingIdeeen,
        acties: tellingActies,
        hoogsteActienummer: hoogste,
        melding: `Gestopt bij actie ${naam}. Het bijbehorende idee heeft geen nieuwe UUID. De rest is niet verzonden.`,
      });
    }

    const naamSleutel = `${nieuweIdeeId}\n${naam}`;
    const alAanwezig = aantalPerNaam.get(naamSleutel) ?? 0;

    if (alAanwezig > 0) {
      aantalPerNaam.set(naamSleutel, alAanwezig - 1);
      tellingActies.overgeslagen += 1;
      continue;
    }

    const rij = actieVoorDatabase(actie, nieuweIdeeId);

    if (rij.id) {
      tellingActies.mislukt += 1;
      return maakResultaat({
        ideeen: tellingIdeeen,
        acties: tellingActies,
        hoogsteActienummer: hoogste,
        melding: `Gestopt bij actie ${naam}. Het oude id zou worden meegestuurd. De rest is niet verzonden.`,
      });
    }

    const { error } = await supabase.from("acties").insert(rij).select("id").single();

    if (error) {
      tellingActies.mislukt += 1;
      return maakResultaat({
        ideeen: tellingIdeeen,
        acties: tellingActies,
        hoogsteActienummer: hoogste,
        problemen: [error.message],
        melding: `Gestopt bij actie ${naam}. Wat al was ingevoegd blijft staan. De lokale backup is ongewijzigd.`,
      });
    }

    tellingActies.ingevoegd += 1;
  }

  const ideeenKlaar = tellingIdeeen.ingevoegd + tellingIdeeen.overgeslagen === VERWACHT_IDEEEN;
  const actiesKlaar = tellingActies.ingevoegd + tellingActies.overgeslagen === VERWACHT_ACTIES;
  const allesGelukt =
    ideeenKlaar &&
    actiesKlaar &&
    tellingIdeeen.mislukt === 0 &&
    tellingActies.mislukt === 0 &&
    backupOngewijzigd(backup.ruw);

  if (!allesGelukt) {
    return maakResultaat({
      ideeen: tellingIdeeen,
      acties: tellingActies,
      hoogsteActienummer: hoogste,
      melding: "Niet alle controles zijn gelukt. De migratievlag is niet gezet. De lokale backup is ongewijzigd.",
    });
  }

  localStorage.setItem(
    VLAG,
    JSON.stringify({
      op: new Date().toISOString(),
      ideeen: VERWACHT_IDEEEN,
      acties: VERWACHT_ACTIES,
    }),
  );

  return maakResultaat({
    gelukt: true,
    ideeen: tellingIdeeen,
    acties: tellingActies,
    hoogsteActienummer: hoogste,
    melding: `Klaar. De lokale backup is ongewijzigd. Zet in de SQL-editor daarna: select setval('public.idee_actienummer_seq', ${hoogste});`,
  });
}

export async function migreerLokaleGegevens(supabase) {
  if (migratieLoopt) {
    return maakResultaat({
      melding: "De migratie loopt al. Er is niets extra ingevoegd.",
    });
  }

  migratieLoopt = true;

  try {
    return await uitvoeren(supabase);
  } finally {
    migratieLoopt = false;
  }
}
