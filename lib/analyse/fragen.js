const WEISS_NICHT = {
  value: "weiss_nicht",
  label: "Weiß ich nicht genau",
  weissNicht: true,
};

const ANDERS = {
  value: "anders",
  label: "Anders – kurz beschreiben",
  anders: true,
};

function uebersichtOptionen() {
  return [
    {
      value: "ja_voll",
      label: "Ja, vollständig auf einen Blick",
      signal: 0,
      closes: true,
    },
    {
      value: "groesstenteils",
      label: "Größtenteils",
      signal: 0.2,
    },
    {
      value: "nachschauen",
      label: "Nur wenn ich nachschaue / nachfrage",
      signal: 0.7,
    },
    {
      value: "nein",
      label: "Nein, das sehe ich nicht",
      signal: 1,
    },
    WEISS_NICHT,
  ];
}

function wichtigkeitOptionen() {
  return [
    {
      value: "sehr_wichtig",
      label: "Sehr wichtig",
      signal: 1,
    },
    {
      value: "wichtig",
      label: "Wichtig",
      signal: 0.7,
    },
    {
      value: "nett",
      label: "Nett zu verbessern",
      signal: 0.35,
    },
    {
      value: "keine",
      label: "Keine Priorität",
      signal: 0,
    },
    {
      value: "weiss_noch_nicht",
      label: "Weiß ich noch nicht",
      signal: 0.2,
    },
  ];
}

function problemOptionen() {
  return [
    {
      value: "deutlich",
      label: "Ja, ein deutliches Problem",
      signal: 1,
    },
    {
      value: "teilweise",
      label: "Teilweise ein Problem",
      signal: 0.6,
    },
    {
      value: "eher_nicht",
      label: "Eher nicht",
      signal: 0.2,
    },
    {
      value: "nein",
      label: "Nein, das ist gut genug",
      signal: 0,
    },
    {
      value: "weiss_noch_nicht",
      label: "Weiß ich noch nicht",
      signal: 0.3,
    },
  ];
}

function haeufigkeitOptionen() {
  return [
    {
      value: "nie",
      label: "Praktisch nie",
      signal: 0,
    },
    {
      value: "selten",
      label: "Selten",
      signal: 0.3,
    },
    {
      value: "regelmaessig",
      label: "Regelmäßig",
      signal: 0.7,
    },
    {
      value: "staendig",
      label: "Ständig",
      signal: 1,
    },
    WEISS_NICHT,
  ];
}

function mengeFrage(bereich) {
  return {
    id: `${bereich}_menge`,
    areaKey: bereich,
    role: "menge",
    type: "SLIDER",
    text: "Wie viele solcher Vorgänge fallen ungefähr pro Monat an?",
    hint: "Grobe Schätzung reicht – lieber ehrlich ungenau als erfunden.",
    min: 0,
    max: 500,
    step: 5,
    suffix: "/Monat",
    default: 60,
  };
}

function zeitFrage(bereich) {
  return {
    id: `${bereich}_zeit`,
    areaKey: bereich,
    role: "zeit",
    type: "SLIDER",
    text: "Wie viele Minuten manuelle Arbeit kostet ein einzelner Vorgang?",
    hint: "Reine Bearbeitungszeit im Büro – nicht die Wartezeit bis zur Rückmeldung.",
    min: 0,
    max: 60,
    step: 1,
    suffix: "Min",
    default: 12,
  };
}

function wiederkehrendFrage(bereich) {
  return {
    id: `${bereich}_wiederkehrend`,
    areaKey: bereich,
    role: "wiederkehrend",
    type: "SLIDER",
    text: "Wie viel davon läuft immer sehr ähnlich ab?",
    hint: "Gleichartige Vorgänge lassen sich am besten strukturieren.",
    min: 0,
    max: 100,
    step: 5,
    suffix: "von 100",
    default: 60,
  };
}

function detailFrage(id, bereich, text, einheit, optionen) {
  return {
    id,
    areaKey: bereich,
    role: "discovery",
    type: optionen?.type ?? "NUMBER",
    text,
    hint: optionen?.hint,
    suffix: einheit,
    min: optionen?.min ?? 0,
    max: optionen?.max,
    optional: true,
  };
}

export const EINSTIEG_OPTIONEN = [
  {
    value: "kommunikation",
    label: "Kundenanfragen & Kommunikation",
    area: "kommunikation",
  },
  {
    value: "angebote_erstellen",
    label: "Angebote erstellen",
    area: "vertrieb",
  },
  {
    value: "angebote_nachfassen",
    label: "Angebote nachfassen",
    area: "vertrieb",
  },
  {
    value: "einsatzplanung",
    label: "Einsatzplanung & Termine",
    area: "auftraege",
  },
  {
    value: "auftragsorga",
    label: "Projekt- & Auftragsorganisation",
    area: "auftraege",
  },
  {
    value: "doku",
    label: "Dokumentation & Nachweise",
    area: "doku",
  },
  {
    value: "finanzen",
    label: "Rechnungen & Verwaltung",
    area: "finanzen",
  },
  {
    value: "einkauf",
    label: "Material & Einkauf",
    area: "einkauf",
  },
  {
    value: "personal",
    label: "Mitarbeiter & Personal",
    area: "personal",
  },
  {
    value: "steuerung",
    label: "Unternehmensübersicht & Steuerung",
    area: "steuerung",
  },
  {
    value: "nichts",
    label: "Aktuell nichts davon",
    area: null,
    nichts: true,
  },
  {
    value: "weiss_nicht",
    label: "Weiß ich nicht genau",
    area: null,
    weissNicht: true,
  },
  {
    value: "anders",
    label: "Anders – kurz beschreiben",
    area: null,
    anders: true,
  },
];

export const EINSTIEGSFRAGE = {
  id: "q_entry",
  areaKey: "orient",
  role: "entry",
  type: "MULTI_SELECT",
  maxSelect: 3,
  text: "Wenn Sie an Ihre tägliche Büroarbeit denken: Welcher Ablauf kostet Sie aktuell am meisten Zeit, Nerven oder unnötige Rückfragen?",
  hint: "Bis zu 3 auswählen. Genau diese schauen wir uns danach genauer an.",
  options: EINSTIEG_OPTIONEN.map((item) => ({
    value: item.value,
    label: item.label,
    weissNicht: item.weissNicht,
    anders: item.anders,
  })),
};

