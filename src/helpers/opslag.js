const SLEUTEL = "organisatieontwikkeling-zuiveren";

// Voorbeeldgegevens, alleen als er nog niets is opgeslagen
function beginGegevens() {
  return {
    ideeen: [
      {
        id: "idee-1",
        actienummer: "001",
        onderwerp: "Storingsrondes op de zuivering samenvoegen",
        toelichting:
          "De ochtend- en middagronde overlappen. Eén ronde met een vaste checklist scheelt tijd en voorkomt dat punten blijven liggen.",
        eigenaar: "Teamleider Zuiveren",
        actiehouder: "Procesoperator",
        winst: "Minder dubbel werk en een completer beeld van de installatie.",
        obstakels:
          "De roosters moeten mee veranderen. Niet iedereen is op hetzelfde moment op locatie.",
        status: "In uitvoering",
        prioriteit: "Hoog",
        planning: "Pilot in het eerste kwartaal",
      },
      {
        id: "idee-2",
        actienummer: "002",
        onderwerp: "Kennis van de nachtdienst vastleggen",
        toelichting:
          "Ervaren collega's van de nachtdienst gaan de komende jaren uit dienst. Hun werkwijze staat nu vooral in hun hoofd.",
        eigenaar: "Coördinator Opleiden",
        actiehouder: "Ploegleider nachtdienst",
        winst: "Nieuwe collega's kunnen sneller zelfstandig een nachtdienst draaien.",
        obstakels: "Tijd vrijmaken naast de normale bezetting.",
        status: "Nieuw",
        prioriteit: "Normaal",
        planning: "Start na de jaarwisseling",
      },
    ],
    acties: [
      {
        id: "actie-1",
        ideeId: "idee-1",
        naam: "Checklists van de rondes vergelijken",
        toelichting:
          "Zet de punten uit beide rondes in één lijst en haal dubbele controles eruit.",
        actiehouder: "Procesoperator",
        deadline: "2026-12-15",
        status: "Bezig",
        volgendeStap: "Beide checklists naast elkaar leggen",
        opmerkingen: "De ochtendronde is langer. Eerst de overlappende punten markeren.",
      },
      {
        id: "actie-2",
        ideeId: "idee-1",
        naam: "Voorstel voor het rooster maken",
        toelichting: "Bekijk of één gezamenlijke ronde in het huidige rooster past.",
        actiehouder: "Planner",
        deadline: "2027-01-20",
        status: "Open",
        volgendeStap: "Huidige diensten op een rij zetten",
        opmerkingen: "",
      },
      {
        id: "actie-3",
        ideeId: "idee-2",
        naam: "Eerste gesprekken met de nachtdienst plannen",
        toelichting:
          "Kies drie collega's en spreek een kort gesprek af over terugkerende situaties.",
        actiehouder: "Coördinator Opleiden",
        deadline: "2027-01-10",
        status: "Open",
        volgendeStap: "Drie collega's vragen",
        opmerkingen: "",
      },
    ],
  };
}

export function laadGegevens() {
  const ruw = localStorage.getItem(SLEUTEL);

  if (!ruw) {
    return beginGegevens();
  }

  try {
    const data = JSON.parse(ruw);
    if (!data.ideeen || !data.acties) {
      return beginGegevens();
    }
    // Oude nummers ZO-001 worden 001
    data.ideeen = data.ideeen.map((idee) => ({
      ...idee,
      actienummer: String(idee.actienummer).replace("ZO-", ""),
    }));
    return data;
  } catch {
    return beginGegevens();
  }
}

export function bewaarGegevens(gegevens) {
  localStorage.setItem(SLEUTEL, JSON.stringify(gegevens));
}

export function nieuwId() {
  return `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

export function volgendActienummer(ideeen) {
  let hoogste = 0;

  ideeen.forEach((idee) => {
    const nummer = Number(String(idee.actienummer).replace("ZO-", ""));
    if (nummer > hoogste) {
      hoogste = nummer;
    }
  });

  return String(hoogste + 1).padStart(3, "0");
}
