"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Archive,
  ArrowRight,
  Award,
  BadgeCheck,
  Bell,
  Boxes,
  CalendarClock,
  ChartColumn,
  CircleAlert,
  CircleCheck,
  ClipboardList,
  Clock,
  Download,
  Euro,
  FileText,
  Filter,
  Flag,
  FolderOpen,
  GitBranch,
  Image,
  Inbox,
  LayoutDashboard,
  LayoutTemplate,
  ListChecks,
  MessageSquare,
  Package,
  Receipt,
  Scale,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  TriangleAlert,
  Truck,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const SYSTEME = [
  {
    nr: "01",
    icon: MessageSquare,
    name: "Kunden, Kommunikation & Service",
    nutzen:
      "Alle Anfragen aus Telefon, E‑Mail und Web an einem Ort – strukturiert, priorisiert und zur Antwort vorbereitet.",
    text: "text-blue-400",
    ring: "bg-blue-500/15 ring-blue-500/25",
    problem:
      "Anfragen verteilen sich über Telefon, E‑Mail und Zettel. Wichtiges geht unter, Antworten dauern zu lange.",
    funktionen: [
      {
        icon: Inbox,
        label: "Kanäle bündeln",
      },
      {
        icon: ListChecks,
        label: "Anfragen strukturieren",
      },
      {
        icon: Flag,
        label: "Priorität erkennen",
      },
      {
        icon: MessageSquare,
        label: "Antwort-Entwurf",
      },
      {
        icon: Clock,
        label: "Wiedervorlage",
      },
    ],
    beispiel: [
      "Kunde schreibt per E‑Mail",
      "System strukturiert & priorisiert",
      "Antwort-Entwurf liegt bereit",
      "Mitarbeiter prüft & sendet",
    ],
    freigabe:
      "Jede Antwort wird von einem Menschen geprüft, bevor sie rausgeht.",
    vorteile: [
      "Schnellere Reaktion",
      "Keine vergessenen Anfragen",
      "Spürbare Entlastung im Büro",
    ],
    demoHref: "/anfrage-agent-demo",
    demoLabel: "Live-Demo ansehen",
  },
  {
    nr: "02",
    icon: TrendingUp,
    name: "Marketing, Vertrieb & Angebote",
    nutzen:
      "Aus Interessenten werden Aufträge – Angebote vorbereitet, Nachfassen erinnert, nichts bleibt liegen.",
    text: "text-cyan-400",
    ring: "bg-cyan-500/15 ring-cyan-500/25",
    problem:
      "Angebote entstehen zu spät, Nachfassen wird vergessen. Interessenten springen ab, bevor es zum Auftrag kommt.",
    funktionen: [
      {
        icon: FileText,
        label: "Angebote vorbereiten",
      },
      {
        icon: Bell,
        label: "Nachfass-Erinnerung",
      },
      {
        icon: LayoutTemplate,
        label: "Textbausteine",
      },
      {
        icon: Filter,
        label: "Lead-Qualifizierung",
      },
      {
        icon: GitBranch,
        label: "Pipeline-Übersicht",
      },
    ],
    beispiel: [
      "Anfrage kommt rein",
      "Angebotsentwurf vorbereitet",
      "Mitarbeiter gibt frei",
      "Automatisches Nachfassen",
    ],
    freigabe: "Preise und Angebote gehen erst nach Freigabe an den Kunden.",
    vorteile: [
      "Mehr Angebote in kürzerer Zeit",
      "Höhere Abschlussquote",
      "Klare Vertriebsübersicht",
    ],
    demoHref: "/analyse",
    demoLabel: "Kostenlose Prozessanalyse starten",
  },
  {
    nr: "03",
    icon: ClipboardList,
    name: "Aufträge, Einsätze, Projekte & Service",
    nutzen:
      "Termine, Teams und Material für jeden Einsatz koordiniert – vom Auftrag bis zum abgeschlossenen Projekt.",
    text: "text-violet-400",
    ring: "bg-violet-500/15 ring-violet-500/25",
    problem:
      "Einsätze überschneiden sich, Material fehlt vor Ort, der Status ist unklar. Planung kostet täglich Zeit.",
    funktionen: [
      {
        icon: CalendarClock,
        label: "Terminplanung",
      },
      {
        icon: Users,
        label: "Team-Zuordnung",
      },
      {
        icon: ListChecks,
        label: "Checklisten",
      },
      {
        icon: Package,
        label: "Materialbedarf",
      },
      {
        icon: Activity,
        label: "Status-Übersicht",
      },
    ],
    beispiel: [
      "Auftrag bestätigt",
      "Termin & Team geplant",
      "Material vorgemerkt",
      "Einsatz dokumentiert",
    ],
    freigabe: "Einsatzpläne werden vor der Freigabe geprüft und bestätigt.",
    vorteile: [
      "Weniger Leerfahrten",
      "Bessere Auslastung",
      "Klarer Projektüberblick",
    ],
    demoHref: "/analyse",
    demoLabel: "Kostenlose Prozessanalyse starten",
  },
  {
    nr: "04",
    icon: FolderOpen,
    name: "Dokumentation, Wissen, Verträge & Qualität",
    nutzen:
      "Fotos, Berichte und Verträge automatisch zugeordnet und wiederfindbar – Wissen bleibt im Betrieb.",
    text: "text-emerald-400",
    ring: "bg-emerald-500/15 ring-emerald-500/25",
    problem:
      "Fotos liegen auf Handys, Verträge in Ordnern, Wissen nur in Köpfen. Suchen kostet Zeit, Nachweise fehlen.",
    funktionen: [
      {
        icon: Image,
        label: "Fotos zuordnen",
      },
      {
        icon: FileText,
        label: "Berichte erstellen",
      },
      {
        icon: Archive,
        label: "Vertragsarchiv",
      },
      {
        icon: Search,
        label: "Volltextsuche",
      },
      {
        icon: BadgeCheck,
        label: "Qualitätsnachweise",
      },
    ],
    beispiel: [
      "Foto vom Einsatz hochgeladen",
      "System ordnet dem Projekt zu",
      "Bericht vorbereitet",
      "Mitarbeiter prüft & archiviert",
    ],
    freigabe: "Dokumente werden vor der Ablage geprüft und freigegeben.",
    vorteile: [
      "Nichts geht verloren",
      "Schnelle Nachweise",
      "Wissen bleibt erhalten",
    ],
    demoHref: "/analyse",
    demoLabel: "Kostenlose Prozessanalyse starten",
  },
  {
    nr: "05",
    icon: Euro,
    name: "Finanzen, Buchhaltung & Verwaltung",
    nutzen:
      "Rechnungen vorbereitet, offene Posten im Blick, Zahlungen nachverfolgt – die Verwaltung läuft im Hintergrund mit.",
    text: "text-amber-400",
    ring: "bg-amber-500/15 ring-amber-500/25",
    problem:
      "Rechnungen gehen spät raus, offene Posten geraten aus dem Blick. Der Überblick über die Liquidität fehlt.",
    funktionen: [
      {
        icon: Receipt,
        label: "Rechnungen vorbereiten",
      },
      {
        icon: Wallet,
        label: "Zahlungsstatus",
      },
      {
        icon: Bell,
        label: "Zahlungserinnerung",
      },
      {
        icon: ListChecks,
        label: "Offene Posten",
      },
      {
        icon: Download,
        label: "Export",
      },
    ],
    beispiel: [
      "Auftrag abgeschlossen",
      "Rechnungsentwurf erstellt",
      "Mitarbeiter gibt frei",
      "Zahlungseingang verfolgt",
    ],
    freigabe: "Rechnungen gehen erst nach menschlicher Freigabe an den Kunden.",
    vorteile: [
      "Schnellerer Zahlungseingang",
      "Weniger Zahlungsausfälle",
      "Klare Finanzübersicht",
    ],
    demoHref: "/analyse",
    demoLabel: "Kostenlose Prozessanalyse starten",
  },
  {
    nr: "06",
    icon: Package,
    name: "Einkauf, Material, Lager & Lieferanten",
    nutzen:
      "Materialbedarf früh erkannt, Bestellungen vorbereitet, Bestände und Lieferanten im Überblick.",
    text: "text-rose-400",
    ring: "bg-rose-500/15 ring-rose-500/25",
    problem:
      "Material fehlt im entscheidenden Moment oder liegt zu viel auf Lager. Preise und Lieferanten sind unübersichtlich.",
    funktionen: [
      {
        icon: TrendingUp,
        label: "Bedarf erkennen",
      },
      {
        icon: ShoppingCart,
        label: "Bestellvorschläge",
      },
      {
        icon: Boxes,
        label: "Bestandsübersicht",
      },
      {
        icon: Truck,
        label: "Lieferanten",
      },
      {
        icon: Scale,
        label: "Preisvergleich",
      },
    ],
    beispiel: [
      "Bestand sinkt",
      "Bestellvorschlag vorbereitet",
      "Mitarbeiter gibt frei",
      "Lieferung eingebucht",
    ],
    freigabe: "Bestellungen werden vor dem Absenden geprüft und freigegeben.",
    vorteile: [
      "Weniger Engpässe",
      "Weniger Kapitalbindung",
      "Bessere Konditionen",
    ],
    demoHref: "/analyse",
    demoLabel: "Kostenlose Prozessanalyse starten",
  },
  {
    nr: "07",
    icon: Users,
    name: "Personal, Recruiting & Mitarbeiterentwicklung",
    nutzen:
      "Bewerbungen, Einsätze und Qualifikationen organisiert – von der Einstellung bis zur Weiterentwicklung.",
    text: "text-sky-400",
    ring: "bg-sky-500/15 ring-sky-500/25",
    problem:
      "Bewerbungen bleiben liegen, Qualifikationen sind unklar, Onboarding ist jedes Mal Handarbeit.",
    funktionen: [
      {
        icon: UserPlus,
        label: "Bewerbermanagement",
      },
      {
        icon: CalendarClock,
        label: "Dienstpläne",
      },
      {
        icon: Award,
        label: "Qualifikationen",
      },
      {
        icon: ListChecks,
        label: "Onboarding",
      },
      {
        icon: Bell,
        label: "Fristen-Erinnerung",
      },
    ],
    beispiel: [
      "Bewerbung geht ein",
      "System sortiert & terminiert",
      "Mitarbeiter prüft",
      "Onboarding vorbereitet",
    ],
    freigabe: "Personalentscheidungen trifft immer ein Mensch.",
    vorteile: [
      "Schnellere Besetzung",
      "Klare Qualifikationsübersicht",
      "Strukturiertes Onboarding",
    ],
    demoHref: "/analyse",
    demoLabel: "Kostenlose Prozessanalyse starten",
  },
  {
    nr: "08",
    icon: LayoutDashboard,
    name: "Unternehmenssteuerung, Analyse, Sicherheit & Compliance",
    nutzen:
      "Alle Kennzahlen, Fristen und Zugriffsrechte an einem Ort – die Grundlage für sichere Entscheidungen.",
    text: "text-indigo-400",
    ring: "bg-indigo-500/15 ring-indigo-500/25",
    problem:
      "Zahlen liegen verteilt, Engpässe fallen zu spät auf, Fristen und Zugriffsrechte sind schwer im Blick.",
    funktionen: [
      {
        icon: ChartColumn,
        label: "KPI-Dashboard",
      },
      {
        icon: TriangleAlert,
        label: "Engpass-Warnung",
      },
      {
        icon: CalendarClock,
        label: "Fristen",
      },
      {
        icon: ShieldCheck,
        label: "Zugriffsrechte",
      },
      {
        icon: FileText,
        label: "Berichte",
      },
    ],
    beispiel: [
      "Daten laufen zusammen",
      "System erkennt Engpass",
      "Warnung ans Management",
      "Mensch entscheidet",
    ],
    freigabe:
      "Auswertungen unterstützen – Entscheidungen trifft die Geschäftsführung.",
    vorteile: [
      "Frühzeitige Warnungen",
      "Fundierte Entscheidungen",
      "Mehr Sicherheit & Kontrolle",
    ],
    demoHref: "/analyse",
    demoLabel: "Kostenlose Prozessanalyse starten",
  },
];

