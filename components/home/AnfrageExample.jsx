"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  CircleAlert,
  CircleCheck,
  CirclePlay,
  Clock,
  FileText,
  MapPin,
  MessageSquare,
  Tag,
  Zap,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

function Schreibmaschine({ text, speed = 25 }) {
  const [sichtbar, setSichtbar] = useState("");
  const [fertig, setFertig] = useState(false);
  useEffect(() => {
    let position = 0;
    setSichtbar("");
    setFertig(false);
    const timer = setInterval(() => {
      position++;
      setSichtbar(text.slice(0, position));
      if (position >= text.length) {
        clearInterval(timer);
        setFertig(true);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);
  return (
    <span>
      {sichtbar}
      {!fertig && (
        <span className="inline-block w-0.5 h-4 bg-primary/60 animate-pulse ml-0.5 align-text-bottom" />
      )}
    </span>
  );
}

const FELDER = [
  {
    icon: Tag,
    label: "Anliegen",
    value: "Sicherung löst wiederholt aus",
    color: "text-blue-400",
  },
  {
    icon: MapPin,
    label: "Ort",
    value: "Fürstenwalde",
    color: "text-emerald-400",
  },
  {
    icon: Zap,
    label: "Dringlichkeit",
    value: "Erhöht",
    color: "text-amber-400",
  },
  {
    icon: Clock,
    label: "Terminwunsch",
    value: "Diese Woche",
    color: "text-cyan-400",
  },
];

const BEISPIELTEXT =
  "Hallo, bei uns fliegt in der Küche immer wieder die Sicherung raus. Wir wohnen in Fürstenwalde. Könnte sich das diese Woche jemand ansehen?";

export function AnfrageExample() {
  const [phase, setPhase] = useState("raw");
  const [gestartet, setGestartet] = useState(false);
  useEffect(() => {
    if (gestartet) {
      return;
    }
    const timer = setTimeout(() => {
      setGestartet(true);
      setPhase("processing");
      setTimeout(() => setPhase("done"), 2200);
    }, 1500);
    return () => clearTimeout(timer);
  }, [gestartet]);
  return (
    <Section id="beispiel" alt>
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary">
            <CirclePlay className="h-3.5 w-3.5" />
            Live-Beispiel
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
            Von der Nachricht zur{" "}
            <span className="text-primary">Arbeitsvorlage.</span>
          </h2>
        </div>
      </Reveal>
      <Reveal delay={0.08} className="mt-12">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_48px_1.1fr] items-stretch">
          <div className="flex flex-col overflow-hidden rounded-2xl bg-[#050B14]/70 ring-1 ring-white/8">
            <div className="flex items-center gap-2 border-b border-white/8 px-5 py-3">
              <MessageSquare className="h-4 w-4 text-[#6B7280]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                Eingang
              </span>
            </div>
            <div className="flex flex-1 items-center p-6">
              <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
                {phase === "raw" ? (
                  <Schreibmaschine text={BEISPIELTEXT} speed={20} />
                ) : (
                  <span className="text-white/40">{BEISPIELTEXT}</span>
                )}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <AnimatePresence mode="wait">
              {phase === "processing" ? (
                <motion.div
                  key="proc"
                  initial={{
                    scale: 0.8,
                    opacity: 0,
                  }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                  }}
                  exit={{
                    scale: 0.8,
                    opacity: 0,
                  }}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 ring-2 ring-primary/40"
                >
                  <motion.div
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 1,
                      repeat: 1 / 0,
                      ease: "linear",
                    }}
                    className="h-5 w-5 rounded-full border-2 border-primary border-t-transparent"
                  />
                </motion.div>
              ) : (
                <motion.span
                  key="arrow"
                  initial={{
                    scale: 0.8,
                    opacity: 0,
                  }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                  }}
                  exit={{
                    scale: 0.8,
                    opacity: 0,
                  }}
                  className={`flex h-11 w-11 items-center justify-center rounded-full ring-1 ${phase === "done" ? "bg-emerald-500/15 ring-emerald-500/30" : "bg-primary/15 ring-primary/30"}`}
                >
                  {phase === "done" ? (
                    <CircleCheck className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <ChevronRight className="h-5 w-5 rotate-90 text-primary lg:rotate-0" />
                  )}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <div className="flex flex-col overflow-hidden rounded-2xl bg-[#0B1F3A]/80 ring-1 ring-primary/20">
            <div className="flex items-center gap-2 border-b border-white/8 px-5 py-3">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Strukturiert
              </span>
            </div>
            <div className="p-5 flex-1">
              <AnimatePresence mode="wait">
                {phase === "done" ? (
                  <motion.div
                    key="result"
                    initial={{
                      opacity: 0,
                      y: 12,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.4,
                    }}
                    className="space-y-3"
                  >
                    {FELDER.map((item, index) => (
                      <motion.div
                        key={item.label}
                        initial={{
                          opacity: 0,
                          x: -8,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          duration: 0.3,
                          delay: 0.08 * index,
                        }}
                        className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-3.5 py-2.5 ring-1 ring-white/[0.06]"
                      >
                        <item.icon
                          className={`h-4 w-4 shrink-0 ${item.color}`}
                        />
                        <span className="text-[11px] uppercase tracking-wide text-white/40 w-24 shrink-0">
                          {item.label}
                        </span>
                        <span className="text-sm font-medium text-[#F8FAFC]">
                          {item.value}
                        </span>
                      </motion.div>
                    ))}
                    <motion.div
                      initial={{
                        opacity: 0,
                      }}
                      animate={{
                        opacity: 1,
                      }}
                      transition={{
                        delay: 0.35,
                      }}
                      className="rounded-xl bg-amber-400/8 p-3 ring-1 ring-amber-400/20"
                    >
                      <div className="flex items-center gap-2">
                        <CircleAlert className="h-3.5 w-3.5 text-amber-300" />
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-amber-300">
                          Fehlende Angaben
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#CBD5E1]">
                        Adresse, Telefonnummer, Foto Sicherungskasten
                      </p>
                    </motion.div>
                    <motion.div
                      initial={{
                        opacity: 0,
                      }}
                      animate={{
                        opacity: 1,
                      }}
                      transition={{
                        delay: 0.45,
                      }}
                      className="flex items-center justify-between pt-1"
                    >
                      <div className="flex items-center gap-2 text-xs text-[#CBD5E1]">
                        <FileText className="h-3.5 w-3.5 text-primary" />
                        Rückfrage-Entwurf bereit
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-medium text-emerald-400 ring-1 ring-emerald-500/20">
                        <Clock className="h-3 w-3" /> Wartet auf Freigabe
                      </span>
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    className="flex h-full min-h-[200px] items-center justify-center"
                  >
                    <div className="flex flex-col items-center gap-2 text-white/20">
                      {phase === "processing" ? (
                        <>
                          <motion.div
                            animate={{
                              scale: [1, 1.1, 1],
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: 1 / 0,
                            }}
                          >
                            <Zap className="h-8 w-8 text-primary/50" />
                          </motion.div>
                          <span className="text-xs text-primary/60">
                            Wird analysiert…
                          </span>
                        </>
                      ) : (
                        <span className="text-xs">Warte auf Eingang…</span>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={() => {
              setPhase("raw");
              setTimeout(() => {
                setPhase("processing");
                setTimeout(() => setPhase("done"), 2200);
              }, 800);
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white/60 ring-1 ring-white/[0.08] transition-colors hover:bg-white/[0.08] hover:text-white/80"
          >
            <CirclePlay className="h-3.5 w-3.5" /> Nochmal abspielen
          </button>
          <a
            href="/anfrage-agent-demo"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#CBD5E1] underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            <CirclePlay className="h-4 w-4 text-primary" />
            Kommunikationssystem live testen
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
