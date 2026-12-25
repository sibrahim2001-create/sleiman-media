import {
  BEREICHE,
  BESTAETIGTE_STATUS,
  DATENQUELLEN,
  DURCHLAUFZEITEN,
  EINFLUSS,
  NACHFASS_ANTEILE,
  UMSETZBARKEIT,
} from "@/lib/analyse/daten";
import {
  alsProzent,
  begrenze,
  ersteZahl,
  formatZahl,
  parseZahl,
} from "@/lib/analyse/format";
import {
  antwortenVon,
  gewaehlteBereiche,
  naechsteFrage,
  pruefeBereich,
  werteAntwortAus,
} from "@/lib/analyse/ablauf";
import { FRAGEN_JE_BEREICH } from "@/lib/analyse/fragen";

function beleg(quelle, wert) {
  const sourceType = wert === null ? "UNKNOWN" : quelle;
  return {
    sourceType,
    confidence: DATENQUELLEN[sourceType].confidence,
    value: wert,
    herkunftText: DATENQUELLEN[sourceType].label,
  };
}

function mengeProMonat(bereich, antworten) {
  return bereich === "vertrieb"
    ? parseZahl(antworten.vert_d_angebote)
    : parseZahl(antworten[`${bereich}_menge`]);
}

function minutenProVorgang(bereich, antworten) {
  return bereich === "vertrieb"
    ? null
    : parseZahl(antworten[`${bereich}_zeit`]);
}

function wiederkehrendAnteil(bereich, antworten) {
  return parseZahl(antworten[`${bereich}_wiederkehrend`]);
}

function ermittleStatus(
  pruefung,
  vertieft,
  problemAntwort,
  bestaetigt,
  mengeBekannt,
  zeitBekannt,
  umsatzBereich,
  konfidenz,
) {
  const nichtGewusst = pruefung.screenWeiss || pruefung.realityWeiss;
  return vertieft
    ? problemAntwort === null
      ? nichtGewusst
        ? "INSUFFICIENT_DATA"
        : "PAIN_SUSPECTED"
      : bestaetigt
        ? mengeBekannt && zeitBekannt
          ? umsatzBereich
            ? "BUSINESS_IMPACT_CONFIRMED"
            : konfidenz >= 55
              ? "READY_FOR_RECOMMENDATION"
              : "PAIN_QUANTIFIED"
          : "PAIN_CONFIRMED"
        : problemAntwort === "weiss_noch_nicht"
          ? "INSUFFICIENT_DATA"
          : pruefung.screenSig >= 0.5
            ? "WEAK_SIGNAL"
            : "NO_SIGNAL"
    : !nichtGewusst && (pruefung.screenAnswered || pruefung.realityAnswered)
      ? pruefung.screenSig >= 0.5 ||
        (pruefung.realitySig !== null && pruefung.realitySig >= 0.5)
        ? "PAIN_SUSPECTED"
        : pruefung.screenSig > 0 ||
            (pruefung.realitySig !== null && pruefung.realitySig > 0)
          ? "WEAK_SIGNAL"
          : "NO_SIGNAL"
      : "INSUFFICIENT_DATA";
}

function berechneZeit(bereich, antworten, vertieft) {
  const menge = vertieft ? mengeProMonat(bereich.key, antworten) : null;
  const minuten = vertieft ? minutenProVorgang(bereich.key, antworten) : null;
  const anteil = vertieft ? wiederkehrendAnteil(bereich.key, antworten) : null;
  const wiederkehrendPct = anteil === null ? null : begrenze(anteil, 0, 100);
  let baseHMonat = null;
  let addressableHMonat = null;
  let szenarien = null;
  let liveText = null;
  if (menge !== null && minuten !== null) {
    addressableHMonat =
      (baseHMonat = (menge * minuten) / 60) *
      (wiederkehrendPct === null ? 1 : wiederkehrendPct / 100);
    const caps = bereich.caps;
    szenarien = {
      konservativ: (caps.konservativ / 100) * addressableHMonat,
      realistisch: (caps.realistisch / 100) * addressableHMonat,
      hoch: (caps.hoch / 100) * addressableHMonat,
    };
    liveText = `${formatZahl(menge)} Vorgänge/Monat × ${formatZahl(minuten)} Min manuelle Bearbeitung`;
  }
  return {
    menge,
    minuten,
    wiederkehrendPct,
    baseHMonat,
    addressableHMonat,
    szenarien,
    liveText,
  };
}

