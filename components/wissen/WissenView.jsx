"use client";

import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, User } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { trackCtaClick } from "@/lib/tracking";

const WISSEN_FRAGEN = [
  {
    id: "was-ist-ki-agent",
    q: "Was ist ein KI-System für KMU?",
    a: "Ein KI-System für KMU ist ein digitaler Assistent für einen konkreten, wiederkehrenden Büroablauf. Es erfasst Informationen, strukturiert sie und bereitet den nächsten Schritt vor – die Entscheidung und Freigabe bleiben beim Menschen.",
    points: [
      "Zuständig für genau einen Ablauf (z. B. Anfragen oder Nachfassen), nicht für alles gleichzeitig.",
      "Bereitet vor statt zu entscheiden: Vorschläge und Entwürfe, keine automatischen Aktionen.",
      "Ersetzt keine Fachkraft, sondern nimmt wiederkehrende Büroarbeit ab.",
      "Grundprinzip: KI bereitet vor. Der Mensch gibt frei.",
    ],
  },
  {
    id: "was-macht-anfrage-agent",
    q: "Was macht das Kommunikationssystem?",
    a: "Das Kommunikationssystem nimmt eingehende Kundenanfragen kanalübergreifend auf und macht daraus einen strukturierten, bearbeitbaren Vorgang. Es erkennt fehlende Angaben und bereitet den nächsten Schritt vor – ohne etwas automatisch zu versenden.",
    points: [
      "Erfasst Anfragen aus E-Mail, Formular und weitergeleiteten Nachrichten.",
      "Extrahiert Kunde, Anliegen, Ort und Dringlichkeit.",
      "Markiert fehlende Angaben und bereitet bei Bedarf eine Rückfrage vor.",
      "Legt einen priorisierten Vorgang zur Freigabe vor.",
    ],
  },
  {
    id: "wie-funktioniert-prozessanalyse",
    q: "Wie funktioniert die Prozessanalyse?",
    a: "Die kostenlose Prozessanalyse stellt in etwa 3 bis 5 Minuten Fragen zu acht Bereichen Ihres Betriebs, bewertet jeden Bereich mit einem Engpass-Score von 0 bis 100 und leitet daraus eine ehrliche Systemempfehlung samt Pilotprojekt ab. Das Ergebnis erscheint sofort.",
    points: [
      "Fragen zu acht Bereichen: Kommunikation, Aufträge, Dokumentation, Finanzen, Einkauf, Personal und mehr.",
      "Engpass-Scoring (0–100) für acht Bereiche.",
      "Manueller Aufwand als Zeitspanne, Entlastungspotenzial konservativ geschätzt.",
      "Ergebnis sofort sichtbar, Kontaktdaten optional.",
    ],
  },
  {
    id: "was-kostet-ki-agent",
    q: "Was kostet ein KI-System für KMU?",
    a: "Die Kosten hängen vom konkreten System und vom Umfang ab und werden individuell besprochen – belastbare Pauschalpreise nennen wir bewusst nicht, um keine falschen Erwartungen zu wecken. Der Einstieg über die kostenlose Prozessanalyse und ein überschaubares Pilotprojekt ist unverbindlich.",
    points: [
      "Prozessanalyse: kostenlos und unverbindlich.",
      "Pilotprojekt: bewusst klein gehalten, um den Nutzen zu prüfen.",
      "Preis richtet sich nach System, Umfang und Anbindung – individuell.",
      "Keine erfundenen Pauschalpreise; die Basis ist Ihr tatsächlicher Bedarf.",
    ],
  },
  {
    id: "wie-läuft-pilotprojekt-ab",
    q: "Wie läuft ein Pilotprojekt ab?",
    a: "Ein Pilotprojekt setzt ein einzelnes System am größten Engpass in einem klar abgegrenzten Rahmen ein – typisch über 6 bis 8 Wochen. Ziel, Aufgaben und Erfolgskriterien werden vorab festgelegt, damit der Nutzen überprüfbar ist.",
    points: [
      "Fokus auf ein System und einen Engpass.",
      "Typische Dauer: 6 bis 8 Wochen.",
      "Klare Erfolgskriterien statt vager Versprechen.",
      "Kein vollständiger Systemumbau, keine automatischen Entscheidungen.",
    ],
  },
  {
    id: "was-bei-fehlenden-angaben",
    q: "Was passiert bei fehlenden Angaben?",
    a: "Fehlende Angaben werden sichtbar markiert – das System erfindet keine Werte. Auf Wunsch bereitet er eine kurze Rückfrage an den Kunden vor, damit der Vorgang sauber vervollständigt werden kann.",
    points: [
      "Keine erfundenen oder angenommenen Werte.",
      "Fehlende Felder werden klar gekennzeichnet.",
      "Bei Bedarf wird eine Rückfrage vorbereitet.",
      "Die Kontrolle über die Nachfrage bleibt bei Ihnen.",
    ],
  },
  {
    id: "ersetzt-agent-bürokraft",
    q: "Ersetzt das System eine Bürokraft?",
    a: "Nein. Ein KI-System ersetzt keine Bürokraft, sondern entlastet sie von wiederkehrender Vorarbeit. Fachliche Einschätzung, Kundenkontakt und alle Freigaben bleiben bei den Mitarbeitenden.",
    points: [
      "Übernimmt wiederkehrende Vorarbeit, keine Entscheidungen.",
      "Schafft Zeit für Aufgaben, die Menschen besser können.",
      "Kundenkontakt und Fachurteil bleiben beim Team.",
      "Jede Ausgabe wird von einem Menschen freigegeben.",
    ],
  },
  {
    id: "welche-systeme-anbindbar",
    q: "Welche Systeme können angebunden werden?",
    a: "Angebunden werden können gängige Werkzeuge aus dem Betriebsalltag – vom E-Mail-Postfach über Branchensoftware bis zu CRM und Kalender. Ein vollständiger Systemwechsel ist nicht nötig; das System fügt sich in bestehende Abläufe ein.",
    points: [
      "E-Mail-Postfach und Kontaktformular.",
      "Gängige Handwerker- und Branchensoftware.",
      "CRM- und Angebotssysteme.",
      "Kalender – ohne kompletten Systemwechsel.",
    ],
  },
  {
    id: "wie-menschliche-freigabe",
    q: "Wie funktioniert die menschliche Freigabe?",
    a: "Das System legt seine Vorbereitung – etwa einen strukturierten Vorgang oder einen Nachricht-Entwurf – dem Team vor. Erst nach Prüfung und ausdrücklicher Freigabe wird etwas versendet oder weiterverarbeitet. Ohne Freigabe passiert nichts.",
    points: [
      "Das System erstellt nur Vorschläge und Entwürfe.",
      "Ihr Team prüft, ändert bei Bedarf und gibt frei.",
      "Erst nach Freigabe erfolgt Versand oder Weiterverarbeitung.",
      "Keine automatischen Entscheidungen ohne Ihr Zutun.",
    ],
  },
  {
    id: "wie-einsparpotenzial-berechnet",
    q: "Wie wird das Einsparpotenzial berechnet?",
    a: "Aus Ihren Angaben – etwa Anfragen pro Monat und Zeit pro Vorgang – wird der manuelle Aufwand als Spanne geschätzt und mit konservativen Entlastungsannahmen je Bereich kombiniert. Das Ergebnis ist ein Schätzwert zur Orientierung, keine Garantie.",
    points: [
      "Grundlage sind ausschließlich Ihre eigenen Angaben.",
      "Aufwand und Potenzial werden als Spanne dargestellt.",
      "Entlastungsannahmen sind bewusst konservativ.",
      "Die Berechnungsgrundlagen sind in der Auswertung einsehbar.",
    ],
  },
  {
    id: "welche-agenten-nicht-empfohlen",
    q: "Welche Systeme werden aktuell nicht empfohlen?",
    a: "Das hängt vom Betrieb ab: Ein System wird nicht empfohlen, wenn der zugehörige Aufwand zu gering ist oder die nötige Datengrundlage fehlt. Häufig sind das – je nach Situation – das Auftragssystem, das Dokumentationssystem, das Personalsystem oder das Finanzsystem. Nicht empfohlene Systeme werden in der Analyse immer mit Begründung genannt.",
    points: [
      "Auftragssystem: oft erst nach einem erfolgreichen Anfrage-Piloten sinnvoll.",
      "Dokumentationssystem: nur bei ausreichend wöchentlichem Doku-Aufwand.",
      "Personalsystem: nur bei relevantem Planungsaufwand.",
      "Finanzsystem: nur bei ausreichendem Rechnungsvolumen.",
    ],
  },
  {
    id: "datenschutz-und-kontrolle",
    q: "Wie werden Datenschutz und Kontrolle behandelt?",
    a: "Datenschutz und Kontrolle stehen an erster Stelle: Es werden nur die Daten verarbeitet, die für den jeweiligen Ablauf nötig sind, und jede relevante Aktion wird durch einen Menschen freigegeben. Der Betrieb behält die Hoheit über seine Daten und Entscheidungen.",
    points: [
      "Datensparsamkeit: nur, was für den Ablauf nötig ist.",
      "Menschliche Freigabe vor jeder Ausgabe.",
      "Keine automatischen Entscheidungen ohne Kontrolle.",
      "Transparenz über Abläufe und Grundlagen.",
    ],
  },
];