export const MITARBEITERFRAGE = {
  id: "q_mitarbeiter",
  areaKey: "orient",
  role: "context",
  type: "SINGLE_SELECT",
  text: "Wie viele Mitarbeiter arbeiten ungefähr im Unternehmen?",
  options: [
    {
      value: "1-4",
      label: "1–4",
    },
    {
      value: "5-9",
      label: "5–9",
    },
    {
      value: "10-19",
      label: "10–19",
    },
    {
      value: "20-49",
      label: "20–49",
    },
    {
      value: "50-99",
      label: "50–99",
    },
    {
      value: "100+",
      label: "100 oder mehr",
    },
  ],
};

export const BUEROFRAGE = {
  id: "q_buero",
  areaKey: "orient",
  role: "context",
  type: "NUMBER",
  optional: true,
  text: "Wie viele Personen übernehmen davon Büro- und Organisationsaufgaben?",
  hint: "Optional – hilft bei der Einordnung. Leer lassen ist in Ordnung.",
  suffix: "Personen",
  min: 0,
  max: 100,
};

export const FRAGEN_JE_BEREICH = {
  kommunikation: {
    screen: [
      {
        id: "komm_s1",
        areaKey: "kommunikation",
        role: "screen",
        type: "MULTI_SELECT",
        text: "Über welche Wege kommen neue Anfragen bei Ihnen rein?",
        hint: "Mehrfachauswahl – nur Kontext, mehrere Kanäle sind noch kein Problem.",
        options: [
          {
            value: "telefon",
            label: "Telefon",
            signal: 0,
          },
          {
            value: "email",
            label: "E-Mail",
            signal: 0,
          },
          {
            value: "whatsapp",
            label: "WhatsApp",
            signal: 0,
          },
          {
            value: "formular",
            label: "Website-Formular",
            signal: 0,
          },
          {
            value: "social",
            label: "Social Media",
            signal: 0,
          },
          {
            value: "persoenlich",
            label: "Persönlich / Laufkundschaft",
            signal: 0,
          },
          {
            value: "empfehlung",
            label: "Empfehlungen",
            signal: 0,
          },
          {
            value: "portale",
            label: "Portale",
            signal: 0,
          },
          ANDERS,
        ],
      },
      {
        id: "komm_s2",
        areaKey: "kommunikation",
        role: "screen",
        type: "SINGLE_SELECT",
        text: "Was passiert normalerweise, nachdem eine Anfrage eingegangen ist?",
        options: [
          {
            value: "zentral",
            label: "Sie wird zentral an einem Ort erfasst",
            signal: 0,
          },
          {
            value: "weitergeleitet",
            label: "Wird per E-Mail/WhatsApp weitergeleitet",
            signal: 0.7,
          },
          {
            value: "gf",
            label: "Landet erst mal beim Chef",
            signal: 0.8,
          },
          {
            value: "kanal_anders",
            label: "Jeder Kanal wird anders behandelt",
            signal: 0.9,
          },
          {
            value: "bleibt",
            label: "Bleibt dort liegen, wo sie eingeht",
            signal: 1,
          },
          WEISS_NICHT,
          ANDERS,
        ],
      },
    ],
    reality: {
      id: "komm_r",
      areaKey: "kommunikation",
      role: "visibility",
      type: "SINGLE_SELECT",
      text: "Könnten Sie gerade auf einen Blick sehen, welche Anfragen noch auf eine Antwort warten?",
      options: uebersichtOptionen(),
    },
    deep: [
      {
        id: "komm_d_resp",
        areaKey: "kommunikation",
        role: "responsibility",
        type: "SINGLE_SELECT",
        text: "Wer kümmert sich heute darum, dass keine Anfrage untergeht?",
        options: [
          {
            value: "system",
            label: "Ein System / feste digitale Ablage",
            signal: 0,
          },
          {
            value: "feste_person",
            label: "Eine feste Person",
            signal: 0.3,
          },
          {
            value: "wer_zeit",
            label: "Wer gerade Zeit hat",
            signal: 0.9,
          },
          {
            value: "gf",
            label: "Die Geschäftsführung selbst",
            signal: 0.8,
          },
          {
            value: "unterschiedlich",
            label: "Unterschiedlich / nicht festgelegt",
            signal: 0.8,
          },
          WEISS_NICHT,
        ],
      },
      {
        id: "komm_d_vollst",
        areaKey: "kommunikation",
        role: "discovery",
        type: "YES_NO",
        text: "Sind bei einer Anfrage meistens sofort alle nötigen Infos dabei?",
        options: [
          {
            value: "ja",
            label: "Ja, meistens vollständig",
            signal: 0,
          },
          {
            value: "nein",
            label: "Nein, oft fehlt etwas",
            signal: 0.8,
          },
          WEISS_NICHT,
        ],
      },
      {
        id: "komm_d_uebertrag",
        areaKey: "kommunikation",
        role: "discovery",
        type: "SINGLE_SELECT",
        text: "Müssen Infos aus Anfragen händisch in ein anderes System, eine Liste oder den Kalender übertragen werden?",
        options: haeufigkeitOptionen(),
      },
      mengeFrage("kommunikation"),
      zeitFrage("kommunikation"),
      wiederkehrendFrage("kommunikation"),
      detailFrage(
        "komm_days_to_complete",
        "kommunikation",
        "Wie viele Tage dauert es im Schnitt von der ersten Anfrage, bis alle nötigen Infos vollständig vorliegen?",
        "Tage",
        {
          hint: "Durchlaufzeit inkl. Wartezeit – nicht die reine Bearbeitungszeit.",
          max: 60,
        },
      ),
      detailFrage(
        "komm_incomplete_rate",
        "kommunikation",
        "Bei wie vielen von 100 Anfragen fehlen anfangs wichtige Informationen?",
        "von 100",
        {
          max: 100,
        },
      ),
      detailFrage(
        "komm_loops",
        "kommunikation",
        "Wie oft muss im Schnitt nachgefragt werden, bis eine Anfrage vollständig ist?",
        "Rückfragen",
        {
          max: 20,
        },
      ),
    ],
    consequence: {
      id: "komm_c",
      areaKey: "kommunikation",
      role: "consequence",
      type: "MULTI_SELECT",
      text: "Was passiert, wenn eine Anfrage einmal nicht rechtzeitig bearbeitet wird?",
      options: [
        {
          value: "kunde_ab",
          label: "Kunde springt ab / geht zur Konkurrenz",
          signal: 1,
        },
        {
          value: "nachfragen",
          label: "Kunde fragt genervt nach",
          signal: 0.6,
        },
        {
          value: "chaos",
          label: "Es entsteht interner Suchaufwand",
          signal: 0.6,
        },
        {
          value: "kaum",
          label: "Kaum Folgen",
          signal: 0,
        },
        ANDERS,
      ],
    },
    painConfirm: {
      id: "komm_p",
      areaKey: "kommunikation",
      role: "painConfirm",
      type: "SINGLE_SELECT",
      text: "Ist das für Sie ein echtes Problem – oder eigentlich gut genug?",
      options: problemOptionen(),
    },
    priority: {
      id: "komm_prio",
      areaKey: "kommunikation",
      role: "priority",
      type: "SINGLE_SELECT",
      text: "Wie wichtig wäre Ihnen eine Verbesserung in diesem Bereich?",
      options: wichtigkeitOptionen(),
    },
  },
  vertrieb: {
    screen: [
      {
        id: "vert_s1",
        areaKey: "vertrieb",
        role: "screen",
        type: "SINGLE_SELECT",
        text: "Wie läuft ein Angebot heute typischerweise ab?",
        options: [
          {
            value: "system",
            label: "Weitgehend automatisch aus einem System",
            signal: 0,
          },
          {
            value: "halb",
            label: "Halb-manuell mit Vorlagen",
            signal: 0.4,
          },
          {
            value: "mehrere",
            label: "Kalkulation in mehreren Systemen/Excel",
            signal: 0.7,
          },
          {
            value: "gf",
            label: "Der Chef erstellt vieles selbst",
            signal: 0.8,
          },
          {
            value: "unterschiedlich",
            label: "Sehr unterschiedlich",
            signal: 0.6,
          },
          WEISS_NICHT,
          ANDERS,
        ],
      },
      {
        id: "vert_s2",
        areaKey: "vertrieb",
        role: "screen",
        type: "SINGLE_SELECT",
        text: "Was passiert, nachdem das Angebot beim Kunden ist?",
        options: [
          {
            value: "fest",
            label: "Fester Nachfassprozess für jedes Angebot",
            signal: 0,
          },
          {
            value: "grosse",
            label: "Nur große Angebote werden nachgefasst",
            signal: 0.5,
          },
          {
            value: "wenn_dran",
            label: "Wenn jemand zufällig daran denkt",
            signal: 0.9,
          },
          {
            value: "warten",
            label: "Wir warten, bis der Kunde sich meldet",
            signal: 1,
          },
          {
            value: "unterschiedlich",
            label: "Sehr unterschiedlich",
            signal: 0.7,
          },
          WEISS_NICHT,
          ANDERS,
        ],
      },
    ],
    reality: {
      id: "vert_r",
      areaKey: "vertrieb",
      role: "visibility",
      type: "SINGLE_SELECT",
      text: "Könnten Sie sofort sehen, welche Angebote offen sind, welchen Wert sie haben und welche als Nächstes nachgefasst werden sollten?",
      options: [
        {
          value: "ja_voll",
          label: "Ja, vollständig auf einen Blick",
          signal: 0,
          closes: true,
        },
        {
          value: "teilweise",
          label: "Teilweise",
          signal: 0.4,
        },
        {
          value: "mehrere",
          label: "Nur, wenn ich mehrere Systeme zusammensuche",
          signal: 0.8,
        },
        {
          value: "nein",
          label: "Nein",
          signal: 1,
        },
        WEISS_NICHT,
      ],
    },
    deep: [
      {
        id: "vert_d_hand",
        areaKey: "vertrieb",
        role: "discovery",
        type: "MULTI_SELECT",
        text: "Welche Schritte kosten beim Angebot die meiste Handarbeit?",
        options: [
          {
            value: "kalkulation",
            label: "Kalkulation / Preise ermitteln",
            signal: 0.6,
          },
          {
            value: "texte",
            label: "Texte & Positionen schreiben",
            signal: 0.5,
          },
          {
            value: "daten",
            label: "Kundendaten zusammensuchen",
            signal: 0.6,
          },
          {
            value: "nachfassen",
            label: "Nachfassen im Blick behalten",
            signal: 0.8,
          },
          {
            value: "kaum",
            label: "Kaum Handarbeit",
            signal: 0,
          },
          ANDERS,
        ],
      },
      {
        id: "vert_d_angebote",
        areaKey: "vertrieb",
        role: "umsatz_angebote",
        type: "NUMBER",
        text: "Wie viele Angebote schreiben Sie ungefähr pro Monat?",
        suffix: "/Monat",
        min: 0,
        max: 500,
      },
      {
        id: "vert_d_wert",
        areaKey: "vertrieb",
        role: "umsatz_wert",
        type: "CURRENCY",
        text: "Was ist der durchschnittliche Auftragswert grob?",
        hint: "Grobe Hausnummer reicht.",
        suffix: "€",
      },
      {
        id: "vert_d_nachfass",
        areaKey: "vertrieb",
        role: "umsatz_nachfass",
        type: "SINGLE_SELECT",
        text: "Wie viele Ihrer Angebote werden aktuell aktiv nachgefasst?",
        options: [
          {
            value: "u25",
            label: "Unter 25 %",
            signal: 1,
          },
          {
            value: "25-50",
            label: "25 bis 50 %",
            signal: 0.7,
          },
          {
            value: "50-75",
            label: "50 bis 75 %",
            signal: 0.4,
          },
          {
            value: "ue75",
            label: "Über 75 %",
            signal: 0.2,
          },
          {
            value: "fast_alle",
            label: "Fast alle",
            signal: 0,
          },
          WEISS_NICHT,
        ],
      },
      {
        id: "vert_d_abschluss",
        areaKey: "vertrieb",
        role: "umsatz_abschluss",
        type: "NUMBER",
        text: "Wie viele von 100 Angeboten werden ungefähr zum Auftrag?",
        hint: "Grobe Schätzung – von 100 versendeten Angeboten.",
        suffix: "von 100",
        min: 0,
        max: 100,
      },
      wiederkehrendFrage("vertrieb"),
      detailFrage(
        "vert_days_to_decision",
        "vertrieb",
        "Wie viele Tage vergehen im Schnitt vom versendeten Angebot bis zur Entscheidung des Kunden?",
        "Tage",
        {
          hint: "Durchlaufzeit vom Angebot bis Ja/Nein.",
          max: 120,
        },
      ),
    ],
    consequence: {
      id: "vert_c",
      areaKey: "vertrieb",
      role: "consequence",
      type: "SINGLE_SELECT",
      text: "Was passiert typischerweise, wenn ein Kunde auf ein Angebot nicht reagiert?",
      options: [
        {
          value: "erneut",
          label: "Wir kontaktieren aktiv erneut",
          signal: 0.2,
        },
        {
          value: "mehrfach",
          label: "Nach mehreren Versuchen schließen wir es",
          signal: 0.4,
        },
        {
          value: "liegen",
          label: "Es bleibt oft einfach liegen",
          signal: 1,
        },
        {
          value: "unterschiedlich",
          label: "Sehr unterschiedlich",
          signal: 0.7,
        },
        ANDERS,
      ],
    },
    painConfirm: {
      id: "vert_pain",
      areaKey: "vertrieb",
      role: "painConfirm",
      type: "SINGLE_SELECT",
      text: "Ist das für Sie ein echtes Problem – oder läuft der Vertrieb eigentlich gut genug?",
      options: problemOptionen(),
    },
    priority: {
      id: "vert_prio",
      areaKey: "vertrieb",
      role: "priority",
      type: "SINGLE_SELECT",
      text: "Was wäre Ihnen wichtiger?",
      options: [
        {
          value: "erstellen",
          label: "Angebote schneller erstellen",
          signal: 0.7,
        },
        {
          value: "nachfassen",
          label: "Konsequenter nachfassen",
          signal: 0.9,
        },
        {
          value: "beides",
          label: "Beides",
          signal: 1,
        },
        {
          value: "keines",
          label: "Keines davon",
          signal: 0,
        },
        {
          value: "weiss_noch_nicht",
          label: "Weiß ich noch nicht",
          signal: 0.3,
        },
      ],
    },
  },
  auftraege: {
    screen: [
      {
        id: "auf_s1",
        areaKey: "auftraege",
        role: "screen",
        type: "SINGLE_SELECT",
        text: "Der Kunde gibt einen Auftrag frei – was passiert danach bei Ihnen?",
        options: [
          {
            value: "system",
            label: "Alles läuft zentral über ein System",
            signal: 0,
          },
          {
            value: "manuell",
            label: "Termin wird manuell geplant",
            signal: 0.5,
          },
          {
            value: "telefon",
            label: "Vieles über Telefon/WhatsApp",
            signal: 0.8,
          },
          {
            value: "unterschiedlich",
            label: "Je Auftrag unterschiedlich",
            signal: 0.7,
          },
          WEISS_NICHT,
          ANDERS,
        ],
      },
    ],
    reality: {
      id: "auf_r",
      areaKey: "auftraege",
      role: "visibility",
      type: "SINGLE_SELECT",
      text: "Könnten Sie sofort sehen, wer morgen wo arbeitet, welcher Auftrag welchen Status hat und ob etwas fehlt?",
      options: uebersichtOptionen(),
    },
    deep: [
      {
        id: "auf_d_wo",
        areaKey: "auftraege",
        role: "discovery",
        type: "MULTI_SELECT",
        text: "Wo wird die Einsatzplanung heute geführt?",
        options: [
          {
            value: "erp",
            label: "ERP / Branchensoftware",
            signal: 0,
          },
          {
            value: "kalender",
            label: "Kalender",
            signal: 0.4,
          },
          {
            value: "excel",
            label: "Excel / Liste",
            signal: 0.6,
          },
          {
            value: "whatsapp",
            label: "WhatsApp",
            signal: 0.7,
          },
          {
            value: "kopf",
            label: "Im Kopf des Chefs/Disponenten",
            signal: 1,
          },
          {
            value: "mehrere",
            label: "Mehrere Systeme parallel",
            signal: 0.8,
          },
          ANDERS,
        ],
      },
      {
        id: "auf_d_ausfall",
        areaKey: "auftraege",
        role: "discovery",
        type: "SINGLE_SELECT",
        text: "Was passiert bei einem kurzfristigen Ausfall (Krankheit, Verzögerung)?",
        options: [
          {
            value: "system",
            label: "System zeigt Alternativen",
            signal: 0,
          },
          {
            value: "telefonieren",
            label: "Wir telefonieren alles neu durch",
            signal: 0.9,
          },
          {
            value: "gf",
            label: "Der Chef regelt es selbst",
            signal: 0.8,
          },
          {
            value: "unterschiedlich",
            label: "Unterschiedlich",
            signal: 0.6,
          },
          WEISS_NICHT,
        ],
      },
      mengeFrage("auftraege"),
      zeitFrage("auftraege"),
      wiederkehrendFrage("auftraege"),
      detailFrage(
        "auf_days_request_to_execution",
        "auftraege",
        "Wie viele Tage vergehen im Schnitt vom freigegebenen Auftrag bis zur Ausführung/Umsetzung?",
        "Tage",
        {
          hint: "Durchlaufzeit inkl. Planung und Wartezeit.",
          max: 120,
        },
      ),
    ],
    consequence: {
      id: "auf_c",
      areaKey: "auftraege",
      role: "consequence",
      type: "MULTI_SELECT",
      text: "Was passiert bei Planungsfehlern oder fehlenden Infos vor Ort?",
      options: [
        {
          value: "leerfahrt",
          label: "Leerfahrten / doppelte Wege",
          signal: 1,
        },
        {
          value: "wartezeit",
          label: "Mitarbeiter warten / stehen still",
          signal: 0.8,
        },
        {
          value: "kunde",
          label: "Kunde ist verärgert",
          signal: 0.7,
        },
        {
          value: "kaum",
          label: "Kaum Folgen",
          signal: 0,
        },
        ANDERS,
      ],
    },
    painConfirm: {
      id: "auf_pain",
      areaKey: "auftraege",
      role: "painConfirm",
      type: "SINGLE_SELECT",
      text: "Ist die Planung/Koordination für Sie ein echtes Problem – oder gut genug?",
      options: problemOptionen(),
    },
    priority: {
      id: "auf_prio",
      areaKey: "auftraege",
      role: "priority",
      type: "SINGLE_SELECT",
      text: "Wie wichtig wäre Ihnen eine Verbesserung hier?",
      options: wichtigkeitOptionen(),
    },
  },
  doku: {
    screen: [
      {
        id: "doku_s1",
        areaKey: "doku",
        role: "screen",
        type: "MULTI_SELECT",
        text: "Fotos, Protokolle und Nachweise von der Baustelle – wo landen die?",
        options: [
          {
            value: "system",
            label: "Zentrales System",
            signal: 0,
          },
          {
            value: "app",
            label: "Eine App",
            signal: 0.2,
          },
          {
            value: "whatsapp",
            label: "WhatsApp",
            signal: 0.8,
          },
          {
            value: "handy",
            label: "Auf den Mitarbeiter-Handys",
            signal: 0.8,
          },
          {
            value: "papier",
            label: "Papier / Zettel",
            signal: 0.9,
          },
          {
            value: "mehrere",
            label: "Mehrere Ablagen gemischt",
            signal: 1,
          },
          WEISS_NICHT,
          ANDERS,
        ],
      },
    ],
    reality: {
      id: "doku_r",
      areaKey: "doku",
      role: "visibility",
      type: "SINGLE_SELECT",
      text: "Wenn ich Sie jetzt nach einem Foto oder Protokoll von vor 3 Wochen frage – wie schnell finden Sie es?",
      options: [
        {
          value: "sofort",
          label: "Sofort",
          signal: 0,
          closes: true,
        },
        {
          value: "1-5",
          label: "In 1–5 Minuten",
          signal: 0.3,
        },
        {
          value: "5-15",
          label: "In 5–15 Minuten",
          signal: 0.6,
        },
        {
          value: "laenger",
          label: "Länger",
          signal: 0.9,
        },
        {
          value: "fragen",
          label: "Ich müsste jemanden fragen",
          signal: 1,
        },
        WEISS_NICHT,
      ],
    },
    deep: [
      {
        id: "doku_d_vollst",
        areaKey: "doku",
        role: "discovery",
        type: "SINGLE_SELECT",
        text: "Wie stellen Sie sicher, dass die Doku vollständig ist?",
        options: [
          {
            value: "system",
            label: "System / Pflichtfelder",
            signal: 0,
          },
          {
            value: "checkliste",
            label: "Checkliste",
            signal: 0.3,
          },
          {
            value: "mitarbeiter",
            label: "Der Mitarbeiter denkt selbst dran",
            signal: 0.7,
          },
          {
            value: "wenn_fehlt",
            label: "Erst, wenn etwas fehlt",
            signal: 0.9,
          },
          {
            value: "kein_prozess",
            label: "Kein fester Prozess",
            signal: 1,
          },
          WEISS_NICHT,
          ANDERS,
        ],
      },
      {
        id: "doku_d_kontakt",
        areaKey: "doku",
        role: "discovery",
        type: "SINGLE_SELECT",
        text: "Wie oft muss das Büro Mitarbeiter wegen fehlender Doku nochmal kontaktieren?",
        options: haeufigkeitOptionen(),
      },
      mengeFrage("doku"),
      zeitFrage("doku"),
      wiederkehrendFrage("doku"),
    ],
    consequence: {
      id: "doku_c",
      areaKey: "doku",
      role: "consequence",
      type: "MULTI_SELECT",
      text: "Was verzögert sich, wenn Doku fehlt?",
      options: [
        {
          value: "rechnung",
          label: "Die Rechnung",
          signal: 1,
        },
        {
          value: "abnahme",
          label: "Die Abnahme",
          signal: 0.7,
        },
        {
          value: "gewaehrleistung",
          label: "Gewährleistung / Nachweise",
          signal: 0.7,
        },
        {
          value: "qualitaet",
          label: "Qualität / Nacharbeit",
          signal: 0.6,
        },
        {
          value: "kaum",
          label: "Kaum Folgen",
          signal: 0,
        },
        ANDERS,
      ],
    },
    painConfirm: {
      id: "doku_pain",
      areaKey: "doku",
      role: "painConfirm",
      type: "SINGLE_SELECT",
      text: "Ist die Dokumentation für Sie ein echtes Problem – oder gut genug?",
      options: problemOptionen(),
    },
    priority: {
      id: "doku_prio",
      areaKey: "doku",
      role: "priority",
      type: "SINGLE_SELECT",
      text: "Wie wichtig wäre Ihnen eine Verbesserung hier?",
      options: wichtigkeitOptionen(),
    },
  },
  finanzen: {
    screen: [
      {
        id: "fin_s1",
        areaKey: "finanzen",
        role: "screen",
        type: "SINGLE_SELECT",
        text: "Ein Auftrag ist fertig – wie erfährt das Büro, dass jetzt die Rechnung erstellt werden kann?",
        options: [
          {
            value: "system",
            label: "Automatisch aus dem System",
            signal: 0,
          },
          {
            value: "meldung",
            label: "Mitarbeiter meldet es aktiv",
            signal: 0.4,
          },
          {
            value: "nachfragen",
            label: "Büro muss aktiv nachfragen",
            signal: 0.9,
          },
          {
            value: "zufall",
            label: "Eher zufällig / wenn es auffällt",
            signal: 1,
          },
          WEISS_NICHT,
          ANDERS,
        ],
      },
    ],
    reality: {
      id: "fin_r",
      areaKey: "finanzen",
      role: "visibility",
      type: "SINGLE_SELECT",
      text: "Könnten Sie sofort sehen, welche abgeschlossenen Aufträge noch nicht in Rechnung gestellt sind?",
      options: uebersichtOptionen(),
    },
    deep: [
      {
        id: "fin_d_fehlt",
        areaKey: "finanzen",
        role: "discovery",
        type: "MULTI_SELECT",
        text: "Was fehlt bei der Rechnungserstellung am häufigsten?",
        options: [
          {
            value: "doku",
            label: "Dokumentation / Nachweise",
            signal: 0.7,
          },
          {
            value: "stunden",
            label: "Erfasste Stunden",
            signal: 0.7,
          },
          {
            value: "material",
            label: "Materialangaben",
            signal: 0.6,
          },
          {
            value: "freigabe",
            label: "Freigabe / Rücksprache",
            signal: 0.5,
          },
          {
            value: "nichts",
            label: "Nichts, läuft sauber",
            signal: 0,
          },
          ANDERS,
        ],
      },
      {
        id: "fin_d_dauer",
        areaKey: "finanzen",
        role: "discovery",
        type: "SINGLE_SELECT",
        text: 'Wie lange dauert es typischerweise von "fertig" bis "Rechnung raus"?',
        options: [
          {
            value: "sofort",
            label: "Sofort / gleicher Tag",
            signal: 0,
          },
          {
            value: "3-5",
            label: "3–5 Tage",
            signal: 0.4,
          },
          {
            value: "1-2w",
            label: "1–2 Wochen",
            signal: 0.7,
          },
          {
            value: "laenger",
            label: "Länger",
            signal: 1,
          },
          {
            value: "unterschiedlich",
            label: "Stark unterschiedlich",
            signal: 0.7,
          },
          WEISS_NICHT,
        ],
      },
      {
        id: "fin_d_offen",
        areaKey: "finanzen",
        role: "discovery",
        type: "SINGLE_SELECT",
        text: "Wie verfolgen Sie offene Rechnungen?",
        options: [
          {
            value: "automatisch",
            label: "Automatisch mit Erinnerung",
            signal: 0,
          },
          {
            value: "buchhaltung",
            label: "Über das Buchhaltungssystem",
            signal: 0.2,
          },
          {
            value: "steuerberater",
            label: "Über den Steuerberater",
            signal: 0.4,
          },
          {
            value: "manuell",
            label: "Manuell / im Kopf",
            signal: 0.9,
          },
          {
            value: "gar_nicht",
            label: "Eigentlich gar nicht",
            signal: 1,
          },
          WEISS_NICHT,
        ],
      },
      mengeFrage("finanzen"),
      zeitFrage("finanzen"),
      wiederkehrendFrage("finanzen"),
      detailFrage(
        "fin_days_completion_to_invoice",
        "finanzen",
        'Wie viele Tage vergehen im Schnitt von „Auftrag fertig" bis die Rechnung raus ist?',
        "Tage",
        {
          hint: "Durchlaufzeit bis zum Rechnungsversand.",
          max: 90,
        },
      ),
    ],
    consequence: {
      id: "fin_c",
      areaKey: "finanzen",
      role: "consequence",
      type: "MULTI_SELECT",
      text: "Was ist die größte Folge, wenn Rechnungen spät rausgehen?",
      options: [
        {
          value: "liquiditaet",
          label: "Geld kommt später rein",
          signal: 1,
        },
        {
          value: "vergessen",
          label: "Leistungen werden ganz vergessen",
          signal: 1,
        },
        {
          value: "nachfragen",
          label: "Kunden fragen nach / Verwirrung",
          signal: 0.5,
        },
        {
          value: "kaum",
          label: "Kaum Folgen",
          signal: 0,
        },
        ANDERS,
      ],
    },
    painConfirm: {
      id: "fin_pain",
      areaKey: "finanzen",
      role: "painConfirm",
      type: "SINGLE_SELECT",
      text: "Ist der Rechnungs-/Finanzablauf für Sie ein echtes Problem – oder läuft er sauber?",
      options: problemOptionen(),
    },
    priority: {
      id: "fin_prio",
      areaKey: "finanzen",
      role: "priority",
      type: "SINGLE_SELECT",
      text: "Wie wichtig wäre Ihnen eine Verbesserung hier?",
      options: wichtigkeitOptionen(),
    },
  },
  einkauf: {
    screen: [
      {
        id: "eink_s1",
        areaKey: "einkauf",
        role: "screen",
        type: "SINGLE_SELECT",
        text: "Material für einen Auftrag wird benötigt – wie wird der Bedarf erfasst?",
        options: [
          {
            value: "system",
            label: "Automatisch aus dem Auftrag",
            signal: 0,
          },
          {
            value: "liste",
            label: "Über eine Liste / Zettel",
            signal: 0.6,
          },
          {
            value: "zuruf",
            label: "Auf Zuruf / telefonisch",
            signal: 0.9,
          },
          {
            value: "unterschiedlich",
            label: "Unterschiedlich",
            signal: 0.7,
          },
          WEISS_NICHT,
          ANDERS,
        ],
      },
    ],
    reality: {
      id: "eink_r",
      areaKey: "einkauf",
      role: "visibility",
      type: "SINGLE_SELECT",
      text: "Könnten Sie für einen Auftrag sofort sehen, was benötigt, was bestellt und was schon geliefert ist?",
      options: uebersichtOptionen(),
    },
    deep: [
      {
        id: "eink_d_aufwand",
        areaKey: "einkauf",
        role: "discovery",
        type: "MULTI_SELECT",
        text: "Wo entsteht beim Einkauf der meiste manuelle Aufwand?",
        options: [
          {
            value: "bestellung",
            label: "Bestellungen auslösen",
            signal: 0.6,
          },
          {
            value: "preisvergleich",
            label: "Preise vergleichen",
            signal: 0.6,
          },
          {
            value: "ruecksendung",
            label: "Rückgaben / Reklamationen",
            signal: 0.5,
          },
          {
            value: "lager",
            label: "Lagerbestand pflegen",
            signal: 0.6,
          },
          {
            value: "kaum",
            label: "Kaum Aufwand",
            signal: 0,
          },
          WEISS_NICHT,
          ANDERS,
        ],
      },
      {
        id: "eink_d_probleme",
        areaKey: "einkauf",
        role: "discovery",
        type: "SINGLE_SELECT",
        text: "Kommt es vor, dass doppelt bestellt wird, Material zu spät kommt oder auf der Baustelle fehlt?",
        options: haeufigkeitOptionen(),
      },
      mengeFrage("einkauf"),
      zeitFrage("einkauf"),
      wiederkehrendFrage("einkauf"),
    ],
    consequence: {
      id: "eink_c",
      areaKey: "einkauf",
      role: "consequence",
      type: "MULTI_SELECT",
      text: "Was ist die Folge, wenn beim Material etwas schiefläuft?",
      options: [
        {
          value: "stillstand",
          label: "Baustelle steht still",
          signal: 1,
        },
        {
          value: "zweite_fahrt",
          label: "Zweite Fahrt zum Großhandel",
          signal: 0.8,
        },
        {
          value: "marge",
          label: "Schlechtere Preise / Marge",
          signal: 0.6,
        },
        {
          value: "kaum",
          label: "Kaum Folgen",
          signal: 0,
        },
        ANDERS,
      ],
    },
    painConfirm: {
      id: "eink_pain",
      areaKey: "einkauf",
      role: "painConfirm",
      type: "SINGLE_SELECT",
      text: "Ist der Einkauf/Materialfluss für Sie ein echtes Problem – oder gut genug?",
      options: problemOptionen(),
    },
    priority: {
      id: "eink_prio",
      areaKey: "einkauf",
      role: "priority",
      type: "SINGLE_SELECT",
      text: "Wie wichtig wäre Ihnen eine Verbesserung hier?",
      options: wichtigkeitOptionen(),
    },
  },
  personal: {
    screen: [
      {
        id: "pers_s1",
        areaKey: "personal",
        role: "screen",
        type: "MULTI_SELECT",
        text: "Welche Personalthemen verursachen bei Ihnen regelmäßig organisatorische Arbeit?",
        hint: "Nur die gewählten Themen schauen wir uns danach genauer an.",
        options: [
          {
            value: "dienstplan",
            label: "Dienst-/Einsatzplanung",
            signal: 0.7,
          },
          {
            value: "urlaub",
            label: "Urlaub & Abwesenheiten",
            signal: 0.6,
          },
          {
            value: "onboarding",
            label: "Einarbeitung neuer Mitarbeiter",
            signal: 0.7,
          },
          {
            value: "recruiting",
            label: "Recruiting / Bewerbungen",
            signal: 0.7,
          },
          {
            value: "schulung",
            label: "Schulungen & Nachweise",
            signal: 0.6,
          },
          {
            value: "kaum",
            label: "Kaum Aufwand",
            signal: 0,
          },
          WEISS_NICHT,
          ANDERS,
        ],
      },
    ],
    reality: {
      id: "pers_r",
      areaKey: "personal",
      role: "visibility",
      type: "SINGLE_SELECT",
      text: "Könnten Sie diese Personalthemen jederzeit übersichtlich nachvollziehen (wer, wann, welcher Stand)?",
      options: uebersichtOptionen(),
    },
    deep: [
      {
        id: "pers_d_wie",
        areaKey: "personal",
        role: "discovery",
        type: "SINGLE_SELECT",
        text: "Wie werden diese Personalthemen heute organisiert?",
        options: [
          {
            value: "system",
            label: "Über ein System",
            signal: 0,
          },
          {
            value: "excel",
            label: "Excel / Listen",
            signal: 0.6,
          },
          {
            value: "papier",
            label: "Papier / Aushänge",
            signal: 0.7,
          },
          {
            value: "zuruf",
            label: "Auf Zuruf",
            signal: 0.9,
          },
          {
            value: "gf",
            label: "Der Chef macht das nebenbei",
            signal: 0.8,
          },
          WEISS_NICHT,
          ANDERS,
        ],
      },
      mengeFrage("personal"),
      zeitFrage("personal"),
      wiederkehrendFrage("personal"),
    ],
    consequence: {
      id: "pers_c",
      areaKey: "personal",
      role: "consequence",
      type: "MULTI_SELECT",
      text: "Was ist die Folge, wenn hier etwas untergeht?",
      options: [
        {
          value: "fehlplanung",
          label: "Fehlende Leute auf der Baustelle",
          signal: 1,
        },
        {
          value: "unzufrieden",
          label: "Unzufriedene Mitarbeiter",
          signal: 0.7,
        },
        {
          value: "gf_zeit",
          label: "Der Chef verliert viel Zeit",
          signal: 0.7,
        },
        {
          value: "kaum",
          label: "Kaum Folgen",
          signal: 0,
        },
        ANDERS,
      ],
    },
    painConfirm: {
      id: "pers_pain",
      areaKey: "personal",
      role: "painConfirm",
      type: "SINGLE_SELECT",
      text: "Sind die Personalthemen für Sie ein echtes Problem – oder gut genug organisiert?",
      options: problemOptionen(),
    },
    priority: {
      id: "pers_prio",
      areaKey: "personal",
      role: "priority",
      type: "SINGLE_SELECT",
      text: "Wie wichtig wäre Ihnen eine Verbesserung hier?",
      options: wichtigkeitOptionen(),
    },
  },
  steuerung: {
    screen: [
      {
        id: "steu_s1",
        areaKey: "steuerung",
        role: "screen",
        type: "SINGLE_SELECT",
        text: "Wenn Sie morgens wissen wollen, was heute Ihre Aufmerksamkeit braucht – wo schauen Sie nach?",
        options: [
          {
            value: "dashboard",
            label: "Ein zentrales Dashboard",
            signal: 0,
          },
          {
            value: "mehrere",
            label: "In mehreren Systemen",
            signal: 0.7,
          },
          {
            value: "nachfragen",
            label: "Ich frage Leute / telefoniere",
            signal: 0.8,
          },
          {
            value: "gefuehl",
            label: "Nach Gefühl / im Kopf",
            signal: 1,
          },
          WEISS_NICHT,
          ANDERS,
        ],
      },
    ],
    reality: {
      id: "steu_r",
      areaKey: "steuerung",
      role: "visibility",
      type: "MULTI_SELECT",
      text: "Welche dieser Infos könnten Sie in unter 1 Minute beantworten?",
      hint: "Alles, was Sie NICHT schnell beantworten können, ist ein Signal.",
      options: [
        {
          value: "angebote",
          label: "Offene Angebote",
          signal: 0,
        },
        {
          value: "rechnungen",
          label: "Offene Rechnungen",
          signal: 0,
        },
        {
          value: "doku",
          label: "Fehlende Dokumentation",
          signal: 0,
        },
        {
          value: "material",
          label: "Materialengpässe",
          signal: 0,
        },
        {
          value: "keine",
          label: "Keine davon schnell",
          signal: 1,
        },
        WEISS_NICHT,
      ],
    },
    deep: [
      {
        id: "steu_d_zusammen",
        areaKey: "steuerung",
        role: "discovery",
        type: "MULTI_SELECT",
        text: "Was müssen Sie regelmäßig aus mehreren Stellen zusammensuchen?",
        options: [
          {
            value: "umsatz",
            label: "Umsatz / Zahlen",
            signal: 0.6,
          },
          {
            value: "auslastung",
            label: "Auslastung / Kapazität",
            signal: 0.7,
          },
          {
            value: "projekte",
            label: "Projektstatus",
            signal: 0.7,
          },
          {
            value: "offene",
            label: "Offene Posten",
            signal: 0.6,
          },
          {
            value: "kaum",
            label: "Kaum etwas",
            signal: 0,
          },
          ANDERS,
        ],
      },
      {
        id: "steu_d_spaet",
        areaKey: "steuerung",
        role: "discovery",
        type: "SINGLE_SELECT",
        text: "Wie erfahren Sie meistens, dass etwas zu lange liegen geblieben ist?",
        options: [
          {
            value: "system",
            label: "Das System meldet es",
            signal: 0,
          },
          {
            value: "kunde",
            label: "Der Kunde meldet sich",
            signal: 0.8,
          },
          {
            value: "selbst",
            label: "Ich merke es irgendwann selbst",
            signal: 0.7,
          },
          {
            value: "spaet",
            label: "Oft erst, wenn es zu spät ist",
            signal: 1,
          },
          WEISS_NICHT,
          ANDERS,
        ],
      },
      mengeFrage("steuerung"),
      zeitFrage("steuerung"),
      wiederkehrendFrage("steuerung"),
    ],
    consequence: {
      id: "steu_c",
      areaKey: "steuerung",
      role: "consequence",
      type: "SINGLE_SELECT",
      text: "Was ist die größte Folge fehlender Übersicht?",
      options: [
        {
          value: "entscheidung",
          label: "Entscheidungen kommen zu spät",
          signal: 1,
        },
        {
          value: "chancen",
          label: "Chancen werden verpasst",
          signal: 0.8,
        },
        {
          value: "stress",
          label: "Ständiges Reagieren statt Planen",
          signal: 0.7,
        },
        {
          value: "kaum",
          label: "Kaum Folgen",
          signal: 0,
        },
        ANDERS,
      ],
    },
    painConfirm: {
      id: "steu_pain",
      areaKey: "steuerung",
      role: "painConfirm",
      type: "SINGLE_SELECT",
      text: "Ist die fehlende Übersicht für Sie ein echtes Problem – oder haben Sie alles gut im Griff?",
      options: problemOptionen(),
    },
    priority: {
      id: "steu_prio",
      areaKey: "steuerung",
      role: "priority",
      type: "SINGLE_SELECT",
      text: "Wie wichtig wäre Ihnen eine bessere Übersicht?",
      options: wichtigkeitOptionen(),
    },
  },
};