function berechneUmsatz(antworten, vertieft) {
  if (!vertieft) {
    return null;
  }
  const angebote = parseZahl(antworten.vert_d_angebote);
  const wert = parseZahl(antworten.vert_d_wert);
  const abschlussVon100 = parseZahl(antworten.vert_d_abschluss);
  const nachfassAntwort =
    NACHFASS_ANTEILE.find((item) => item.value === antworten.vert_d_nachfass) ??
    null;
  const nachfassFrac = nachfassAntwort ? nachfassAntwort.frac : null;
  const volumen = angebote !== null && wert !== null ? angebote * wert : null;
  const szenarien =
    volumen === null
      ? []
      : [2, 5, 10].map((item) => ({
          pp: item,
          zusatz: (item / 100) * volumen,
        }));
  return {
    angebote,
    wert,
    volumen,
    nachfassFrac,
    nichtNachgefasst:
      volumen !== null && nachfassFrac !== null
        ? volumen * (1 - nachfassFrac)
        : null,
    abschlussVon100,
    szenarien,
  };
}

function berechneGeschwindigkeit(bereich, antworten, vertieft, zeit) {
  const vorgabe = DURCHLAUFZEITEN[bereich.key];
  if (!vorgabe || !vertieft) {
    return null;
  }
  const tageHeute = parseZahl(antworten[vorgabe.daysField]);
  const loops = vorgabe.loopsField
    ? parseZahl(antworten[vorgabe.loopsField])
    : null;
  let betroffeneVorgaenge = zeit.menge;
  if (vorgabe.rateField) {
    const anteil = parseZahl(antworten[vorgabe.rateField]);
    betroffeneVorgaenge =
      zeit.menge !== null && anteil !== null
        ? zeit.menge * (anteil / 100)
        : null;
  }
  if (tageHeute === null) {
    return loops === null
      ? null
      : {
          betroffeneVorgaenge,
          tageProVorgangHeute: null,
          zielTageProVorgang: null,
          eingesparteTageProVorgang: null,
          vorgangstageProMonat: null,
          influenceability: vorgabe.influence,
          loops,
          phaseLabel: vorgabe.phaseLabel,
        };
  }
  const zielTage = Math.min(vorgabe.zielTage, tageHeute);
  const eingesparteTage =
    Math.max(0, tageHeute - zielTage) * EINFLUSS[vorgabe.influence];
  const vorgangstage =
    betroffeneVorgaenge !== null ? betroffeneVorgaenge * eingesparteTage : null;
  return {
    betroffeneVorgaenge,
    tageProVorgangHeute: tageHeute,
    zielTageProVorgang: zielTage,
    eingesparteTageProVorgang: eingesparteTage,
    vorgangstageProMonat:
      vorgangstage === null ? null : Math.round(vorgangstage),
    influenceability: vorgabe.influence,
    loops,
    phaseLabel: vorgabe.phaseLabel,
  };
}

function berechneKapazitaet(bereich, zeit) {
  if (
    zeit.addressableHMonat === null ||
    zeit.minuten === null ||
    zeit.minuten <= 0
  ) {
    return null;
  }
  const prozent = bereich.caps.realistisch;
  const freieMinuten = zeit.addressableHMonat * (prozent / 100) * 60;
  const zusatzKapazitaet = Math.floor(freieMinuten / zeit.minuten);
  return {
    freigesetzteMinuten: Math.round(freieMinuten),
    minutenProVorgang: zeit.minuten,
    zusatzKapazitaet,
  };
}

