import {
  BUEROFRAGE,
  EINSTIEGSFRAGE,
  EINSTIEG_OPTIONEN,
  FRAGEN_JE_BEREICH,
  MITARBEITERFRAGE,
  VERTRIEBSFRAGEN,
} from "@/lib/analyse/fragen";
import { STANDARD_BEREICHE } from "@/lib/analyse/daten";

export function parseAuswahl(rohwert) {
  if (rohwert == null || rohwert === "") {
    return [];
  }
  try {
    const liste = JSON.parse(rohwert);
    if (Array.isArray(liste)) {
      return liste.map(String);
    }
  } catch {}
  return [String(rohwert)];
}

export function antwortenVon(daten) {
  return daten.v3Answers ?? {};
}

export function werteAntwortAus(frage, antworten) {
  if (!frage) {
    return {
      signal: null,
      weiss: false,
      answered: false,
      value: null,
    };
  }
  const wert = antworten[frage.id];
  if (wert === undefined || wert === "") {
    return {
      signal: null,
      weiss: false,
      answered: false,
      value: null,
    };
  }
  if (frage.type === "MULTI_SELECT") {
    const auswahl = parseAuswahl(wert);
    if (auswahl.length === 0) {
      return {
        signal: null,
        weiss: false,
        answered: false,
        value: null,
      };
    }
    const nichtGewusst = auswahl.includes("weiss_nicht");
    let signal = null;
    for (const eintrag of auswahl) {
      const gewaehlt = frage.options?.find((item) => item.value === eintrag);
      if (gewaehlt?.signal !== undefined) {
        signal = Math.max(signal ?? 0, gewaehlt.signal);
      }
    }
    return {
      signal: nichtGewusst && signal === null ? null : signal,
      weiss: nichtGewusst,
      answered: true,
      value: wert,
    };
  }
  const option = frage.options?.find((item) => item.value === wert);
  const weissNicht = wert === "weiss_nicht" || !!option?.weissNicht;
  return {
    signal: weissNicht ? null : (option?.signal ?? null),
    weiss: weissNicht,
    answered: true,
    value: wert,
  };
}

export function gewaehlteBereiche(daten) {
  const auswahl = parseAuswahl(antwortenVon(daten)[EINSTIEGSFRAGE.id]);
  const bereiche = [];
  for (const wert of auswahl) {
    const option = EINSTIEG_OPTIONEN.find((item) => item.value === wert);
    if (option?.area && !bereiche.includes(option.area)) {
      bereiche.push(option.area);
    }
    if (bereiche.length >= 3) {
      break;
    }
  }
  return bereiche.length === 0 ? [...STANDARD_BEREICHE] : bereiche;
}

export function pruefeBereich(bereich, antworten) {
  const fragen = FRAGEN_JE_BEREICH[bereich];
  let screenSig = 0;
  let screenWeiss = false;
  let screenAnswered = false;
  for (const frage of fragen.screen) {
    const ergebnis = werteAntwortAus(frage, antworten);
    if (ergebnis.answered) {
      screenAnswered = true;
      if (ergebnis.weiss) {
        screenWeiss = true;
      }
      if (ergebnis.signal !== null) {
        screenSig = Math.max(screenSig, ergebnis.signal);
      }
    }
  }
  const realitaet = werteAntwortAus(fragen.reality, antworten);
  const realitySig = realitaet.signal;
  const openDeep =
    screenWeiss ||
    realitaet.weiss ||
    screenSig >= 0.5 ||
    (realitySig !== null && realitySig >= 0.5);
  return {
    screenSig,
    screenWeiss,
    screenAnswered,
    realitySig,
    realityWeiss: realitaet.weiss,
    realityAnswered: realitaet.answered,
    openDeep,
  };
}

export function istBeantwortet(frage, antworten) {
  if (frage.optional) {
    return frage.id in antworten;
  }
  const wert = antworten[frage.id];
  if (wert === undefined) {
    return false;
  }
  const text = String(wert).trim();
  return text !== "" && text !== "[]";
}

export function fragenListe(daten) {
  const antworten = antwortenVon(daten);
  const liste = [EINSTIEGSFRAGE, MITARBEITERFRAGE, BUEROFRAGE];
  if (!istBeantwortet(EINSTIEGSFRAGE, antworten)) {
    return liste;
  }
  for (const bereich of gewaehlteBereiche(daten)) {
    const fragen = FRAGEN_JE_BEREICH[bereich];
    liste.push(...fragen.screen, fragen.reality);
    if (pruefeBereich(bereich, antworten).openDeep) {
      liste.push(...fragen.deep);
      if (fragen.consequence) {
        liste.push(fragen.consequence);
      }
      liste.push(fragen.painConfirm, fragen.priority);
    }
  }
  liste.push(...VERTRIEBSFRAGEN);
  return liste;
}

export function naechsteFrage(daten) {
  const antworten = antwortenVon(daten);
  for (const frage of fragenListe(daten)) {
    if (
      (!frage.showIf || frage.showIf(antworten)) &&
      !istBeantwortet(frage, antworten)
    ) {
      return frage;
    }
  }
  return null;
}

export function berechneFortschritt(daten) {
  const antworten = antwortenVon(daten);
  const sichtbar = fragenListe(daten).filter(
    (item) => !item.showIf || item.showIf(antworten),
  );
  const total = sichtbar.length;
  const done = sichtbar.filter((item) =>
    istBeantwortet(item, antworten),
  ).length;
  return {
    done,
    total,
    ratio: total ? done / total : 0,
  };
}

function fragenDesBereichs(bereich) {
  const fragen = FRAGEN_JE_BEREICH[bereich];
  return [
    ...fragen.screen,
    fragen.reality,
    ...fragen.deep,
    ...(fragen.consequence ? [fragen.consequence] : []),
    fragen.painConfirm,
    fragen.priority,
  ];
}

export function findeFrage(id) {
  if (id === EINSTIEGSFRAGE.id) {
    return EINSTIEGSFRAGE;
  }
  if (id === MITARBEITERFRAGE.id) {
    return MITARBEITERFRAGE;
  }
  if (id === BUEROFRAGE.id) {
    return BUEROFRAGE;
  }
  const vertriebsfrage = VERTRIEBSFRAGEN.find((item) => item.id === id);
  if (vertriebsfrage) {
    return vertriebsfrage;
  }
  for (const bereich of Object.keys(FRAGEN_JE_BEREICH)) {
    const frage = fragenDesBereichs(bereich).find((item) => item.id === id);
    if (frage) {
      return frage;
    }
  }
  return null;
}
