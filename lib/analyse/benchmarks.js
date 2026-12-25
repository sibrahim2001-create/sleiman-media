const BENCHMARK_STAND = "2026-09-01";

const BENCHMARKS = [
  {
    benchmark_id: "BENCH_KFW_2025_ADMIN",
    system_id: "cross",
    process_area: "Administrative Gesamtlast im KMU (Buero/Verwaltung)",
    metric_name: "Administrativer Zeitaufwand pro Monat",
    metric_value: 32,
    metric_range_low: 15,
    metric_range_high: 32,
    unit: "h/month",
    source_organization: "KfW Research",
    source_title: "KfW Research Nr. 495 (KMU-Panel)",
    publication_year: 2025,
    sample_size: "ca. 10.000 KMU",
    country_or_region: "DE",
    industry: "cross_industry",
    company_size: "kmu",
    methodology_type: "representative_panel",
    evidence_level: 3,
    vendor_affiliated: false,
    directly_applicable: false,
    allowed_usage: ["context_only"],
    prohibited_usage: [
      "Nicht als Sleiman-Einsparung darstellen.",
      "Nicht auf einen einzelnen Prozess herunterrechnen.",
    ],
    notes:
      "Median liegt niedriger (<=15 h/Monat); 32 h ist der Durchschnitt, entspricht ca. 6,9 % der Arbeitszeit. Nur allgemeiner KMU-Kontext Deutschland.",
    source_url: null,
    last_verified_at: BENCHMARK_STAND,
    active: true,
  },
  {
    benchmark_id: "BENCH_ZDH_2023_BUREAUCRACY",
    system_id: "doku",
    process_area: "Buerokratie- und Dokumentationslast im Handwerk",
    metric_name: "Anteil Betriebe mit gestiegener Buerokratie / Doku-Last",
    metric_value: 74,
    metric_range_low: 54,
    metric_range_high: 74,
    unit: "%",
    source_organization: "ZDH (Zentralverband des Deutschen Handwerks)",
    source_title: "ZDH-Umfrage Buerokratiebelastung",
    publication_year: 2023,
    sample_size: "53 Handwerkskammern",
    country_or_region: "DE",
    industry: "handwerk",
    company_size: "kmu",
    methodology_type: "survey",
    evidence_level: 3,
    vendor_affiliated: false,
    directly_applicable: false,
    allowed_usage: ["context_only"],
    prohibited_usage: [
      "Keine Zeitersparnis-Prognose ableiten.",
      "Belegt Problemprävalenz, nicht Wirkung einer Loesung.",
    ],
    notes:
      "74 % der Betriebe berichten gestiegene Buerokratie; 54 % nennen konkret hoehere Dokumentationslast. Belegt, dass das Problem verbreitet ist.",
    source_url: null,
    last_verified_at: BENCHMARK_STAND,
    active: true,
  },
  {
    benchmark_id: "BENCH_MCKINSEY_KNOWLEDGE_WORK",
    system_id: "kommunikation",
    process_area:
      "Buero-/Wissensarbeit: E-Mail, Suche, Informationsbeschaffung",
    metric_name: "Zeitanteil E-Mail / Suche und Automatisierungspotenzial",
    metric_value: null,
    metric_range_low: 25,
    metric_range_high: 35,
    unit: "%",
    source_organization: "McKinsey Global Institute",
    source_title:
      "The social economy: Unlocking value and productivity through social technologies",
    publication_year: 2012,
    sample_size: null,
    country_or_region: "global",
    industry: "cross_industry",
    company_size: "mixed",
    methodology_type: "research_case",
    evidence_level: 4,
    vendor_affiliated: false,
    directly_applicable: false,
    allowed_usage: ["context_only", "matching_subprocess"],
    prohibited_usage: [
      "Nicht als „Sie sparen 25 % Buerozeit“ darstellen.",
      "Potenzial ist Forschungskontext, keine Einzelfall-Prognose.",
    ],
    notes:
      "ca. 28 % der Arbeitszeit auf E-Mail, 19-20 % auf Informationssuche; 25-35 % Automatisierungs-/Effizienzpotenzial in Wissensarbeit.",
    source_url: null,
    last_verified_at: BENCHMARK_STAND,
    active: true,
  },
  {
    benchmark_id: "BENCH_MCKINSEY_SCHEDULING_2022",
    system_id: "auftraege",
    process_area: "Einsatz-/Terminplanung (Field Service Scheduling)",
    metric_name: "Produktivitaets- und Delay-Effekte durch smarte Planung",
    metric_value: null,
    metric_range_low: 10,
    metric_range_high: 30,
    unit: "%",
    source_organization: "McKinsey",
    source_title: "Smart Scheduling (Utility-Pilot)",
    publication_year: 2022,
    sample_size: "Utility-Pilot",
    country_or_region: "global",
    industry: "cross_industry",
    company_size: "mixed",
    methodology_type: "research_case",
    evidence_level: 4,
    vendor_affiliated: false,
    directly_applicable: false,
    allowed_usage: ["proof_of_possibility", "context_only"],
    prohibited_usage: [
      "Keine automatische Stundeneinsparung ableiten.",
      "Pilot in anderer Branche - nur als externes Praxisbeispiel.",
    ],
    notes:
      "+10-20 % Planer-Produktivitaet, +20-30 % Field-Produktivitaet, -67 % Delays im Pilot. Externes Praxisbeispiel.",
    source_url: null,
    last_verified_at: BENCHMARK_STAND,
    active: true,
  },
  {
    benchmark_id: "BENCH_IW_ERECHNUNG_2025",
    system_id: "finanzen",
    process_area:
      "Verarbeitung von Eingangsrechnungen (Papier/PDF vs. E-Rechnung)",
    metric_name: "Bearbeitungsaufwand Eingangsrechnung",
    metric_value: null,
    metric_range_low: null,
    metric_range_high: null,
    unit: "min/invoice",
    source_organization: "IW Consult",
    source_title: "E-Rechnung / Rechnungsverarbeitung",
    publication_year: 2025,
    sample_size: null,
    country_or_region: "DE",
    industry: "cross_industry",
    company_size: "kmu",
    methodology_type: "benchmark_dataset",
    evidence_level: 3,
    vendor_affiliated: false,
    directly_applicable: false,
    allowed_usage: ["matching_subprocess", "context_only"],
    prohibited_usage: [
      "Nicht auf Rechnungserstellung oder Mahnwesen anwenden.",
      "Gilt nur fuer die Verarbeitung eingehender Rechnungen.",
    ],
    notes:
      "Strukturierte E-Rechnung spart gegenueber Papier rund ein Drittel des Aufwands; gegenueber PDF rund 1 Minute pro Rechnung. Nur Eingangsrechnungs-Verarbeitung.",
    source_url: null,
    last_verified_at: BENCHMARK_STAND,
    active: true,
  },
  {
    benchmark_id: "BENCH_APQC_PO_2026",
    system_id: "einkauf",
    process_area: "Beschaffung: Kosten pro Bestellung (Purchase Order)",
    metric_name: "Kosten pro PO",
    metric_value: null,
    metric_range_low: 14,
    metric_range_high: 54,
    unit: "USD/PO",
    source_organization: "APQC",
    source_title: "Procurement Benchmarks",
    publication_year: 2026,
    sample_size: null,
    country_or_region: "US",
    industry: "cross_industry",
    company_size: "mixed",
    methodology_type: "benchmark_dataset",
    evidence_level: 3,
    vendor_affiliated: false,
    directly_applicable: false,
    allowed_usage: ["context_only"],
    prohibited_usage: [
      "Keine Euro-Kundeneinsparung ableiten.",
      "US-Datensatz, andere Kostenstruktur - nur Effizienzspanne/Kontext.",
    ],
    notes:
      "Kosten pro Bestellung ca. 14 bis ueber 54 USD (grosse Spanne je nach Reifegrad).",
    source_url: null,
    last_verified_at: BENCHMARK_STAND,
    active: true,
  },
  {
    benchmark_id: "BENCH_HAUFE_HR_2026",
    system_id: "personal",
    process_area: "HR-/Personaladministration (manuelle Prozesse)",
    metric_name: "Anteil manueller HR-Prozesse / erwartete Ersparnis",
    metric_value: 78,
    metric_range_low: null,
    metric_range_high: null,
    unit: "%",
    source_organization: "Haufe",
    source_title: "HR-Studie (Befragung Fachkraefte)",
    publication_year: 2026,
    sample_size: "106 Fachkraefte",
    country_or_region: "DE",
    industry: "cross_industry",
    company_size: "mixed",
    methodology_type: "survey",
    evidence_level: 3,
    vendor_affiliated: false,
    directly_applicable: false,
    allowed_usage: ["context_only"],
    prohibited_usage: [
      "Die ~45 % Ersparnis ist eine ERWARTUNG der Befragten, kein gemessener Effekt.",
      "Nicht als erzielbare Einsparung darstellen.",
    ],
    notes:
      "78 % der HR-Prozesse laufen manuell; Befragte erwarten ca. 45 % Ersparnis durch Automatisierung (Erwartungswert).",
    source_url: null,
    last_verified_at: BENCHMARK_STAND,
    active: true,
  },
  {
    benchmark_id: "BENCH_BELKINS_FOLLOWUP_2026",
    system_id: "vertrieb",
    process_area: "B2B Follow-up / wiederholter Kontakt",
    metric_name: "Antwortanteil aus Follow-up-Schritten 2-6",
    metric_value: 58.6,
    metric_range_low: null,
    metric_range_high: null,
    unit: "%",
    source_organization: "Belkins",
    source_title: "Outbound-/Follow-up-Analyse",
    publication_year: 2026,
    sample_size: "7,5 Mio. E-Mails",
    country_or_region: "US",
    industry: "cross_industry",
    company_size: "mixed",
    methodology_type: "benchmark_dataset",
    evidence_level: 5,
    vendor_affiliated: false,
    directly_applicable: false,
    allowed_usage: ["context_only", "proof_of_possibility"],
    prohibited_usage: [
      "58,6 % ist KEIN Angebots-Uplift und KEINE Abschlusssteigerung.",
      "Nur Beleg, dass wiederholter Kontakt zaehlt.",
    ],
    notes:
      "Follow-up-Schritte 2-6 erzeugen 58,6 % der Antworten. Belegt nur: wiederholter Kontakt ist relevant.",
    source_url: null,
    last_verified_at: BENCHMARK_STAND,
    active: true,
  },
  {
    benchmark_id: "CASE_MONDAY_KC_PETROLEUM",
    system_id: "cross",
    process_area: "Bau/Construction SMB: Reporting & Verwaltung",
    metric_name: "Eingesparte Verwaltungszeit / Reporting-Verkuerzung",
    metric_value: null,
    metric_range_low: null,
    metric_range_high: null,
    unit: "h/month",
    source_organization: "monday.com",
    source_title: "Case Study: KC Petroleum",
    publication_year: 2024,
    sample_size: "1 Kunde",
    country_or_region: "US",
    industry: "construction",
    company_size: "smb",
    methodology_type: "vendor_case_study",
    evidence_level: 5,
    vendor_affiliated: true,
    directly_applicable: false,
    allowed_usage: ["proof_of_possibility"],
    prohibited_usage: [
      "Nicht als „Handwerker spart typischerweise 25 h“ verallgemeinern.",
      "Einzelfall eines Anbieters, nicht uebertragbar.",
    ],
    notes:
      "25+ h/Monat eingespart; Reporting von 15 auf 5-10 h/Woche; 18-facher ROI (Anbieterangabe). Praxisbeispiel Construction/SMB.",
    source_url: null,
    last_verified_at: BENCHMARK_STAND,
    active: true,
  },
  {
    benchmark_id: "CASE_MONDAY_BLACK_MOUNTAIN",
    system_id: "vertrieb",
    process_area: "Professional Services SMB: Vertrieb/Sales-Admin",
    metric_name: "Conversion-Steigerung / eingesparte Sales-Admin-Zeit",
    metric_value: 15,
    metric_range_low: null,
    metric_range_high: null,
    unit: "%",
    source_organization: "monday.com",
    source_title: "Case Study: Black Mountain",
    publication_year: 2024,
    sample_size: "1 Kunde",
    country_or_region: "US",
    industry: "professional_services",
    company_size: "smb",
    methodology_type: "vendor_case_study",
    evidence_level: 5,
    vendor_affiliated: true,
    directly_applicable: false,
    allowed_usage: ["proof_of_possibility"],
    prohibited_usage: [
      "Nicht als „Sie erhalten +15 % Conversion“ darstellen.",
      "Einzelfall eines Anbieters.",
    ],
    notes:
      "+15 % Conversion; 10+ h/Monat weniger Sales-Admin (Anbieterangabe). Praxisbeispiel.",
    source_url: null,
    last_verified_at: BENCHMARK_STAND,
    active: true,
  },
  {
    benchmark_id: "CASE_MONDAY_LUXIE",
    system_id: "steuerung",
    process_area: "Tech SMB: Projektkapazitaet & Steuerung",
    metric_name: "Zusaetzliche Projektkapazitaet / Umsatzeffekt",
    metric_value: 30,
    metric_range_low: null,
    metric_range_high: null,
    unit: "%",
    source_organization: "monday.com",
    source_title: "Case Study: Luxie",
    publication_year: 2024,
    sample_size: "1 Kunde",
    country_or_region: "US",
    industry: "tech",
    company_size: "smb",
    methodology_type: "vendor_case_study",
    evidence_level: 5,
    vendor_affiliated: true,
    directly_applicable: false,
    allowed_usage: ["proof_of_possibility"],
    prohibited_usage: [
      "Nicht als „monday bringt 30 % Kapazitaet“ darstellen.",
      "Proof of Possibility, kein Versprechen.",
    ],
    notes:
      "+30 % Projektkapazitaet; +7 % Umsatz in Q1 (Anbieterangabe). Proof of Possibility.",
    source_url: null,
    last_verified_at: BENCHMARK_STAND,
    active: true,
  },
  {
    benchmark_id: "CASE_MONDAY_BROTHER",
    system_id: "cross",
    process_area: "Enterprise: Verwaltung, Kommunikation, Recruiting",
    metric_name:
      "Eingesparte Stunden/Jahr, weniger Mails, kuerzerer Recruiting-Zyklus",
    metric_value: 1513,
    metric_range_low: null,
    metric_range_high: null,
    unit: "h/year",
    source_organization: "monday.com",
    source_title: "Case Study: Brother",
    publication_year: 2024,
    sample_size: "1 Kunde (Enterprise)",
    country_or_region: "global",
    industry: "cross_industry",
    company_size: "enterprise",
    methodology_type: "vendor_case_study",
    evidence_level: 5,
    vendor_affiliated: true,
    directly_applicable: false,
    allowed_usage: ["proof_of_possibility"],
    prohibited_usage: [
      "Nicht auf KMU/Handwerk uebertragen (Enterprise-Fall).",
      "Einzelfall eines Anbieters.",
    ],
    notes:
      "1.513 h/Jahr eingespart; -50 % Mails; -40 % Recruiting-Zyklus (Anbieterangabe, Enterprise).",
    source_url: null,
    last_verified_at: BENCHMARK_STAND,
    active: true,
  },
];

