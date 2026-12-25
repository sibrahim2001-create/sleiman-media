"use client";

import { useRef, useState } from "react";
import {
  CircleCheck,
  ClipboardList,
  Info,
  LoaderCircle,
  MessageSquare,
  PencilLine,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { trackEvent } from "@/lib/tracking";

const NICHT_ANGEGEBEN = "nicht angegeben";

const SZENARIEN = [
  {
    id: "sicherung",
    title: "Dringende Reparaturanfrage",
    text: "Hallo, bei uns in der Küche fliegt seit heute immer wieder die Sicherung raus. Wir wohnen in Fürstenwalde. Könnte sich das diese Woche jemand ansehen? Viele Grüße, Herr Müller",
  },
  {
    id: "wallbox",
    title: "Neues Installationsprojekt",
    text: "Guten Tag, wir möchten an unserem Einfamilienhaus eine Wallbox installieren lassen. Ein Stellplatz ist direkt neben dem Haus vorhanden. Können Sie uns sagen, was Sie dafür benötigen und wann ein Termin möglich wäre?",
  },
  {
    id: "modernisierung",
    title: "Beratungsanfrage Modernisierung",
    text: "Hallo, wir renovieren ein älteres Haus und möchten einen Teil der Haustechnik erneuern lassen. Es geht um mehrere Räume. Einen genauen Umfang haben wir noch nicht. Können Sie uns dazu beraten?",
  },
];

const VORBEREITETE_ERGEBNISSE = {
  sicherung: {
    kundenname: "Herr Müller",
    telefon: NICHT_ANGEGEBEN,
    email: NICHT_ANGEGEBEN,
    adresse: NICHT_ANGEGEBEN,
    ort: "Fürstenwalde",
    gewerk: "Handwerk",
    kategorie: "Störung / Reparatur",
    anliegen: "Sicherung in der Küche löst seit heute wiederholt aus.",
    terminwunsch: "diese Woche",
    dringlichkeit: {
      stufe: "erhöht",
      begruendung:
        "Eine wiederholt auslösende Sicherung kann auf ein sicherheitsrelevantes Problem hindeuten. Technische Prüfung erforderlich.",
    },
    vorhandene_informationen: [
      "Ort: Fürstenwalde",
      "Betroffener Bereich: Küche",
      "Beginn: seit heute",
      "Terminwunsch: diese Woche",
    ],
    fehlende_informationen: [
      "Telefonnummer",
      "E-Mail-Adresse",
      "Genaue Adresse",
      "Betroffene Geräte / angeschlossene Verbraucher",
      "Fotos des Sicherungskastens",
    ],
    empfohlener_naechster_schritt:
      "Rückfrage zu Erreichbarkeit und genauer Adresse senden, anschließend kurzfristigen Prüftermin anbieten.",
    status: "Neu – Rückfrage nötig",
    zustaendige_rolle: "Büro / Disposition",
    wiedervorlage: "innerhalb von 24 Stunden",
    rueckfrageentwurf:
      "Guten Tag Herr Müller,\n\nvielen Dank für Ihre Nachricht. Damit wir einen Termin in dieser Woche einplanen können, benötigen wir noch einige Angaben:\n\n• Ihre vollständige Adresse in Fürstenwalde\n• Eine Telefonnummer, unter der wir Sie erreichen\n• Welche Geräte sind in der Küche angeschlossen, wenn die Sicherung auslöst?\n• Nach Möglichkeit ein Foto des Sicherungskastens\n\nSobald uns diese Angaben vorliegen, schlagen wir Ihnen kurzfristig einen Prüftermin vor.\n\nFreundliche Grüße",
    sicherheitshinweis:
      "Wiederholt auslösende Sicherungen können ein Hinweis auf einen Defekt sein. Eine verbindliche Ferndiagnose ist nicht möglich – eine Prüfung vor Ort ist erforderlich.",
  },
  wallbox: {
    kundenname: NICHT_ANGEGEBEN,
    telefon: NICHT_ANGEGEBEN,
    email: NICHT_ANGEGEBEN,
    adresse: NICHT_ANGEGEBEN,
    ort: NICHT_ANGEGEBEN,
    gewerk: "Handwerk",
    kategorie: "Installation / Neuanlage",
    anliegen:
      "Installation einer Wallbox an einem Einfamilienhaus. Ein Stellplatz direkt neben dem Haus ist vorhanden.",
    terminwunsch: "Terminmöglichkeit erfragt",
    dringlichkeit: {
      stufe: "normal",
      begruendung: "Planbares Installationsvorhaben ohne akute Störung.",
    },
    vorhandene_informationen: [
      "Vorhaben: Wallbox-Installation",
      "Objekt: Einfamilienhaus",
      "Stellplatz direkt neben dem Haus vorhanden",
    ],
    fehlende_informationen: [
      "Name",
      "Telefonnummer",
      "E-Mail-Adresse",
      "Adresse / Ort",
      "Gewünschte Ladeleistung (z. B. 11 kW)",
      "Entfernung Zählerschrank zum Stellplatz",
      "Fotos von Zählerschrank und Stellplatz",
    ],
    empfohlener_naechster_schritt:
      "Rückfrage mit den für ein Wallbox-Angebot nötigen Angaben senden, anschließend Vor-Ort-Termin oder Angebot vorbereiten.",
    status: "Neu – Rückfrage nötig",
    zustaendige_rolle: "Büro / Angebotserstellung",
    wiedervorlage: "innerhalb von 2 Werktagen",
    rueckfrageentwurf:
      "Guten Tag,\n\nvielen Dank für Ihre Anfrage zur Wallbox-Installation. Damit wir Ihnen eine passende Einschätzung und einen Termin anbieten können, benötigen wir noch folgende Angaben:\n\n• Ihr Name sowie Adresse und Telefonnummer\n• Gewünschte Ladeleistung (z. B. 11 kW)\n• Ungefähre Entfernung vom Zählerschrank zum Stellplatz\n• Nach Möglichkeit Fotos von Zählerschrank und Stellplatz\n\nMit diesen Informationen können wir das weitere Vorgehen konkret mit Ihnen abstimmen.\n\nFreundliche Grüße",
    sicherheitshinweis:
      "Für ein belastbares Angebot ist eine Prüfung der Anschlusssituation vor Ort erforderlich. Angaben aus der Ferne ersetzen keine technische Prüfung.",
  },
  modernisierung: {
    kundenname: NICHT_ANGEGEBEN,
    telefon: NICHT_ANGEGEBEN,
    email: NICHT_ANGEGEBEN,
    adresse: NICHT_ANGEGEBEN,
    ort: NICHT_ANGEGEBEN,
    gewerk: "Handwerk",
    kategorie: "Modernisierung / Sanierung",
    anliegen:
      "Teilerneuerung der Haustechnik in einem älteren Haus. Es geht um mehrere Räume, der genaue Umfang ist noch offen. Beratung gewünscht.",
    terminwunsch: "Beratung gewünscht",
    dringlichkeit: {
      stufe: "normal",
      begruendung:
        "Beratungsanfrage im Rahmen einer Renovierung ohne akute Störung.",
    },
    vorhandene_informationen: [
      "Vorhaben: Teilerneuerung der Haustechnik",
      "Objekt: älteres Haus in Renovierung",
      "Umfang: mehrere Räume",
      "Beratung gewünscht",
    ],
    fehlende_informationen: [
      "Name",
      "Telefonnummer",
      "E-Mail-Adresse",
      "Adresse / Ort",
      "Anzahl und Art der Räume",
      "Zeitrahmen der Renovierung",
      "Vorhandene Grundrisse oder Fotos",
    ],
    empfohlener_naechster_schritt:
      "Unverbindliches Beratungsgespräch anbieten und Rückfrage zu Objekt, Umfang und Zeitrahmen senden.",
    status: "Neu – Rückfrage nötig",
    zustaendige_rolle: "Büro / Beratung",
    wiedervorlage: "innerhalb von 2 Werktagen",
    rueckfrageentwurf:
      "Guten Tag,\n\nvielen Dank für Ihre Anfrage zur Erneuerung Ihrer Haustechnik. Gerne beraten wir Sie dazu. Damit wir uns ein erstes Bild machen können, wären folgende Angaben hilfreich:\n\n• Ihr Name sowie Adresse und Telefonnummer\n• Um welche und wie viele Räume geht es ungefähr?\n• In welchem Zeitrahmen ist die Renovierung geplant?\n• Falls vorhanden: Grundrisse oder Fotos der betroffenen Bereiche\n\nGerne vereinbaren wir anschließend ein unverbindliches Beratungsgespräch.\n\nFreundliche Grüße",
    sicherheitshinweis:
      "Der genaue Umfang einer Modernisierung lässt sich erst nach einer Vor-Ort-Begehung verbindlich einschätzen.",
  },
};

// Die Demo läuft ohne KI. Nur unveränderte Beispieltexte haben ein Ergebnis.
function findeBeispiel(text) {
  return SZENARIEN.find((szenario) => szenario.text === text.trim()) ?? null;
}

const HINWEIS_BEISPIEL =
  "Dies ist ein vorbereiteter Beispielablauf zur Veranschaulichung. Alle Felder bleiben frei bearbeitbar.";
const HINWEIS_BEISPIEL_ZUSATZ =
  "Diese Demo arbeitet ohne KI. Das Ergebnis wurde vorab aus dem Beispieltext abgeleitet.";
const HINWEIS_EIGENER_TEXT =
  "Diese Demo wertet nur die drei unveränderten Beispielanfragen aus. Ihr eigener Text wurde nicht analysiert und nicht übertragen. Bitte wählen Sie eines der Beispiele.";

const ANALYSE_SCHRITTE = [
  "Anfrage wird analysiert",
  "Informationen werden strukturiert",
  "Fehlende Angaben werden erkannt",
  "Nächster Schritt wird vorbereitet",
];

const FORTSCHRITT = ["Szenario", "Analyse", "Ergebnis", "Rückfrage", "Vorgang"];

function Field({ label, missing, children }) {
  return (
    <label className="block">
      <span
        className={`mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] ${missing ? "text-[#F59E0B]" : "text-[#6B7280]"}`}
      >
        {label}
      </span>
      {children}
    </label>
  );
}

function TextField({ label, value, onChange, missing }) {
  const istLeer = !value || value === NICHT_ANGEGEBEN;
  return (
    <Field label={label} missing={missing && istLeer}>
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full rounded-lg border-0 bg-[#050B14]/70 px-3 py-2.5 text-sm text-[#F8FAFC] ring-1 outline-none transition-colors placeholder:text-[#6B7280] focus:ring-2 ${missing && istLeer ? "ring-[#F59E0B]/40 focus:ring-[#F59E0B]/70" : "ring-white/10 focus:ring-primary/70"} ${istLeer ? "text-[#94A3B8] italic" : ""}`}
      />
    </Field>
  );
}

function TextAreaField({ label, value, onChange, rows = 3 }) {
  return (
    <Field label={label}>
      <textarea
        value={value}
        rows={rows}
        onChange={(event) => onChange(event.target.value)}
        className="w-full resize-y rounded-lg border-0 bg-[#050B14]/70 px-3 py-2.5 text-sm leading-relaxed text-[#F8FAFC] ring-1 ring-white/10 outline-none transition-colors placeholder:text-[#6B7280] focus:ring-2 focus:ring-primary/70"
      />
    </Field>
  );
}

function ListField({ label, items, onChange, tone = "default" }) {
  const istHinweis = tone === "amber";
  return (
    <Field
      label={`${label} (${items.filter((item) => item.trim()).length})`}
      missing={istHinweis}
    >
      <textarea
        value={items.join("\n")}
        rows={Math.max(3, items.length + 1)}
        onChange={(event) => onChange(event.target.value.split("\n"))}
        placeholder="Ein Punkt pro Zeile"
        className={`w-full resize-y rounded-lg border-0 bg-[#050B14]/70 px-3 py-2.5 text-sm leading-relaxed text-[#F8FAFC] ring-1 outline-none transition-colors placeholder:text-[#6B7280] focus:ring-2 ${istHinweis ? "ring-[#F59E0B]/40 focus:ring-[#F59E0B]/70" : "ring-white/10 focus:ring-primary/70"}`}
      />
    </Field>
  );
}

export function AnfrageAgentDemo() {
  const [phase, setPhase] = useState("select");
  const [szenarioId, setSzenarioId] = useState(null);
  const [text, setText] = useState("");
  const [ergebnis, setErgebnis] = useState(null);
  const [hinweis, setHinweis] = useState("");
  const [schritt, setSchritt] = useState(0);
  const [zurFreigabe, setZurFreigabe] = useState(false);
  const [entwurfOffen, setEntwurfOffen] = useState(false);
  const gestartetRef = useRef(false);
  const entwurfRef = useRef(null);
  const ergebnisRef = useRef(null);
  const szenarioWaehlen = (id) => {
    const szenario = SZENARIEN.find((item) => item.id === id);
    if (szenario) {
      setSzenarioId(id);
      setText(szenario.text);
      setHinweis("");
      if (!gestartetRef.current) {
        gestartetRef.current = true;
        trackEvent("demo_start", { landing_page: "anfrage-agent-demo" });
      }
    }
  };
  const textAendern = (neuerText) => {
    setText(neuerText);
    setHinweis("");
  };
  const feldAendern = (feld, wert) => {
    setErgebnis((aktuell) =>
      aktuell
        ? {
            ...aktuell,
            [feld]: wert,
          }
        : aktuell,
    );
  };
  const dringlichkeitAendern = (feld, wert) => {
    setErgebnis((aktuell) =>
      aktuell
        ? {
            ...aktuell,
            dringlichkeit: {
              ...aktuell.dringlichkeit,
              [feld]: wert,
            },
          }
        : aktuell,
    );
  };
  const analysieren = async () => {
    if (text.trim().length < 15) {
      return;
    }
    const beispiel = findeBeispiel(text);
    if (!beispiel) {
      setHinweis(HINWEIS_EIGENER_TEXT);
      return;
    }
    setPhase("analyzing");
    setHinweis("");
    setZurFreigabe(false);
    setEntwurfOffen(false);
    for (let i = 0; i < ANALYSE_SCHRITTE.length; i++) {
      setSchritt(i);
      await new Promise((resolve) => setTimeout(resolve, 400));
    }
    setErgebnis({ ...VORBEREITETE_ERGEBNISSE[beispiel.id] });
    setPhase("done");
    setTimeout(() => {
      ergebnisRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 60);
  };
  const fortschritt = phase === "select" ? 0 : phase === "analyzing" ? 1 : 4;
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
      <div className="mb-10 flex flex-wrap items-center gap-x-3 gap-y-2">
        {FORTSCHRITT.map((item, index) => {
          const t = index <= fortschritt;
          return (
            <div key={item} className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ring-1 transition-colors ${t ? "bg-primary/20 text-primary ring-primary/40" : "bg-white/5 text-[#6B7280] ring-white/10"}`}
                >
                  {index + 1}
                </span>
                <span
                  className={`text-xs font-medium ${t ? "text-[#F8FAFC]" : "text-[#6B7280]"}`}
                >
                  {item}
                </span>
              </div>
              {index < FORTSCHRITT.length - 1 ? (
                <span
                  className="hidden h-px w-6 bg-white/10 sm:block"
                  aria-hidden
                />
              ) : null}
            </div>
          );
        })}
      </div>
      {phase !== "done" ? (
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <div>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              1 · Szenario auswählen
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
              Wählen Sie eine beispielhafte Kundenanfrage. Sie können den Text
              anschließend frei bearbeiten.
            </p>
            <div className="mt-5 grid gap-3">
              {SZENARIEN.map((item) => {
                const i = item.id === szenarioId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => szenarioWaehlen(item.id)}
                    disabled={phase === "analyzing"}
                    className={`group rounded-xl p-4 text-left ring-1 transition-all disabled:opacity-60 ${i ? "bg-primary/10 ring-primary/50" : "bg-[#0B1F3A]/50 ring-white/8 hover:ring-primary/30"}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-[#F8FAFC]">
                        {item.title}
                      </span>
                      <span
                        className={`flex h-5 w-5 flex-none items-center justify-center rounded-full ring-1 ${i ? "bg-primary text-white ring-primary" : "ring-white/20"}`}
                      >
                        {i ? <CircleCheck className="h-3.5 w-3.5" /> : null}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#94A3B8]">
                      {item.text}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="rounded-2xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/8">
            <div className="flex items-center gap-2 text-[#6B7280]">
              <MessageSquare className="h-4 w-4" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                Eingehende Anfrage · unstrukturiert
              </span>
            </div>
            <textarea
              value={text}
              onChange={(event) => textAendern(event.target.value)}
              maxLength={1200}
              disabled={phase === "analyzing"}
              placeholder={
                szenarioId
                  ? ""
                  : "Wählen Sie links ein Szenario – oder schreiben Sie hier eine beispielhafte Anfrage."
              }
              rows={9}
              className="mt-3 w-full resize-y rounded-xl border-0 bg-[#050B14]/70 px-4 py-3 text-sm leading-relaxed text-[#F8FAFC] ring-1 ring-white/10 outline-none transition-colors placeholder:text-[#6B7280] focus:ring-2 focus:ring-primary/70 disabled:opacity-70"
            />
            <div className="mt-2 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-[#6B7280]">
                <Info className="h-3.5 w-3.5" />
                Bitte verwenden Sie in dieser öffentlichen Demo keine echten
                personenbezogenen Kundendaten.
              </span>
              <span
                className={`flex-none tabular-nums ${text.length >= 1200 ? "text-[#F59E0B]" : "text-[#6B7280]"}`}
              >
                {text.length}/{1200}
              </span>
            </div>
            <div className="mt-5">
              {phase === "analyzing" ? (
                <div className="rounded-xl bg-[#22D3EE]/[0.06] px-4 py-4 ring-1 ring-[#22D3EE]/25">
                  <div className="mb-3 flex items-center gap-2 text-[#22D3EE]">
                    <LoaderCircle className="h-4 w-4 flex-none animate-spin" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                      Das Kommunikationssystem strukturiert die Nachricht
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {ANALYSE_SCHRITTE.map((item, index) => {
                      const t = index < schritt;
                      const i = index === schritt;
                      return (
                        <li key={item} className="flex items-center gap-2.5">
                          <span
                            className={`flex h-5 w-5 flex-none items-center justify-center rounded-full ring-1 transition-colors ${t ? "bg-[#10B981]/15 text-[#10B981] ring-[#10B981]/40" : i ? "bg-[#22D3EE]/15 text-[#22D3EE] ring-[#22D3EE]/40" : "bg-white/5 text-[#6B7280] ring-white/10"}`}
                          >
                            {t ? (
                              <CircleCheck className="h-3 w-3" />
                            ) : i ? (
                              <LoaderCircle className="h-3 w-3 animate-spin" />
                            ) : (
                              <span className="h-1.5 w-1.5 rounded-full bg-current" />
                            )}
                          </span>
                          <span
                            className={`text-sm transition-colors ${t ? "text-[#94A3B8]" : i ? "font-medium text-[#F8FAFC]" : "text-[#6B7280]"}`}
                          >
                            {item}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={analysieren}
                  disabled={text.trim().length < 15}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-white shadow-[0_0_45px_-12px_rgba(30,136,255,0.8)] transition-all hover:bg-[#3b97ff] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
                >
                  <Sparkles className="h-4 w-4" />
                  Anfrage analysieren
                </button>
              )}
              {text.trim().length > 0 && text.trim().length < 15 ? (
                <p className="mt-2 text-xs text-[#6B7280]">
                  Bitte geben Sie eine etwas ausführlichere Anfrage ein.
                </p>
              ) : null}
              {hinweis ? (
                <p
                  role="status"
                  className="mt-3 flex items-start gap-2 rounded-xl bg-[#F59E0B]/10 px-4 py-3 text-sm leading-relaxed text-[#F8FAFC] ring-1 ring-[#F59E0B]/25"
                >
                  <Info className="mt-0.5 h-4 w-4 flex-none text-[#F59E0B]" />
                  {hinweis}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
      {phase === "done" && ergebnis ? (
        <div ref={ergebnisRef} className="scroll-mt-28">
          <div className="mb-6 flex items-start gap-3 rounded-xl bg-[#22D3EE]/[0.06] px-4 py-3.5 ring-1 ring-[#22D3EE]/25">
            <Info className="mt-0.5 h-4 w-4 flex-none text-[#22D3EE]" />
            <div>
              <p className="text-sm font-medium text-[#F8FAFC]">
                {HINWEIS_BEISPIEL}
              </p>
              <p className="mt-0.5 text-xs text-[#94A3B8]">
                {HINWEIS_BEISPIEL_ZUSATZ}
              </p>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div className="rounded-2xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/8 lg:sticky lg:top-24">
              <div className="flex items-center gap-2 text-[#6B7280]">
                <MessageSquare className="h-4 w-4" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                  Ursprüngliche Anfrage
                </span>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[#CBD5E1]">
                {text}
              </p>
              <button
                type="button"
                onClick={() => {
                  setPhase("select");
                  setErgebnis(null);
                  setZurFreigabe(false);
                  setEntwurfOffen(false);
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#CBD5E1] ring-1 ring-white/10 transition-colors hover:text-white hover:ring-primary/30"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Neue Analyse
              </button>
            </div>
            <div className="rounded-2xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/8">
              <div className="flex items-center gap-2 text-primary">
                <ClipboardList className="h-4 w-4" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                  2 · Strukturierter Vorgang · bearbeitbar
                </span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <TextField
                  label="Kundenname"
                  value={ergebnis.kundenname}
                  onChange={(event) => feldAendern("kundenname", event)}
                  missing
                />
                <TextField
                  label="Telefon"
                  value={ergebnis.telefon}
                  onChange={(event) => feldAendern("telefon", event)}
                  missing
                />
                <TextField
                  label="E-Mail"
                  value={ergebnis.email}
                  onChange={(event) => feldAendern("email", event)}
                  missing
                />
                <TextField
                  label="Ort"
                  value={ergebnis.ort}
                  onChange={(event) => feldAendern("ort", event)}
                  missing
                />
                <div className="sm:col-span-2">
                  <TextField
                    label="Adresse"
                    value={ergebnis.adresse}
                    onChange={(event) => feldAendern("adresse", event)}
                    missing
                  />
                </div>
                <TextField
                  label="Gewerk"
                  value={ergebnis.gewerk}
                  onChange={(event) => feldAendern("gewerk", event)}
                />
                <TextField
                  label="Kategorie"
                  value={ergebnis.kategorie}
                  onChange={(event) => feldAendern("kategorie", event)}
                />
                <div className="sm:col-span-2">
                  <TextAreaField
                    label="Anliegen"
                    value={ergebnis.anliegen}
                    onChange={(event) => feldAendern("anliegen", event)}
                    rows={2}
                  />
                </div>
                <TextField
                  label="Terminwunsch"
                  value={ergebnis.terminwunsch}
                  onChange={(event) => feldAendern("terminwunsch", event)}
                />
                <Field label="Dringlichkeit">
                  <select
                    value={ergebnis.dringlichkeit.stufe}
                    onChange={(event) =>
                      dringlichkeitAendern("stufe", event.target.value)
                    }
                    className="w-full rounded-lg border-0 bg-[#050B14]/70 px-3 py-2.5 text-sm text-[#F8FAFC] ring-1 ring-white/10 outline-none transition-colors focus:ring-2 focus:ring-primary/70"
                  >
                    <option value="normal">normal</option>
                    <option value="erhöht">erhöht</option>
                    <option value="hoch">hoch</option>
                  </select>
                </Field>
                <div className="sm:col-span-2">
                  <TextAreaField
                    label="Begründung der Dringlichkeit"
                    value={ergebnis.dringlichkeit.begruendung}
                    onChange={(event) =>
                      dringlichkeitAendern("begruendung", event)
                    }
                    rows={2}
                  />
                </div>
                <div className="sm:col-span-2">
                  <ListField
                    label="Vorhandene Informationen"
                    items={ergebnis.vorhandene_informationen}
                    onChange={(event) =>
                      feldAendern("vorhandene_informationen", event)
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <ListField
                    label="Fehlende Informationen"
                    items={ergebnis.fehlende_informationen}
                    onChange={(event) =>
                      feldAendern("fehlende_informationen", event)
                    }
                    tone="amber"
                  />
                </div>
                <div className="sm:col-span-2">
                  <TextAreaField
                    label="Empfohlener nächster Schritt"
                    value={ergebnis.empfohlener_naechster_schritt}
                    onChange={(event) =>
                      feldAendern("empfohlener_naechster_schritt", event)
                    }
                    rows={2}
                  />
                </div>
              </div>
              {ergebnis.sicherheitshinweis ? (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#050B14]/60 px-4 py-3 ring-1 ring-white/8">
                  <ShieldCheck className="mt-0.5 h-4 w-4 flex-none text-[#22D3EE]" />
                  <p className="text-xs leading-relaxed text-[#94A3B8]">
                    <span className="font-semibold text-[#CBD5E1]">
                      Sicherheitshinweis:{" "}
                    </span>
                    {ergebnis.sicherheitshinweis}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:items-start">
            <div className="rounded-2xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-primary">
                  <Send className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                    3 · Rückfrageentwurf
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B]/12 px-3 py-1 text-[11px] font-semibold text-[#F59E0B] ring-1 ring-[#F59E0B]/25">
                  <PencilLine className="h-3 w-3" />
                  Entwurf – noch nicht versendet
                </span>
              </div>
              <textarea
                ref={entwurfRef}
                value={ergebnis.rueckfrageentwurf}
                readOnly={!entwurfOffen}
                onChange={(event) =>
                  feldAendern("rueckfrageentwurf", event.target.value)
                }
                rows={12}
                className={`mt-4 w-full resize-y rounded-xl border-0 px-4 py-3 text-sm leading-relaxed text-[#F8FAFC] ring-1 outline-none transition-colors ${entwurfOffen ? "bg-[#050B14]/70 ring-primary/40 focus:ring-2 focus:ring-primary/70" : "bg-[#050B14]/40 ring-white/8"}`}
              />
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setEntwurfOffen((e) => {
                      const n = !e;
                      if (n) {
                        setTimeout(() => {
                          entwurfRef.current?.focus();
                        }, 30);
                      }
                      return n;
                    });
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-[#CBD5E1] ring-1 ring-white/10 transition-colors hover:text-white hover:ring-primary/30"
                >
                  <PencilLine className="h-4 w-4" />
                  {entwurfOffen ? "Bearbeitung beenden" : "Entwurf bearbeiten"}
                </button>
                <button
                  type="button"
                  onClick={() => setZurFreigabe((e) => !e)}
                  className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${zurFreigabe ? "bg-[#10B981]/15 text-[#10B981] ring-1 ring-[#10B981]/40" : "bg-primary/12 text-primary ring-1 ring-primary/30 hover:bg-primary/20"}`}
                >
                  <CircleCheck className="h-4 w-4" />
                  {zurFreigabe
                    ? "Zur Freigabe markiert"
                    : "Zur Freigabe markieren"}
                </button>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#6B7280]">
                Dieser Entwurf wird in der Demo nicht versendet. Der Versand
                erfolgt erst nach menschlicher Freigabe.
              </p>
            </div>
            <div className="rounded-2xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/8">
              <div className="flex items-center gap-2 text-primary">
                <ClipboardList className="h-4 w-4" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                  4 · Vorgangsvorschau
                </span>
              </div>
              <dl className="mt-5 divide-y divide-white/5">
                <SummaryRow label="Status" value={ergebnis.status} />
                <SummaryRow
                  label="Priorität"
                  value={ergebnis.dringlichkeit.stufe}
                  tone={
                    ergebnis.dringlichkeit.stufe === "hoch"
                      ? "red"
                      : ergebnis.dringlichkeit.stufe === "erhöht"
                        ? "amber"
                        : "default"
                  }
                />
                <SummaryRow
                  label="Zuständig"
                  value={ergebnis.zustaendige_rolle}
                />
                <SummaryRow
                  label="Nächster Schritt"
                  value={ergebnis.empfohlener_naechster_schritt}
                />
                <SummaryRow
                  label="Wiedervorlage"
                  value={ergebnis.wiedervorlage}
                />
                <SummaryRow
                  label="Versand"
                  value={
                    zurFreigabe
                      ? "Zur Freigabe markiert – wartet auf menschliche Freigabe"
                      : "Wartet auf menschliche Freigabe"
                  }
                  tone="cyan"
                />
              </dl>
              <div className="mt-6 rounded-xl bg-[#050B14]/60 p-4 ring-1 ring-primary/15">
                <p className="text-sm leading-relaxed text-[#CBD5E1]">
                  Aus einer unstrukturierten Nachricht wurde ein bearbeitbarer
                  Vorgang mit klaren fehlenden Angaben, Priorität und
                  vorbereitetem nächsten Schritt.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function SummaryRow({ label, value, tone = "default" }) {
  return (
    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <dt className="flex-none font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280]">
        {label}
      </dt>
      <dd
        className={`text-sm font-medium sm:text-right ${tone === "red" ? "text-[#F87171]" : tone === "amber" ? "text-[#F59E0B]" : tone === "cyan" ? "text-[#22D3EE]" : "text-[#F8FAFC]"}`}
      >
        {value}
      </dd>
    </div>
  );
}
