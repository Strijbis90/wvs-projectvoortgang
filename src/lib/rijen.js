// Supabase gebruikt snake_case. De app blijft camelCase gebruiken.

export function ideeVanDatabase(rij) {
  return {
    id: rij.id,
    actienummer: rij.actienummer,
    onderwerp: rij.onderwerp,
    toelichting: rij.toelichting,
    eigenaar: rij.eigenaar,
    actiehouder: rij.actiehouder,
    winst: rij.winst,
    obstakels: rij.obstakels,
    status: rij.status,
    prioriteit: rij.prioriteit,
    planning: rij.planning,
  };
}

export function ideeNaarDatabase(idee) {
  const rij = {
    onderwerp: idee.onderwerp,
    toelichting: idee.toelichting ?? "",
    eigenaar: idee.eigenaar,
    actiehouder: idee.actiehouder ?? "",
    winst: idee.winst ?? "",
    obstakels: idee.obstakels ?? "",
    status: idee.status,
    prioriteit: idee.prioriteit,
    planning: idee.planning ?? "",
  };

  if (idee.id) {
    rij.id = idee.id;
  }

  if (idee.actienummer) {
    rij.actienummer = idee.actienummer;
  }

  return rij;
}

export function actieVanDatabase(rij) {
  return {
    id: rij.id,
    ideeId: rij.idee_id,
    naam: rij.naam,
    toelichting: rij.toelichting,
    actiehouder: rij.actiehouder,
    deadline: rij.deadline ?? "",
    status: rij.status,
    volgendeStap: rij.volgende_stap,
    opmerkingen: rij.opmerkingen,
  };
}

export function actieNaarDatabase(actie) {
  const rij = {
    idee_id: actie.ideeId,
    naam: actie.naam,
    toelichting: actie.toelichting ?? "",
    actiehouder: actie.actiehouder,
    deadline: actie.deadline ? actie.deadline : null,
    status: actie.status,
    volgende_stap: actie.volgendeStap ?? "",
    opmerkingen: actie.opmerkingen ?? "",
  };

  if (actie.id) {
    rij.id = actie.id;
  }

  return rij;
}