export function WissenView() {
  return (
    <>
      <section className="relative overflow-hidden pt-28 pb-12 sm:pt-36 sm:pb-16">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 0%, rgba(30,136,255,0.14) 0%, rgba(5,11,20,0) 70%)",
          }}
        />
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <Breadcrumbs
            items={[
              {
                name: "Start",
                path: "/",
              },
              {
                name: "Wissen",
                path: "/wissen",
              },
            ]}
          />
          <div className="mt-6 max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-primary ring-1 ring-primary/20">
              Wissen · KI-Systeme im Handwerk
            </span>
            <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl md:text-5xl">
              KI-Systeme für KMU und Handwerksbetriebe: die wichtigsten Fragen,
              klar beantwortet
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              Verständliche Antworten für Handwerksbetriebe und KMU: Was ein
              KI-System leistet, wie die Prozessanalyse funktioniert, was es
              kostet und wo die Grenzen liegen. Grundprinzip: KI bereitet vor,
              der Mensch gibt frei.
            </p>
            <div className="mt-8">
              <Link
                href="/analyse"
                onClick={() => trackCtaClick("wissen", "hero")}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_-8px_rgba(30,136,255,0.7)] transition-all hover:bg-[#3b97ff]"
              >
                Kostenlose Prozessanalyse starten
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="relative py-6">
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
          <div className="rounded-2xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/6">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#6B7280]">
              Auf dieser Seite
            </h2>
            <ol className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {WISSEN_FRAGEN.map((item, index) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex gap-2 text-sm leading-snug text-[#CBD5E1] transition-colors hover:text-primary"
                  >
                    <span className="text-[#6B7280]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item.q}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="relative py-8">
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
          <div className="space-y-5">
            {WISSEN_FRAGEN.map((item, index) => (
              <article
                key={item.id}
                id={item.id}
                className="scroll-mt-28 rounded-2xl bg-[#0B1F3A]/45 p-6 ring-1 ring-white/6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/12 font-display text-sm font-bold text-primary ring-1 ring-primary/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-xl font-bold leading-snug tracking-tight text-[#F8FAFC] sm:text-2xl">
                    {item.q}
                  </h2>
                </div>
                <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
                  {item.a}
                </p>
                {item.points && item.points.length ? (
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2.5 rounded-xl bg-[#050B14]/50 p-3 text-sm leading-relaxed text-[#CBD5E1] ring-1 ring-white/5"
                      >
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#10B981]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="relative py-10">
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
          <div className="rounded-3xl bg-[#0B1F3A]/50 p-8 ring-1 ring-white/6 sm:p-10">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/12 text-primary ring-1 ring-primary/25">
                <User className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-base font-bold text-[#F8FAFC]">
                  Ibrahim Sleiman
                </p>
                <p className="text-xs text-[#94A3B8]">
                  Gründer, Sleiman Systems
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[#CBD5E1]">
              Die Inhalte auf dieser Seite basieren auf der praktischen Arbeit
              von Sleiman Systems mit Handwerksbetrieben – mit besonderem Fokus
              auf Handwerksbetriebe. Jede Empfehlung entsteht aus einer
              konkreten Prozessanalyse des einzelnen Betriebs, nicht aus
              pauschalen Versprechen. Zahlen und Beispiele sind bewusst als
              Orientierung gekennzeichnet und keine garantierten Ergebnisse.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#22D3EE]" />
                KI bereitet vor · Mensch gibt frei
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#22D3EE]" />
                Keine Ranking- oder Ergebnisgarantien
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="relative py-14 sm:py-20">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1F3A] to-[#050B14] p-10 ring-1 ring-primary/20 sm:p-14">
            <div
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(50% 60% at 80% 0%, rgba(30,136,255,0.18) 0%, rgba(5,11,20,0) 70%)",
              }}
            />
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                Welches System lohnt sich für Ihren Betrieb?
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#CBD5E1]">
                Die kostenlose Prozessanalyse zeigt Ihren größten Engpass und
                empfiehlt – ehrlich und unverbindlich – höchstens einen primären
                und ein ergänzendes System.
              </p>
              <div className="mt-8 flex justify-center">
                <Link
                  href="/analyse"
                  onClick={() => trackCtaClick("wissen", "cta_band")}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-4 text-base font-semibold text-white shadow-[0_0_40px_-8px_rgba(30,136,255,0.8)] transition-all hover:bg-[#3b97ff]"
                >
                  Prozessanalyse starten
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
