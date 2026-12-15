import { formatDatum } from "../../helpers/datum";

function veld(waarde) {
  const tekst = waarde == null ? "" : String(waarde).trim();
  return tekst === "" ? "Niet ingevuld" : tekst;
}

function sorteerActies(acties) {
  return [...acties].sort((a, b) => {
    if (a.deadline === b.deadline) {
      return a.naam.localeCompare(b.naam, "nl");
    }
    if (a.deadline === "") {
      return 1;
    }
    if (b.deadline === "") {
      return -1;
    }
    return a.deadline.localeCompare(b.deadline);
  });
}

function actieBlok(actie) {
  return [
    `- Naam: ${veld(actie.naam)}`,
    `  Toelichting: ${veld(actie.toelichting)}`,
    `  Actiehouder: ${veld(actie.actiehouder)}`,
    `  Deadline: ${formatDatum(actie.deadline)}`,
    `  Status: ${veld(actie.status)}`,
    `  Volgende stap: ${veld(actie.volgendeStap)}`,
    `  Opmerkingen: ${veld(actie.opmerkingen)}`,
  ].join("\n");
}

function actiesBlok(acties) {
  if (acties.length === 0) {
    return "Acties:\nGeen acties";
  }

  return `Acties:\n${sorteerActies(acties).map(actieBlok).join("\n")}`;
}

function ideeBlok(idee, acties) {
  return [
    `Idee ${veld(idee.actienummer)}`,
    `Onderwerp: ${veld(idee.onderwerp)}`,
    `Toelichting: ${veld(idee.toelichting)}`,
    `Eigenaar: ${veld(idee.eigenaar)}`,
    `Actiehouder: ${veld(idee.actiehouder)}`,
    `Winst: ${veld(idee.winst)}`,
    `Obstakels: ${veld(idee.obstakels)}`,
    `Status: ${veld(idee.status)}`,
    `Prioriteit: ${veld(idee.prioriteit)}`,
    `Planning: ${veld(idee.planning)}`,
    `Voortgang: ${idee.voortgang ?? 0}%`,
    `Voortgangstoelichting: ${veld(idee.voortgangToelichting)}`,
    "",
    actiesBlok(acties),
  ].join("\n");
}

export function ruweTekst(ideeen, acties) {
  const gesorteerd = [...ideeen].sort((a, b) =>
    String(a.actienummer).localeCompare(String(b.actienummer), "nl"),
  );
  const ideeIds = new Set(gesorteerd.map((idee) => idee.id));
  const perIdee = new Map();
  const zonderIdee = [];

  acties.forEach((actie) => {
    if (!ideeIds.has(actie.ideeId)) {
      zonderIdee.push(actie);
      return;
    }

    const lijst = perIdee.get(actie.ideeId) ?? [];
    lijst.push(actie);
    perIdee.set(actie.ideeId, lijst);
  });

  const blokken = gesorteerd.map((idee) => ideeBlok(idee, perIdee.get(idee.id) ?? []));

  if (zonderIdee.length > 0) {
    blokken.push(
      ["Acties zonder idee", sorteerActies(zonderIdee).map(actieBlok).join("\n")].join("\n"),
    );
  }

  return blokken.join("\n\n");
}
