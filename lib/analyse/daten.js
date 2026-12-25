export const LEERE_ANALYSE = {
  firmenname: "",
  ansprechpartner: "",
  email: "",
  telefon: "",
  gewerk: "",
  mitarbeiter: "",
  anfragenMonat: "",
  kanaele: [],
  erfassung: [],
  zeitProAnfrage: "",
  unvollstaendig: "",
  rueckfrageZeit: "",
  offeneAngebote: "",
  nachfassen: "",
  nachfassZeit: "",
  dokumentation: [],
  dokuZeitWoche: "",
  einsatzplanung: "",
  einsatzZeitWoche: "",
  mahnungen: "",
  einkauf: "",
  zeitfresser: [],
  software: [],
  softwareFreitext: "",
  ziel: "",
  scanKommunikation: "",
  scanVertrieb: "",
  scanAuftraege: "",
  scanDoku: "",
  scanFinanzen: "",
  scanEinkauf: "",
  scanPersonal: "",
  scanSteuerung: "",
  primaerBereich: "",
  dgVorgaenge: "",
  dgMinuten: "",
  dgWiederkehrend: "",
  angeboteMonat: "",
  auftragswert: "",
  nachfassquote: "",
  abschlussquote: "",
  v3Answers: {},
};

export const BEREICHE = [
  {
    key: "kommunikation",
    nr: "01",
    scanField: "scanKommunikation",
    label: "Kommunikation & Anfragen",
    frage:
      "Anfragen, Anrufe und E-Mails – wie viel Zeit kostet das Erfassen und Beantworten?",
    hint: "Kundenanfragen sortieren, zuordnen, beantworten",
    system: "Kommunikationssystem",
    systemNr: "01",
    prio: 7,
    caps: {
      konservativ: 30,
      realistisch: 50,
      hoch: 65,
    },
    humanException:
      "Fachliche Antworten und Zusagen bestätigt weiterhin ein Mensch.",
    ziel: {
      heute:
        "Anfragen kommen über viele Kanäle, werden manuell sortiert und beantwortet.",
      system: "Das System erfasst, strukturiert und bereitet Antworten vor.",
      ergebnis: "Schnellere Reaktion, nichts geht unter, weniger Bürozeit.",
    },
    kpis: [
      {
        label: "Reaktionszeit auf Anfragen",
        heute: "schwankend / manuell",
        ziel: "strukturiert & schnell",
      },
      {
        label: "Nicht beantwortete Anfragen",
        heute: "kommt vor",
        ziel: "nahezu keine",
      },
      {
        label: "Manuelle Erfassung",
        heute: "jede Anfrage einzeln",
        ziel: "automatisch vorbereitet",
      },
    ],
    warum:
      "Kommunikation ist der Eingang jedes Auftrags – hier bindet manuelle Arbeit täglich die meiste Zeit und hier entsteht schnell spürbare Entlastung.",
  },
  {
    key: "vertrieb",
    nr: "02",
    scanField: "scanVertrieb",
    label: "Vertrieb & Angebote",
    frage:
      "Angebote schreiben und nachfassen – wie viel Umsatz bleibt dabei liegen?",
    hint: "Angebote erstellen, versenden, konsequent nachfassen",
    system: "Marketing- und Vertriebssystem",
    systemNr: "02",
    prio: 8,
    umsatz: true,
    caps: {
      konservativ: 30,
      realistisch: 50,
      hoch: 70,
    },
    humanException:
      "Preise und finale Angebote gibt weiterhin ein Mensch frei.",
    ziel: {
      heute:
        "Angebote werden manuell erstellt und nur unregelmäßig nachgefasst.",
      system:
        "Das System bereitet Angebote vor und erinnert strukturiert ans Nachfassen.",
      ergebnis:
        "Mehr nachgefasste Angebote, höhere Abschlussquote, planbarer Umsatz.",
    },
    kpis: [
      {
        label: "Nachfassquote",
        heute: "lückenhaft",
        ziel: "konsequent",
      },
      {
        label: "Angebotsdurchlaufzeit",
        heute: "manuell",
        ziel: "deutlich kürzer",
      },
      {
        label: "Abschlussquote",
        heute: "aktueller Wert",
        ziel: "schrittweise höher",
      },
    ],
    warum:
      "Nicht nachgefasste Angebote sind verschenkter Umsatz. Konsequentes, strukturiertes Nachfassen wirkt direkt auf Abschlussquote und Umsatz.",
  },
  {
    key: "auftraege",
    nr: "03",
    scanField: "scanAuftraege",
    label: "Aufträge & Einsätze",
    frage:
      "Aufträge, Termine und Einsätze planen – wie viel Koordination steckt da drin?",
    hint: "Einsätze planen, Termine koordinieren, Projekte steuern",
    system: "Auftragssystem",
    systemNr: "03",
    prio: 6,
    caps: {
      konservativ: 20,
      realistisch: 35,
      hoch: 50,
    },
    humanException:
      "Disposition und Priorisierung entscheidet weiterhin ein Mensch.",
    ziel: {
      heute:
        "Einsätze werden manuell geplant und häufig telefonisch umgestellt.",
      system: "Das System bündelt Termine, Ressourcen und Status an einem Ort.",
      ergebnis:
        "Weniger Abstimmungsaufwand, bessere Auslastung, klare Übersicht.",
    },
    kpis: [
      {
        label: "Planungsaufwand",
        heute: "viele Einzelabstimmungen",
        ziel: "zentral gebündelt",
      },
      {
        label: "Kurzfristige Umplanungen",
        heute: "häufig",
        ziel: "seltener & schneller",
      },
      {
        label: "Übersicht Auslastung",
        heute: "unklar",
        ziel: "jederzeit sichtbar",
      },
    ],
    warum:
      "Planung und Koordination binden Führungszeit. Eine zentrale Steuerung reduziert Abstimmungsaufwand und verbessert die Auslastung.",
  },
  {
    key: "doku",
    nr: "04",
    scanField: "scanDoku",
    label: "Dokumentation",
    frage:
      "Aufträge, Fotos und Berichte dokumentieren – wie viel Zeit geht dafür drauf?",
    hint: "Leistungsnachweise, Fotos, Berichte, Übergaben",
    system: "Dokumentationssystem",
    systemNr: "04",
    prio: 4,
    caps: {
      konservativ: 35,
      realistisch: 55,
      hoch: 70,
    },
    humanException: "Fachliche Bewertung und Freigabe bleibt beim Menschen.",
    ziel: {
      heute: "Dokumentation passiert verstreut – Zettel, WhatsApp, mündlich.",
      system: "Das System sammelt und strukturiert Nachweise automatisch.",
      ergebnis: "Vollständige Doku, weniger Nacharbeit, saubere Übergaben.",
    },
    kpis: [
      {
        label: "Vollständigkeit der Doku",
        heute: "lückenhaft",
        ziel: "nahezu vollständig",
      },
      {
        label: "Nachträgliche Nacharbeit",
        heute: "regelmäßig",
        ziel: "selten",
      },
      {
        label: "Zeit pro Dokumentation",
        heute: "manuell",
        ziel: "deutlich weniger",
      },
    ],
    warum:
      "Fehlende Dokumentation kostet später doppelt Zeit. Strukturierte Erfassung ist schnell umgesetzt und spart viel Nacharbeit.",
  },
  {
    key: "finanzen",
    nr: "05",
    scanField: "scanFinanzen",
    label: "Finanzen & Rechnungen",
    frage:
      "Rechnungen, Mahnungen und Buchhaltung – wie viel läuft davon manuell?",
    hint: "Rechnungen stellen, Zahlungen prüfen, Mahnwesen",
    system: "Finanzsystem",
    systemNr: "05",
    prio: 5,
    caps: {
      konservativ: 30,
      realistisch: 50,
      hoch: 65,
    },
    humanException: "Zahlungsfreigaben und Ausnahmen entscheidet ein Mensch.",
    ziel: {
      heute:
        "Rechnungen und Mahnungen werden manuell erstellt und nachgehalten.",
      system:
        "Das System bereitet Rechnungen vor und erinnert an offene Posten.",
      ergebnis:
        "Schnellere Rechnungsstellung, weniger offene Posten, bessere Liquidität.",
    },
    kpis: [
      {
        label: "Zeit bis Rechnungsstellung",
        heute: "verzögert",
        ziel: "zeitnah",
      },
      {
        label: "Offene Posten im Blick",
        heute: "manuell",
        ziel: "automatisch erinnert",
      },
      {
        label: "Manueller Aufwand",
        heute: "hoch",
        ziel: "deutlich reduziert",
      },
    ],
    warum:
      "Verzögerte Rechnungen und Mahnungen binden Liquidität. Strukturierte Vorbereitung beschleunigt den Zahlungseingang.",
  },
  {
    key: "einkauf",
    nr: "06",
    scanField: "scanEinkauf",
    label: "Einkauf & Material",
    frage:
      "Material bestellen, Preise vergleichen, Lager – wie viel Aufwand ist das?",
    hint: "Bestellungen, Preisvergleiche, Lager & Lieferanten",
    system: "Einkaufssystem",
    systemNr: "06",
    prio: 3,
    caps: {
      konservativ: 25,
      realistisch: 45,
      hoch: 60,
    },
    humanException: "Lieferantenwahl und Konditionen entscheidet ein Mensch.",
    ziel: {
      heute: "Bestellungen und Preisvergleiche laufen manuell und verstreut.",
      system:
        "Das System bündelt Bedarf, Preise und Bestellungen strukturiert.",
      ergebnis:
        "Weniger Suchaufwand, bessere Preise, seltener Materialengpässe.",
    },
    kpis: [
      {
        label: "Zeit für Bestellungen",
        heute: "manuell",
        ziel: "strukturiert",
      },
      {
        label: "Preistransparenz",
        heute: "unklar",
        ziel: "vergleichbar",
      },
      {
        label: "Materialengpässe",
        heute: "kommt vor",
        ziel: "seltener",
      },
    ],
    warum:
      "Manueller Einkauf kostet Zeit und Marge. Bündelung schafft Preistransparenz und reduziert Engpässe.",
  },
  {
    key: "personal",
    nr: "07",
    scanField: "scanPersonal",
    label: "Personal",
    frage:
      "Dienstpläne, Urlaub, Recruiting und Onboarding – wie viel Verwaltung steckt darin?",
    hint: "Dienstplanung, Urlaub, Recruiting, Einarbeitung",
    system: "Personalsystem",
    systemNr: "07",
    prio: 2,
    caps: {
      konservativ: 20,
      realistisch: 35,
      hoch: 50,
    },
    humanException: "Personalentscheidungen trifft weiterhin ein Mensch.",
    ziel: {
      heute: "Personalthemen werden manuell und über viele Kanäle verwaltet.",
      system: "Das System strukturiert Anträge, Pläne und Onboarding-Schritte.",
      ergebnis:
        "Weniger Verwaltungsaufwand, klare Abläufe, schnelleres Onboarding.",
    },
    kpis: [
      {
        label: "Verwaltungsaufwand",
        heute: "manuell",
        ziel: "strukturiert",
      },
      {
        label: "Onboarding-Dauer",
        heute: "individuell",
        ziel: "standardisiert",
      },
      {
        label: "Übersicht Abwesenheiten",
        heute: "verstreut",
        ziel: "zentral",
      },
    ],
    warum:
      "Personalverwaltung bindet Führungszeit. Strukturierte Abläufe entlasten und beschleunigen das Onboarding.",
  },
  {
    key: "steuerung",
    nr: "08",
    scanField: "scanSteuerung",
    label: "Unternehmenssteuerung",
    frage:
      "Zahlen, Auslastung und Kennzahlen – wie klar ist der Überblick jederzeit?",
    hint: "Kennzahlen, Auslastung, Auswertungen, Überblick",
    system: "Unternehmenssteuerungssystem",
    systemNr: "08",
    prio: 1,
    caps: {
      konservativ: 20,
      realistisch: 35,
      hoch: 50,
    },
    humanException:
      "Unternehmerische Entscheidungen trifft weiterhin die Führung.",
    ziel: {
      heute: "Kennzahlen werden manuell zusammengesucht – oft zu spät.",
      system: "Das System bündelt die wichtigsten Zahlen automatisch.",
      ergebnis:
        "Jederzeit klarer Überblick, schnellere und bessere Entscheidungen.",
    },
    kpis: [
      {
        label: "Aktualität der Zahlen",
        heute: "verzögert",
        ziel: "jederzeit aktuell",
      },
      {
        label: "Aufwand für Auswertungen",
        heute: "manuell",
        ziel: "automatisch",
      },
      {
        label: "Entscheidungsgrundlage",
        heute: "lückenhaft",
        ziel: "vollständig",
      },
    ],
    warum:
      "Ohne aktuellen Überblick werden Entscheidungen zu spät getroffen. Gebündelte Kennzahlen schaffen sofort Klarheit – sinnvoll als Ausbaustufe.",
  },
];

