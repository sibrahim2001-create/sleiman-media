"use client";

import { motion } from "framer-motion";
import {
  ChartColumn,
  ClipboardCheck,
  FileText,
  FolderOpen,
  Inbox,
  ListChecks,
  Receipt,
  Workflow,
  Wrench,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Fragment } from "react";

const SCHRITTE = [
  {
    icon: Inbox,
    label: "Anfrage",
    caption: "Kunde meldet sich",
    color: "#1E88FF",
  },
  {
    icon: ListChecks,
    label: "Strukturierung",
    caption: "System ordnet die Infos",
    color: "#22D3EE",
  },
  {
    icon: Workflow,
    label: "Bearbeitung",
    caption: "Vorgang wird vorbereitet",
    color: "#38BDF8",
  },
  {
    icon: FileText,
    label: "Angebot",
    caption: "Angebot vorbereitet",
    color: "#818CF8",
  },
  {
    icon: ClipboardCheck,
    label: "Auftrag",
    caption: "Auftrag bestätigt",
    color: "#A78BFA",
  },
  {
    icon: Wrench,
    label: "Einsatz",
    caption: "Termin & Team geplant",
    color: "#60A5FA",
  },
  {
    icon: FolderOpen,
    label: "Dokumentation",
    caption: "Fotos & Berichte abgelegt",
    color: "#34D399",
  },
  {
    icon: Receipt,
    label: "Rechnung",
    caption: "Rechnung vorbereitet",
    color: "#FBBF24",
  },
  {
    icon: ChartColumn,
    label: "Auswertung",
    caption: "Kennzahlen im Blick",
    color: "#F472B6",
  },
];

export function ProcessFlow() {
  return (
    <Section id="schritte" alt>
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-line" />
            Ein durchgängiger Ablauf
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl">
            Vom ersten Kontakt bis zur{" "}
            <span className="text-primary">Auswertung.</span>
          </h2>
          <p className="mt-3 text-base text-[#CBD5E1]">
            Jeder Schritt greift in den nächsten – ohne Medienbruch, ohne
            verlorene Informationen.
          </p>
        </div>
      </Reveal>
      <Reveal delay={0.08} className="mt-12">
        <div className="flex flex-col md:flex-row md:items-stretch md:overflow-x-auto md:pb-2">
          {SCHRITTE.map((item, index) => (
            <Fragment key={item.label}>
              <motion.div
                initial={{
                  opacity: 0,
                  y: 16,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  margin: "-60px",
                }}
                transition={{
                  duration: 0.4,
                  delay: 0.06 * index,
                }}
                className="flex items-center gap-4 md:w-[104px] md:shrink-0 md:flex-col md:items-center md:gap-2 md:text-center"
              >
                <div className="relative flex flex-col items-center">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl ring-1"
                    style={{
                      background: `${item.color}1A`,
                      borderColor: `${item.color}40`,
                      boxShadow: `0 0 28px -14px ${item.color}`,
                    }}
                  >
                    <item.icon
                      className="h-6 w-6"
                      style={{
                        color: item.color,
                      }}
                    />
                  </div>
                  <span
                    className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#050B14] text-[10px] font-bold ring-1"
                    style={{
                      color: item.color,
                      borderColor: `${item.color}55`,
                    }}
                  >
                    {index + 1}
                  </span>
                </div>
                <div className="md:mt-1">
                  <p className="text-sm font-semibold text-[#F8FAFC]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-white/40">
                    {item.caption}
                  </p>
                </div>
              </motion.div>
              {index < SCHRITTE.length - 1 ? (
                <div className="flex items-center justify-center md:flex-1">
                  <span className="my-1 ml-[27px] h-6 w-px bg-gradient-to-b from-primary/40 to-primary/10 md:hidden" />
                  <span className="hidden h-px w-full bg-gradient-to-r from-primary/30 via-primary/15 to-primary/30 md:block" />
                </div>
              ) : null}
            </Fragment>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
