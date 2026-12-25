"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CirclePlay,
  ClipboardList,
  Euro,
  FolderOpen,
  LayoutDashboard,
  MessageSquare,
  Package,
  TrendingUp,
  Users,
} from "lucide-react";

const VORTEILE = [
  "KI bereitet vor",
  "Menschen prüfen und geben frei",
  "bestehende Software bleibt nutzbar",
  "modular statt Komplettumbau",
];

const BEREICHE = [
  {
    icon: MessageSquare,
    label: "Kunden & Service",
    color: "#1E88FF",
  },
  {
    icon: TrendingUp,
    label: "Marketing & Vertrieb",
    color: "#22D3EE",
  },
  {
    icon: ClipboardList,
    label: "Aufträge & Einsätze",
    color: "#818CF8",
  },
  {
    icon: FolderOpen,
    label: "Dokumentation",
    color: "#34D399",
  },
  {
    icon: Euro,
    label: "Finanzen",
    color: "#FBBF24",
  },
  {
    icon: Package,
    label: "Einkauf & Material",
    color: "#F472B6",
  },
  {
    icon: Users,
    label: "Personal",
    color: "#60A5FA",
  },
  {
    icon: LayoutDashboard,
    label: "Steuerung",
    color: "#A78BFA",
  },
];

const AKTIVITAETEN = [
  {
    text: "Anfrage strukturiert",
    tag: "bereit",
    dot: "bg-primary",
  },
  {
    text: "Angebot vorbereitet",
    tag: "zur Freigabe",
    dot: "bg-cyan-400",
  },
  {
    text: "Einsatz geplant",
    tag: "bestätigt",
    dot: "bg-emerald-400",
  },
];

function HeroDashboard() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 40,
        scale: 0.96,
      }}
      animate={{
        opacity: 1,
        x: 0,
        scale: 1,
      }}
      transition={{
        duration: 0.9,
        delay: 0.3,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="relative w-full max-w-[520px]"
    >
      <div
        className="absolute -inset-8 rounded-3xl bg-primary/8 blur-[60px]"
        aria-hidden
      />
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B1F3A]/80 shadow-2xl shadow-black/40 backdrop-blur-md">
        <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5">
          <div className="h-2 w-2 rounded-full bg-red-500/50" />
          <div className="h-2 w-2 rounded-full bg-amber-500/50" />
          <div className="h-2 w-2 rounded-full bg-emerald-500/50" />
          <span className="ml-2 font-mono text-[10px] tracking-wider text-white/25">
            Unternehmenssteuerung
          </span>
        </div>
        <div className="space-y-4 p-4 sm:p-5">
          <div className="grid grid-cols-4 gap-2.5">
            {BEREICHE.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{
                  opacity: 0,
                  y: 12,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.4,
                  delay: 0.55 + 0.07 * index,
                }}
                className="group relative flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl bg-white/[0.04] p-2 ring-1 ring-white/[0.06]"
              >
                <span
                  className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full"
                  style={{
                    background: item.color,
                  }}
                />
                <item.icon
                  className="h-5 w-5"
                  style={{
                    color: item.color,
                  }}
                />
                <span className="text-center text-[8.5px] leading-tight text-white/45">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
          <div className="flex items-center gap-2 px-1">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
              verbunden · modular
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          </div>
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 0.6,
              delay: 1.25,
            }}
            className="space-y-1.5"
          >
            {AKTIVITAETEN.map((item, index) => (
              <motion.div
                key={item.text}
                initial={{
                  opacity: 0,
                  x: -8,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.4,
                  delay: 1.35 + 0.12 * index,
                }}
                className="flex items-center gap-2.5 rounded-lg bg-white/[0.02] px-3 py-2 ring-1 ring-white/[0.04]"
              >
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${item.dot}`}
                />
                <span className="flex-1 truncate text-[11px] text-white/60">
                  {item.text}
                </span>
                <span className="shrink-0 rounded-full bg-white/[0.05] px-2 py-0.5 text-[9px] font-medium text-white/40">
                  {item.tag}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      <div className="absolute inset-0 hero-glow" aria-hidden />
      <div className="absolute inset-0 bg-grid opacity-20" aria-hidden />
      <div
        className="pointer-events-none absolute -right-24 top-24 h-96 w-96 rounded-full bg-primary/8 blur-[120px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-cyan-500/6 blur-[100px]"
        aria-hidden
      />
      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          <div className="flex-1 text-center lg:text-left">
            <motion.span
              initial={{
                opacity: 0,
                y: 14,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
              }}
              className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-primary ring-1 ring-primary/20"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Acht KI-Unternehmenssysteme
            </motion.span>
            <motion.h1
              initial={{
                opacity: 0,
                y: 22,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.06,
              }}
              className="mt-6 font-display text-3xl font-bold leading-[1.1] tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[3.25rem]"
            >
              Weniger Bürochaos.{" "}
              <span className="text-primary text-glow">Mehr Kontrolle.</span>
            </motion.h1>
            <motion.p
              initial={{
                opacity: 0,
                y: 18,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.12,
              }}
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg lg:mx-0"
            >
              Modulare KI-Unternehmenssysteme für Handwerksbetriebe und
              wachsende KMU.
            </motion.p>
            <motion.p
              initial={{
                opacity: 0,
                y: 18,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.16,
              }}
              className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#94A3B8] lg:mx-0"
            >
              Wir starten dort, wo Ihr Betrieb heute am meisten Zeit, Übersicht
              oder Umsatz verliert.
            </motion.p>
            <motion.div
              initial={{
                opacity: 0,
                y: 18,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.22,
              }}
              className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <a
                href="/analyse"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 text-sm font-semibold text-white shadow-[0_0_45px_-12px_rgba(30,136,255,0.8)] transition-all hover:bg-[#3b97ff] hover:shadow-[0_0_55px_-10px_rgba(30,136,255,0.9)]"
              >
                Kostenlose Prozessanalyse starten
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="/anfrage-agent-demo"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/5 px-7 py-4 text-sm font-semibold text-[#F8FAFC] ring-1 ring-white/10 transition-all hover:bg-white/10 hover:ring-white/20"
              >
                <CirclePlay className="h-4 w-4 text-primary" />
                Live-Demo ansehen
              </a>
            </motion.div>
            <motion.ul
              initial={{
                opacity: 0,
                y: 14,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.3,
              }}
              className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 lg:justify-start"
            >
              {VORTEILE.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 text-xs text-[#94A3B8]"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>
          <div className="flex flex-1 justify-center lg:justify-end">
            <HeroDashboard />
          </div>
        </div>
      </div>
    </section>
  );
}