export const NACHFASS_ANTEILE = [
  {
    value: "u25",
    label: "unter 25 %",
    frac: 0.15,
  },
  {
    value: "25-50",
    label: "25 bis 50 %",
    frac: 0.375,
  },
  {
    value: "50-75",
    label: "50 bis 75 %",
    frac: 0.625,
  },
  {
    value: "ue75",
    label: "über 75 %",
    frac: 0.85,
  },
  {
    value: "fast_alle",
    label: "fast alle",
    frac: 0.95,
  },
];

export const DATENQUELLEN = {
  MEASURED: {
    label: "im Betrieb gemessen",
    confidence: 1,
  },
  SYSTEM_LOOKUP: {
    label: "aus System abgelesen",
    confidence: 0.95,
  },
  CUSTOMER_EXACT: {
    label: "konkret genannt",
    confidence: 0.85,
  },
  PROCESS_OBSERVATION: {
    label: "aus realem Fall abgeleitet",
    confidence: 0.7,
  },
  CUSTOMER_ESTIMATE: {
    label: "grobe Schätzung",
    confidence: 0.55,
  },
  INFERENCE: {
    label: "regelbasiert erschlossen",
    confidence: 0.4,
  },
  UNKNOWN: {
    label: "keine belastbare Angabe",
    confidence: 0,
  },
};