function alsFaktor(wert) {
  return wert === true ? 1 : wert === false ? 0 : wert;
}

function bewerteBranche(benchmark, kontext) {
  if (!kontext.industry) {
    return 0.5;
  }
  if (benchmark.industry === kontext.industry) {
    return 1;
  }
  if (benchmark.industry === "cross_industry") {
    return 0.5;
  }
  const verwandt = new Set(["handwerk", "construction"]);
  return verwandt.has(benchmark.industry) && verwandt.has(kontext.industry)
    ? 0.5
    : 0;
}

function bewerteGroesse(benchmark, kontext) {
  if (!kontext.companySize) {
    return 0.5;
  }
  if (benchmark.company_size === kontext.companySize) {
    return 1;
  }
  if (benchmark.company_size === "mixed") {
    return 0.5;
  }
  const verwandt = new Set(["kmu", "smb"]);
  return verwandt.has(benchmark.company_size) &&
    verwandt.has(kontext.companySize)
    ? 0.5
    : 0;
}

function bewerteLand(benchmark, kontext) {
  const land = kontext.country || "DE";
  return benchmark.country_or_region === land
    ? 1
    : benchmark.country_or_region === "global"
      ? 0.5
      : 0;
}

function bewerteVergleich(benchmark, kontext) {
  const processMatch =
    benchmark.system_id === kontext.area
      ? (kontext.subprocess &&
          benchmark.process_area
            .toLowerCase()
            .includes(kontext.subprocess.toLowerCase()),
        1)
      : benchmark.system_id === "cross"
        ? 0.5
        : 0;
  return {
    score:
      Math.round(
        1000 *
          (0.3 * alsFaktor(processMatch) +
            0.15 * alsFaktor(bewerteBranche(benchmark, kontext)) +
            0.15 * alsFaktor(bewerteGroesse(benchmark, kontext)) +
            0.1 * alsFaktor(bewerteLand(benchmark, kontext)) +
            0.1 *
              alsFaktor(
                kontext.technologyRelevant && benchmark.vendor_affiliated
                  ? 1
                  : 0.5,
              ) +
            0.1 *
              alsFaktor(
                kontext.metricRelevant === true
                  ? 1
                  : kontext.metricRelevant === false
                    ? 0
                    : 0.5,
              ) +
            0.1 *
              alsFaktor(
                benchmark.evidence_level <= 3
                  ? 1
                  : benchmark.evidence_level === 4
                    ? 0.5
                    : 0,
              )),
      ) / 1000,
    processMatch,
  };
}

