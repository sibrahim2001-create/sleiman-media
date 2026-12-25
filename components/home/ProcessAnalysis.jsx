"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CalendarClock,
  CircleCheck,
  ClipboardList,
  Clock,
  Euro,
  FileText,
  Inbox,
  LayoutDashboard,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const ENGPAESSE = [
  {
    id: "komm",
    icon: Inbox,
    label: "Anfragen & Kommunikation",
    frage: "Anrufe, E-Mails und Nachrichten landen überall verstreut.",
    color: "text-blue-400",
    bg: "bg-blue-500/15 ring-blue-500/25",
    system: "Kommunikationssystem",
    impact: "Verlorene Anfragen, verspätete Antworten",
    zeitverlust: "8–15 Std./Woche",
    stunden: 15,
    empfehlung: "Alle Kanäle bündeln, Anfragen automatisch strukturieren.",
  },
  {
    id: "auftrag",
    icon: FileText,
    label: "Angebote & Aufträge",
    frage: "Angebote dauern zu lange – und werden nicht nachgefasst.",
    color: "text-violet-400",
    bg: "bg-violet-500/15 ring-violet-500/25",
    system: "Auftragssystem",
    impact: "Langsame Angebote, verpasste Abschlüsse",
    zeitverlust: "5–10 Std./Woche",
    stunden: 10,
    empfehlung: "Angebote aus Anfragedaten vorbereiten lassen.",
  },
  {
    id: "doku",
    icon: ClipboardList,
    label: "Dokumentation & Wissen",
    frage: "Fotos, Berichte und Infos liegen überall verstreut.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/15 ring-emerald-500/25",
    system: "Dokumentationssystem",
    impact: "Verstreute Infos, Wissen in einzelnen Köpfen",
    zeitverlust: "3–8 Std./Woche",
    stunden: 8,
    empfehlung: "Fotos & Berichte automatisch zuordnen und archivieren.",
  },
  {
    id: "finanzen",
    icon: Euro,
    label: "Rechnungen & Finanzen",
    frage: "Rechnungen gehen spät raus, offene Posten bleiben liegen.",
    color: "text-amber-400",
    bg: "bg-amber-500/15 ring-amber-500/25",
    system: "Finanzsystem",
    impact: "Offene Rechnungen, unklare Liquidität",
    zeitverlust: "2–5 Std./Woche",
    stunden: 5,
    empfehlung: "Rechnungsstatus überwachen, Erinnerungen automatisieren.",
  },
  {
    id: "personal",
    icon: CalendarClock,
    label: "Personal & Einsatzplanung",
    frage: "Termine und Einsätze kollidieren immer wieder.",
    color: "text-sky-400",
    bg: "bg-sky-500/15 ring-sky-500/25",
    system: "Personalsystem",
    impact: "Terminkonflikte, fehlende Übersicht",
    zeitverlust: "3–6 Std./Woche",
    stunden: 6,
    empfehlung: "Einsätze koordinieren, Konflikte früh erkennen.",
  },
  {
    id: "ueberblick",
    icon: LayoutDashboard,
    label: "Gesamtüberblick & Steuerung",
    frage: "Der Überblick über das Ganze fehlt komplett.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/15 ring-indigo-500/25",
    system: "Unternehmenssteuerungssystem",
    impact: "Keine Gesamtübersicht, Entscheidungen aus dem Bauch",
    zeitverlust: "Schwer messbar",
    stunden: 12,
    empfehlung: "Kennzahlen bündeln, Engpässe sichtbar machen.",
  },
];