function SystemDetails({ system, onClose }) {
  return (
    <motion.div
      key={system.nr}
      initial={{
        opacity: 0,
        y: 16,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: 12,
      }}
      transition={{
        duration: 0.35,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="relative overflow-hidden rounded-3xl border border-primary/20 bg-[#0B1F3A]/80 p-6 shadow-xl shadow-primary/5 sm:p-8"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="flex items-start gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 ${system.ring}`}
        >
          <system.icon className={`h-6 w-6 ${system.text}`} />
        </div>
        <div className="flex-1 min-w-0">
          <span className="font-mono text-[11px] font-bold text-white/25">
            System {system.nr}
          </span>
          <h3 className="font-display text-lg font-bold leading-tight text-[#F8FAFC] sm:text-xl">
            {system.name}
          </h3>
        </div>
        <button
          onClick={onClose}
          aria-label="Schließen"
          className="shrink-0 rounded-lg p-1.5 text-white/40 ring-1 ring-white/10 transition-colors hover:bg-white/5 hover:text-white/80"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-white/[0.02] p-5 ring-1 ring-white/[0.06]">
          <div className="flex items-center gap-2 text-rose-300/90">
            <CircleAlert className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Typisches Problem
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
            {system.problem}
          </p>
        </div>
        <div className="rounded-2xl bg-white/[0.02] p-5 ring-1 ring-white/[0.06]">
          <div className="flex items-center gap-2 text-emerald-300/90">
            <Sparkles className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Möglicher Nutzen
            </span>
          </div>
          <ul className="mt-3 space-y-2">
            {system.vorteile.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-[#CBD5E1]"
              >
                <CircleCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-white/40">
          Funktionen
        </span>
        <div className="mt-3 flex flex-wrap gap-2">
          {system.funktionen.map((item) => (
            <span
              key={item.label}
              className="inline-flex items-center gap-2 rounded-xl bg-white/[0.03] px-3 py-2 text-xs font-medium text-white/75 ring-1 ring-white/[0.07]"
            >
              <item.icon className={`h-4 w-4 ${system.text}`} />
              {item.label}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-white/40">
          Beispielprozess
        </span>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          {system.beispiel.map((item, index) => (
            <div key={item} className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-lg bg-primary/[0.08] px-3 py-1.5 text-xs text-[#E2E8F0] ring-1 ring-primary/15">
                <span className="font-mono text-[10px] text-primary">
                  {index + 1}
                </span>
                {item}
              </span>
              {index < system.beispiel.length - 1 && (
                <ArrowRight className="hidden h-3.5 w-3.5 text-white/20 sm:block" />
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex items-start gap-3 rounded-2xl bg-primary/[0.06] p-4 ring-1 ring-primary/15">
        <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Menschlicher Freigabepunkt
          </span>
          <p className="mt-1 text-sm leading-relaxed text-[#CBD5E1]">
            {system.freigabe}
          </p>
        </div>
      </div>
      <div className="mt-6">
        <a
          href={system.demoHref}
          className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-10px_rgba(30,136,255,0.8)] transition-all hover:bg-[#3b97ff]"
        >
          {system.demoLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </motion.div>
  );
}

export function SystemsShowcase() {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <Section id="systeme" alt>
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-line" />
            Acht Systeme
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl">
            Ein System für jeden Bereich.{" "}
            <span className="text-primary">
              Einzeln startbar, gemeinsam stärker.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Wählen Sie ein System für Details: typisches Problem, Funktionen,
            Beispielprozess und der Punkt, an dem ein Mensch freigibt.
          </p>
        </div>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {SYSTEME.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <Reveal key={item.nr} delay={0.04 * index}>
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className={`group flex h-full w-full flex-col gap-3 rounded-2xl border p-5 text-left transition-all duration-300 ${isOpen ? "border-primary/40 bg-[#0B1F3A] shadow-lg shadow-primary/10" : "border-white/[0.06] bg-[#0B1F3A]/50 hover:border-white/[0.14] hover:bg-[#0B1F3A]/80"}`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${item.ring}`}
                  >
                    <item.icon className={`h-5 w-5 ${item.text}`} />
                  </div>
                  <span className="font-mono text-[11px] font-bold text-white/20">
                    {item.nr}
                  </span>
                </div>
                <h3 className="font-display text-sm font-bold leading-snug text-[#F8FAFC]">
                  {item.name}
                </h3>
                <p className="text-xs leading-relaxed text-[#94A3B8]">
                  {item.nutzen}
                </p>
                <span
                  className={`mt-auto inline-flex items-center gap-1 text-xs font-medium ${isOpen ? "text-primary" : "text-white/40 group-hover:text-primary/80"}`}
                >
                  {isOpen ? "Details unten" : "Details ansehen"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>
      <div className="mt-6">
        <AnimatePresence mode="wait">
          {openIndex !== null && (
            <SystemDetails
              system={SYSTEME[openIndex]}
              onClose={() => setOpenIndex(null)}
            />
          )}
        </AnimatePresence>
      </div>
      <Reveal delay={0.1} className="mt-10 flex justify-center">
        <a
          href="/analyse"
          className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-all hover:border-primary/40 hover:bg-primary/10"
        >
          Welches System passt zu Ihrem Betrieb?
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </Reveal>
    </Section>
  );
}