export function findeVergleichswert(kontext) {
  const treffer = [];
  for (const benchmark of BENCHMARKS.filter((item) => item.active)) {
    const { score, processMatch } = bewerteVergleich(benchmark, kontext);
    if (score >= 0.55 && processMatch > 0) {
      treffer.push({
        entry: benchmark,
        score,
        confidence:
          benchmark.evidence_level <= 3 &&
          benchmark.directly_applicable &&
          processMatch === 1
            ? "HIGH"
            : benchmark.vendor_affiliated
              ? "MEDIUM"
              : benchmark.allowed_usage.includes("context_only") &&
                  !benchmark.allowed_usage.includes("roi_calc") &&
                  processMatch < 1
                ? "CONTEXT_ONLY"
                : "LOW",
        processMatch,
      });
    }
  }
  return treffer.length === 0
    ? null
    : (treffer.sort((links, rechts) =>
        rechts.score !== links.score
          ? rechts.score - links.score
          : links.entry.evidence_level - rechts.entry.evidence_level,
      ),
      treffer[0]);
}

export function vergleichbarkeitText(stufe) {
  switch (stufe) {
    case "HIGH":
      return "Gut vergleichbar";
    case "MEDIUM":
      return "Praxisbeispiel (aehnliche Branche/Groesse)";
    case "LOW":
      return "Nur grober Anhaltspunkt";
    case "CONTEXT_ONLY":
      return "Allgemeiner Kontext";
  }
}
