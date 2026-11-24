export const IDEE_STATUSSEN = ["Nieuw", "In uitvoering", "Geparkeerd", "Afgerond"];
export const PRIORITEITEN = ["Laag", "Normaal", "Hoog"];
export const ACTIE_STATUSSEN = ["Open", "Bezig", "Afgerond"];

export const leegIdee = {
  onderwerp: "",
  toelichting: "",
  eigenaar: "",
  actiehouder: "",
  winst: "",
  obstakels: "",
  status: "Nieuw",
  prioriteit: "Normaal",
  planning: "",
};

export const legeActie = {
  naam: "",
  toelichting: "",
  actiehouder: "",
  deadline: "",
  status: "Open",
  volgendeStap: "",
  opmerkingen: "",
};
