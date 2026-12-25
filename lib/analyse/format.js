export function parseZahl(eingabe) {
  if (eingabe == null) {
    return null;
  }
  const bereinigt = String(eingabe)
    .replace(/\./g, "")
    .replace(",", ".")
    .replace(/[^0-9.]/g, "")
    .trim();
  if (bereinigt === "") {
    return null;
  }
  const zahl = Number(bereinigt);
  return Number.isFinite(zahl) ? zahl : null;
}

export function formatEuro(betrag) {
  return betrag === null
    ? "unspecified"
    : new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0,
      }).format(Math.round(betrag));
}

export function formatZahl(zahl, nachkommastellen = 0) {
  return zahl === null
    ? "unspecified"
    : new Intl.NumberFormat("de-DE", {
        maximumFractionDigits: nachkommastellen,
      }).format(zahl);
}

export function formatStunden(stunden) {
  return stunden === null
    ? "unspecified"
    : new Intl.NumberFormat("de-DE", {
        maximumFractionDigits: 1,
      }).format(Math.round(10 * stunden) / 10) + " Std.";
}

export function begrenze(wert, min, max) {
  return Math.min(Math.max(wert, min), max);
}

export function alsProzent(anteil) {
  return `${Math.round(100 * anteil)}%`;
}

export function ersteZahl(...werte) {
  for (const wert of werte) {
    const zahl = parseZahl(wert ?? undefined);
    if (zahl !== null) {
      return zahl;
    }
  }
  return null;
}