function analysiereBereich(daten, bereich) {
  let roi;
  const antworten = antwortenVon(daten);
  const key = bereich.key;
  const umsatzBereich = !!bereich.umsatz;
  const pruefung = pruefeBereich(key, antworten);
  const vertieft = pruefung.openDeep;
  const fragen = FRAGEN_JE_BEREICH[key];
  const gewichte = umsatzBereich
    ? {
        pain: 0.2,
        menge: 0.15,
        zeit: 0.1,
        sicht: 0.1,
        kons: 0.15,
        auto: 0.05,
        wirt: 0.25,
      }
    : {
        pain: 0.25,
        menge: 0.2,
        zeit: 0.15,
        sicht: 0.15,
        kons: 0.15,
        auto: 0.1,
        wirt: 0,
      };
  const problem = werteAntwortAus(fragen.painConfirm, antworten);
  const folgen = werteAntwortAus(fragen.consequence, antworten);
  const prioritaet = werteAntwortAus(fragen.priority, antworten);
  const problemAntwort = problem.answered ? problem.value : null;
  const bestaetigt =
    problemAntwort === "deutlich" || problemAntwort === "teilweise";
  const prioritaetWert = prioritaet.answered ? prioritaet.value : null;
  const prioritaetRang = prioritaet.signal ?? 0;
  const prioritaetOption =
    fragen.priority.options?.find((item) => item.value === prioritaetWert) ??
    null;
  const faktoren = [];
  {
    const wert =
      problem.answered && !problem.weiss && problem.signal !== null
        ? Math.round(100 * problem.signal)
        : pruefung.screenAnswered && !pruefung.screenWeiss
          ? Math.round(100 * pruefung.screenSig)
          : null;
    faktoren.push({
      key: "pain",
      label: "Problemstärke",
      gewicht: gewichte.pain,
      wert,
      vorhanden: wert !== null,
      evidence: beleg("CUSTOMER_ESTIMATE", wert),
      signalText:
        wert !== null
          ? bestaetigt
            ? "als echtes Problem bestätigt"
            : "aus dem Ablauf erkennbar"
          : undefined,
      fehlendText:
        wert === null
          ? "Keine Einschätzung, wie stark dieser Bereich drückt"
          : undefined,
    });
  }
  {
    const anzahl = vertieft ? mengeProMonat(key, antworten) : null;
    const wert =
      anzahl === null ? null : Math.round(100 * begrenze(anzahl / 120, 0, 1));
    faktoren.push({
      key: "menge",
      label: "Häufigkeit / Volumen",
      gewicht: gewichte.menge,
      wert,
      vorhanden: wert !== null,
      evidence: beleg("CUSTOMER_EXACT", anzahl),
      signalText:
        wert !== null ? `${formatZahl(anzahl)} Vorgänge/Monat` : undefined,
      fehlendText:
        wert === null ? "Anzahl der Vorgänge pro Monat fehlt" : undefined,
    });
  }
  {
    const minuten = vertieft ? minutenProVorgang(key, antworten) : null;
    const wert =
      minuten === null ? null : Math.round(100 * begrenze(minuten / 30, 0, 1));
    faktoren.push({
      key: "zeit",
      label: "Manueller Zeitaufwand",
      gewicht: gewichte.zeit,
      wert,
      vorhanden: wert !== null,
      evidence: beleg("CUSTOMER_EXACT", minuten),
      signalText:
        wert !== null ? `${formatZahl(minuten)} Min je Vorgang` : undefined,
      fehlendText:
        wert === null
          ? umsatzBereich
            ? undefined
            : "Bearbeitungszeit je Vorgang fehlt"
          : undefined,
    });
  }
  {
    const antwort = werteAntwortAus(fragen.reality, antworten);
    const wert =
      antwort.answered && !antwort.weiss && antwort.signal !== null
        ? Math.round(100 * antwort.signal)
        : null;
    faktoren.push({
      key: "sicht",
      label: "Sichtbarkeitslücke",
      gewicht: gewichte.sicht,
      wert,
      vorhanden: wert !== null,
      evidence: beleg("CUSTOMER_ESTIMATE", wert),
      signalText:
        wert !== null
          ? wert >= 50
            ? "fehlender Live-Überblick"
            : "weitgehend im Blick"
          : undefined,
      fehlendText: wert === null ? "Keine Angabe zur Übersicht" : undefined,
    });
  }
  {
    const wert =
      folgen.answered && folgen.signal !== null
        ? Math.round(100 * folgen.signal)
        : null;
    faktoren.push({
      key: "kons",
      label: "Konsequenz / Fehlerrisiko",
      gewicht: gewichte.kons,
      wert,
      vorhanden: wert !== null,
      evidence: beleg("CUSTOMER_ESTIMATE", wert),
      signalText:
        wert !== null
          ? wert >= 50
            ? "spürbare operative Folgen"
            : "geringe Folgen"
          : undefined,
      fehlendText: wert === null ? "Keine Angabe zu den Folgen" : undefined,
    });
  }
  {
    const anteil = vertieft ? wiederkehrendAnteil(key, antworten) : null;
    const wert = anteil === null ? null : Math.round(begrenze(anteil, 0, 100));
    faktoren.push({
      key: "auto",
      label: "Automatisierbarkeit",
      gewicht: gewichte.auto,
      wert,
      vorhanden: wert !== null,
      evidence: beleg("CUSTOMER_ESTIMATE", anteil),
      signalText:
        wert !== null
          ? `${formatZahl(anteil)} von 100 Vorgängen gleichartig`
          : undefined,
      fehlendText:
        wert === null ? "Anteil gleichartiger Vorgänge fehlt" : undefined,
    });
  }
  if (umsatzBereich) {
    const nachfass =
      NACHFASS_ANTEILE.find(
        (item) => item.value === antworten.vert_d_nachfass,
      ) ?? null;
    const wert = nachfass ? Math.round((1 - nachfass.frac) * 100) : null;
    faktoren.push({
      key: "wirt",
      label: "Wirtschaftliche Relevanz",
      gewicht: gewichte.wirt,
      wert,
      vorhanden: wert !== null,
      evidence: beleg(wert === null ? "UNKNOWN" : "CUSTOMER_EXACT", wert),
      signalText:
        wert !== null
          ? `${wert} von 100 Angeboten ohne geregeltes Nachfassen`
          : undefined,
      fehlendText:
        wert === null
          ? "Angebotsvolumen und Nachfass-Anteil fehlen"
          : undefined,
    });
  }
  const gewichtSumme =
    faktoren.reduce((summe, item) => summe + item.gewicht, 0) || 1;
  const bedarf = Math.round(
    faktoren.reduce(
      (summe, item) => summe + item.gewicht * (item.wert ?? 0),
      0,
    ) / gewichtSumme,
  );
  const abdeckung =
    faktoren
      .filter((item) => item.vorhanden)
      .reduce((summe, item) => summe + item.gewicht, 0) / gewichtSumme;
  const vorhandene = faktoren.filter((item) => item.vorhanden);
  const datenqualitaet = vorhandene.length
    ? vorhandene.reduce((summe, item) => summe + item.evidence.confidence, 0) /
      vorhandene.length
    : 0;
  const konfidenz = Math.round(100 * abdeckung * datenqualitaet);
  const umsetzbarkeit = UMSETZBARKEIT[key];
  const startPrioritaet = Math.round(
    0.55 * bedarf +
      0.2 * umsetzbarkeit.ease +
      0.15 * konfidenz +
      0.1 * umsetzbarkeit.speed,
  );
  const menge = faktoren.find((item) => item.key === "menge");
  const zeitFaktor = faktoren.find((item) => item.key === "zeit");
  const umsatzFaktor = faktoren.find((item) => item.key === "wirt");
  const mengeBekannt = menge.vorhanden;
  let zeitBekannt = zeitFaktor.vorhanden;
  if (umsatzBereich) {
    zeitBekannt = !!umsatzFaktor?.vorhanden;
  }
  const zahlenFaktoren = [menge, umsatzBereich ? umsatzFaktor : zeitFaktor]
    .filter(Boolean)
    .filter((item) => item.vorhanden);
  const zahlenQualitaet = zahlenFaktoren.length
    ? zahlenFaktoren.reduce(
        (summe, item) => summe + item.evidence.confidence,
        0,
      ) / zahlenFaktoren.length
    : 0;
  roi =
    mengeBekannt || zeitBekannt
      ? mengeBekannt && zeitBekannt && zahlenQualitaet >= 0.8
        ? "HIGH"
        : mengeBekannt && zeitBekannt && zahlenQualitaet >= 0.55
          ? "MEDIUM"
          : "LOW"
      : "INSUFFICIENT";
  const status = ermittleStatus(
    pruefung,
    vertieft,
    problemAntwort,
    bestaetigt,
    mengeBekannt,
    zeitBekannt,
    umsatzBereich,
    konfidenz,
  );
  const signale = faktoren
    .filter((item) => item.vorhanden && item.signalText)
    .map((item) => `${item.label}: ${item.signalText}`);
  const fehlend = faktoren
    .filter((item) => !item.vorhanden && item.fehlendText)
    .map((item) => item.fehlendText);
  const erklaerung = faktoren
    .map(
      (item) =>
        `${item.label} (${Math.round(100 * item.gewicht)}%): ${item.wert === null ? "—" : item.wert + "/100"}`,
    )
    .join(" · ");
  const zeit = berechneZeit(bereich, antworten, vertieft);
  return {
    area: bereich,
    deepDived: vertieft,
    state: status,
    need: bedarf,
    confidence: konfidenz,
    startPriority: startPrioritaet,
    roi,
    coverage: abdeckung,
    evidenceQuality: datenqualitaet,
    faktoren,
    painConfirmValue: problemAntwort,
    painConfirmed: bestaetigt,
    customerPriority: prioritaetWert,
    customerPriorityLabel: prioritaetOption?.label ?? null,
    priorityRank: prioritaetRang,
    signale,
    fehlend,
    zeit,
    umsatz: umsatzBereich ? berechneUmsatz(antworten, vertieft) : null,
    velocity: berechneGeschwindigkeit(bereich, antworten, vertieft, zeit),
    capacity: berechneKapazitaet(bereich, zeit),
    erklaerung: {
      need: `${erklaerung} → Bedarf ${bedarf}/100`,
      confidence: `Abdeckung ${alsProzent(abdeckung)} × Datenqualität ${alsProzent(datenqualitaet)} = ${konfidenz}/100`,
      startPriority: `0,55×${bedarf} + 0,20×${umsetzbarkeit.ease} + 0,15×${konfidenz} + 0,10×${umsetzbarkeit.speed} = ${startPrioritaet}/100`,
      roi:
        roi === "INSUFFICIENT"
          ? "Weder Menge noch belastbare Zweitgröße vorhanden → keine belastbare Zahl (unspecified)"
          : `Datenlage → ${roi}`,
    },
  };
}

