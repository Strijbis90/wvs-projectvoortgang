import { begrensVoortgang } from "../helpers/voortgang";

// Supabase gebruikt snake_case. De app blijft camelCase gebruiken.

export function ideeVanDatabase(rij) {
  const idee = {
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

  if (Object.prototype.hasOwnProperty.call(rij, "voortgang")) {
    idee.voortgang = begrensVoortgang(rij.voortgang);
  }

  if (Object.prototype.hasOwnProperty.call(rij, "voortgang_toelichting")) {
    idee.voortgangToelichting = rij.voortgang_toelichting ?? "";
  }

  if (Object.prototype.hasOwnProperty.call(rij, "informatiehouder")) {
    idee.informatiehouder = rij.informatiehouder ?? "";
  }

  return idee;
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

  if (idee.voortgang !== undefined) {
    rij.voortgang = begrensVoortgang(idee.voortgang);
  }

  if (idee.voortgangToelichting !== undefined) {
    rij.voortgang_toelichting = idee.voortgangToelichting ?? "";
  }

  if (idee.informatiehouder !== undefined) {
    rij.informatiehouder = idee.informatiehouder ?? "";
  }

  if (idee.id) {
    rij.id = idee.id;
  }

  if (idee.actienummer) {
    rij.actienummer = idee.actienummer;
  }

  return rij;
}

export function actieVanDatabase(rij) {
  const actie = {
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

  if (Object.prototype.hasOwnProperty.call(rij, "informatiehouder")) {
    actie.informatiehouder = rij.informatiehouder ?? "";
  }

  return actie;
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

  if (actie.informatiehouder !== undefined) {
    rij.informatiehouder = actie.informatiehouder ?? "";
  }

  if (actie.id) {
    rij.id = actie.id;
  }

  return rij;
}
