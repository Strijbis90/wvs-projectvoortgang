// Datum uit een date-veld tonen als dd-mm-jjjj
export function formatDatum(waarde) {
  if (!waarde) {
    return "Geen deadline";
  }

  const delen = waarde.split("-");
  if (delen.length !== 3) {
    return waarde;
  }

  return `${delen[2]}-${delen[1]}-${delen[0]}`;
}