function EngpassErgebnis({ engpass }) {
  const prozent = Math.round((engpass.stunden / 15) * 100);
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 16,
        scale: 0.97,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        y: -8,
        scale: 0.97,
      }}
      transition={{
        duration: 0.35,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="overflow-hidden rounded-2xl border border-primary/15 bg-[#0B1F3A]/80 backdrop-blur-sm"
    >
      <div className="flex items-center gap-3 border-b border-white/[0.06] p-5 sm:p-6">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${engpass.bg}`}
        >
          <engpass.icon className={`h-5 w-5 ${engpass.color}`} />
        </div>
        <div className="min-w-0">
          <p className="font-display text-base font-bold text-[#F8FAFC]">
            {engpass.label}
          </p>
          <p className="flex items-center gap-1.5 text-xs font-medium text-primary">
            <CircleCheck className="h-3.5 w-3.5" />
            Empfohlenes System: {engpass.system}
          </p>
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <div className="rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/[0.06]">
          <div className="mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-white/40">
              <Clock className="h-3.5 w-3.5 text-rose-400" />
              Geschätzter Zeitverlust
            </span>
            <span className="font-display text-sm font-bold text-rose-400">
              {engpass.zeitverlust}
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-500"
              initial={{
                width: 0,
              }}
              animate={{
                width: `${prozent}%`,
              }}
              transition={{
                duration: 1,
                ease: "easeOut",
                delay: 0.15,
              }}
            />
          </div>
          <p className="mt-2 text-[11px] text-white/35">
            Bürozeit, die pro Woche in diesem Bereich verloren geht.
          </p>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/[0.06]">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <div>
              <p className="text-[10px] uppercase tracking-wide text-white/40">
                Typische Auswirkung
              </p>
              <p className="mt-0.5 text-sm font-medium leading-snug text-[#F8FAFC]">
                {engpass.impact}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl bg-primary/[0.06] p-4 ring-1 ring-primary/15">
            <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div>
              <p className="text-[10px] uppercase tracking-wide text-white/40">
                Ansatzpunkt
              </p>
              <p className="mt-0.5 text-sm leading-snug text-[#CBD5E1]">
                {engpass.empfehlung}
              </p>
            </div>
          </div>
        </div>
        <a
          href="/analyse"
          className="group mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-10px_rgba(30,136,255,0.7)] transition-all hover:bg-[#3b97ff]"
        >
          Kostenlose Prozessanalyse starten
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </motion.div>
  );
}

export function ProcessAnalysis() {
  const [auswahl, setAuswahl] = useState(null);
  const engpass = ENGPAESSE.find((item) => item.id === auswahl);
  return (
    <Section id="prozessanalyse">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-line" />
            Engpassfinder
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl">
            Wo verliert Ihr Betrieb{" "}
            <span className="text-primary">die meiste Zeit?</span>
          </h2>
          <p className="mt-3 text-base text-[#CBD5E1]">
            Welche Aussage trifft am ehesten auf Ihren Arbeitsalltag zu?
          </p>
        </div>
      </Reveal>
      <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ENGPAESSE.map((item, index) => {
          const isActive = auswahl === item.id;
          return (
            <Reveal key={item.id} delay={0.05 * index}>
              <button
                onClick={() => setAuswahl(isActive ? null : item.id)}
                className={`group relative flex h-full w-full items-start gap-3.5 rounded-2xl p-4 text-left transition-all duration-200 ${isActive ? "bg-primary/10 ring-2 ring-primary/40 shadow-lg shadow-primary/10" : "bg-white/[0.03] ring-1 ring-white/[0.06] hover:bg-white/[0.06] hover:ring-white/[0.14]"}`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${item.bg} transition-transform group-hover:scale-105`}
                >
                  <item.icon className={`h-5 w-5 ${item.color}`} />
                </div>
                <div className="min-w-0">
                  <span
                    className={`block text-sm font-semibold leading-tight ${isActive ? "text-primary" : "text-[#F8FAFC]"}`}
                  >
                    {item.label}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-white/45">
                    {item.frage}
                  </span>
                </div>
                <span
                  className={`absolute right-3.5 top-3.5 flex h-5 w-5 items-center justify-center rounded-full ring-1 transition-colors ${isActive ? "bg-primary text-white ring-primary" : "ring-white/15 group-hover:ring-white/30"}`}
                >
                  {isActive ? <CircleCheck className="h-3.5 w-3.5" /> : null}
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>
      <div className="mt-8">
        <AnimatePresence mode="wait">
          {engpass ? (
            <EngpassErgebnis key={engpass.id} engpass={engpass} />
          ) : (
            <motion.div
              key="placeholder"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              className="flex items-center justify-center gap-3 rounded-2xl border border-dashed border-white/[0.08] bg-white/[0.02] px-6 py-10 text-center"
            >
              <ArrowRight className="h-4 w-4 rotate-90 text-primary/50 sm:rotate-0" />
              <p className="text-sm text-white/40">
                Wählen Sie eine Aussage – die Auswertung zeigt Ihren typischen
                Engpass.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}