function berechneUmsatzUebersicht(daten) {
  const antworten = antwortenVon(daten);
  const fromDeepDive = !!antworten.vert_d_angebote;
  const offers = ersteZahl(
    antworten.vert_d_angebote,
    antworten.vert_q_angebote,
  );
  let wonOffers = parseZahl(antworten.vert_won_offers);
  if (wonOffers === null) {
    const abschluss = parseZahl(antworten.vert_d_abschluss);
    if (abschluss !== null && offers !== null) {
      wonOffers = Math.round((abschluss / 100) * offers);
    }
  }
  let followedUp = parseZahl(antworten.vert_q_nachfass_zahl);
  if (followedUp === null) {
    const nachfass =
      NACHFASS_ANTEILE.find(
        (item) => item.value === antworten.vert_d_nachfass,
      ) ?? null;
    if (nachfass && offers !== null) {
      followedUp = Math.round(offers * nachfass.frac);
    }
  }
  const avgOfferValue = ersteZahl(
    antworten.vert_avg_offer_value,
    antworten.vert_d_wert,
  );
  const avgWonValue = ersteZahl(
    antworten.vert_avg_won_value,
    antworten.vert_q_auftragswert,
    antworten.vert_d_wert,
  );
  const closeRatePct =
    offers !== null && offers > 0 && wonOffers !== null
      ? Math.round((wonOffers / offers) * 1000) / 10
      : null;
  const followUpCoveragePct =
    offers !== null && offers > 0 && followedUp !== null
      ? Math.round((followedUp / offers) * 1000) / 10
      : null;
  const unfollowedOffers =
    offers !== null && followedUp !== null
      ? Math.max(0, offers - followedUp)
      : null;
  const wertJeAngebot = avgOfferValue ?? avgWonValue;
  const szenarien =
    avgWonValue !== null
      ? [1, 2, 3].map((item) => ({
          n: item,
          zusatz: item * avgWonValue,
        }))
      : [];
  const hasData =
    offers !== null ||
    followedUp !== null ||
    avgWonValue !== null ||
    avgOfferValue !== null;
  return {
    offers,
    wonOffers,
    followedUp,
    avgOfferValue,
    avgWonValue,
    closeRatePct,
    followUpCoveragePct,
    unfollowedOffers,
    unfollowedOfferVolume:
      unfollowedOffers !== null && wertJeAngebot !== null
        ? unfollowedOffers * wertJeAngebot
        : null,
    szenarien,
    fromDeepDive,
    hasData,
  };
}