function vertriebNichtGewaehlt(antworten) {
  const rohwert = antworten.q_entry;
  if (rohwert === undefined || rohwert === "" || rohwert === "[]") {
    return false;
  }
  let auswahl = [];
  try {
    const liste = JSON.parse(rohwert);
    if (Array.isArray(liste)) {
      auswahl = liste.map(String);
    }
  } catch {
    auswahl = [String(rohwert)];
  }
  if (auswahl.length === 0) {
    return false;
  }
  const mitBereich = auswahl.filter(
    (item) => EINSTIEG_OPTIONEN.find((item2) => item2.value === item)?.area,
  );
  return (
    mitBereich.length !== 0 &&
    !mitBereich.some(
      (item) =>
        EINSTIEG_OPTIONEN.find((item2) => item2.value === item)?.area ===
        "vertrieb",
    )
  );
}

export const VERTRIEBSFRAGEN = [
  {
    id: "vert_q_angebote",
    areaKey: "vertrieb",
    role: "discovery",
    type: "NUMBER",
    text: "Kurzer Blick auf Ihren Vertrieb: Wie viele Angebote schreiben Sie ungefähr pro Monat?",
    hint: "Optional – hilft, ein realistisches Umsatzszenario zu zeigen.",
    suffix: "/Monat",
    min: 0,
    max: 500,
    optional: true,
    showIf: vertriebNichtGewaehlt,
  },
  {
    id: "vert_q_nachfass_zahl",
    areaKey: "vertrieb",
    role: "discovery",
    type: "NUMBER",
    text: "Wie viele dieser Angebote werden aktuell aktiv nachgefasst?",
    hint: "Grobe Zahl pro Monat reicht.",
    suffix: "/Monat",
    min: 0,
    max: 500,
    optional: true,
    showIf: (e) =>
      vertriebNichtGewaehlt(e) &&
      !!e.vert_q_angebote &&
      e.vert_q_angebote !== "weiss_nicht",
  },
  {
    id: "vert_q_auftragswert",
    areaKey: "vertrieb",
    role: "discovery",
    type: "CURRENCY",
    text: "Was ist der durchschnittliche Wert eines gewonnenen Auftrags?",
    hint: "Grobe Hausnummer reicht.",
    suffix: "€",
    min: 0,
    optional: true,
    showIf: (e) =>
      vertriebNichtGewaehlt(e) &&
      !!e.vert_q_angebote &&
      e.vert_q_angebote !== "weiss_nicht",
  },
];
