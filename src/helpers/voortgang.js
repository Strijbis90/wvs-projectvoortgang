export function begrensVoortgang(waarde) {
  const nummer = Number(waarde);

  if (!Number.isFinite(nummer)) {
    return 0;
  }

  return Math.min(100, Math.max(0, Math.round(nummer)));
}