export const STATUS_TEXTE = {
  NO_SIGNAL: "Kein Signal",
  WEAK_SIGNAL: "Leichter Hinweis",
  PAIN_SUSPECTED: "Engpass vermutet",
  PAIN_CONFIRMED: "Engpass bestätigt",
  PAIN_QUANTIFIED: "Engpass mit Zahlen",
  BUSINESS_IMPACT_CONFIRMED: "Wirtschaftlich belegt",
  READY_FOR_RECOMMENDATION: "Bereit für Empfehlung",
  INSUFFICIENT_DATA: "Noch keine belastbare Angabe",
};

export const UMSETZBARKEIT = {
  kommunikation: {
    ease: 85,
    speed: 85,
  },
  vertrieb: {
    ease: 70,
    speed: 70,
  },
  auftraege: {
    ease: 58,
    speed: 60,
  },
  doku: {
    ease: 80,
    speed: 80,
  },
  finanzen: {
    ease: 65,
    speed: 65,
  },
  einkauf: {
    ease: 60,
    speed: 60,
  },
  personal: {
    ease: 48,
    speed: 48,
  },
  steuerung: {
    ease: 32,
    speed: 42,
  },
};

export const STANDARD_BEREICHE = ["kommunikation", "vertrieb", "auftraege"];

export const BESTAETIGTE_STATUS = [
  "PAIN_CONFIRMED",
  "PAIN_QUANTIFIED",
  "BUSINESS_IMPACT_CONFIRMED",
  "READY_FOR_RECOMMENDATION",
];

export const DURCHLAUFZEITEN = {
  kommunikation: {
    rateField: "komm_incomplete_rate",
    daysField: "komm_days_to_complete",
    zielTage: 1,
    influence: "DIREKT",
    loopsField: "komm_loops",
    phaseLabel: "Anfrage → vollständige Infos",
  },
  vertrieb: {
    daysField: "vert_days_to_decision",
    zielTage: 2,
    influence: "TEILWEISE",
    phaseLabel: "Angebot → Entscheidung",
  },
  auftraege: {
    daysField: "auf_days_request_to_execution",
    zielTage: 1,
    influence: "NICHT",
    phaseLabel: "Auftrag → Ausführung",
  },
  finanzen: {
    daysField: "fin_days_completion_to_invoice",
    zielTage: 1,
    influence: "DIREKT",
    phaseLabel: "Fertig → Rechnung",
  },
};

export const EINFLUSS = {
  DIREKT: 1,
  TEILWEISE: 0.5,
  NICHT: 0,
};