export function berechneAnalyse(daten) {
  const selectedAreas = gewaehlteBereiche(daten);
  const areas = selectedAreas
    .map((item) =>
      analysiereBereich(
        daten,
        BEREICHE.find((item2) => item2.key === item),
      ),
    )
    .sort((links, rechts) => rechts.startPriority - links.startPriority);
  const byKey = {};
  for (const ergebnis of areas) {
    byKey[ergebnis.area.key] = ergebnis;
  }
  const kandidaten = areas
    .filter(
      (item) =>
        item.painConfirmed &&
        BESTAETIGTE_STATUS.includes(item.state) &&
        item.priorityRank >= 0.6,
    )
    .sort(
      (links, rechts) =>
        rechts.startPriority - links.startPriority || rechts.need - links.need,
    );
  const primaer = kandidaten[0] ?? null;
  const zweit = kandidaten[1] ?? null;
  const keinFit = kandidaten.length === 0;
  const massgeblich = primaer ?? areas.find((item) => item.deepDived) ?? null;
  const gesamtRoi = massgeblich?.roi ?? "INSUFFICIENT";
  const insufficient =
    keinFit &&
    areas.some((item) => item.state === "INSUFFICIENT_DATA") &&
    !areas.some((item) =>
      [
        "PAIN_CONFIRMED",
        "PAIN_QUANTIFIED",
        "BUSINESS_IMPACT_CONFIRMED",
        "READY_FOR_RECOMMENDATION",
      ].includes(item.state),
    );
  return {
    selectedAreas,
    areas,
    byKey,
    primaer,
    zweit,
    kandidaten,
    keinFit,
    insufficient,
    gesamtRoi,
    revenue: berechneUmsatzUebersicht(daten),
    vertriebIstPrimary: primaer?.area.key === "vertrieb",
    fertig: naechsteFrage(daten) === null,
  };
}
