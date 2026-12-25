"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { LEERE_ANALYSE } from "@/lib/analyse/daten";
import {
  berechneFortschritt,
  findeFrage,
  naechsteFrage,
} from "@/lib/analyse/ablauf";
import {
  erzeugeStandLink,
  leseStandAusAdresse,
} from "@/lib/analyse/zwischenstand";
import { Ergebnis } from "@/components/analyse/Ergebnis";
import { RotateCcw, Save, Zap } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Einstieg } from "@/components/analyse/Einstieg";
import { FrageKarte } from "@/components/analyse/Fragen";

const STORAGE_KEY = "sleiman_v3";

export function WizardV3() {
  const [phase, setPhase] = useState("intro");
  const [daten, setDaten] = useState(LEERE_ANALYSE);
  const [frageId, setFrageId] = useState(null);
  const [, setVerlauf] = useState([]);
  const [richtung, setRichtung] = useState(1);
  const [geladen, setGeladen] = useState(false);
  const [speicherStatus, setSpeicherStatus] = useState("idle");
  const [link, setLink] = useState(null);
  const [kopiert, setKopiert] = useState(false);

  const wiederherstellen = (stand, gespeichertePhase) => {
    const hatAntworten = Object.keys(stand.v3Answers ?? {}).length > 0;
    const offeneFrage = naechsteFrage(stand);
    setDaten(stand);
    if (gespeichertePhase === "result" || (hatAntworten && !offeneFrage)) {
      setPhase("result");
    } else if (hatAntworten) {
      setPhase("questions");
      setFrageId(offeneFrage.id);
    }
  };

  // Beim ersten Laden: Weiter-Link (#stand=…) hat Vorrang vor dem lokalen Stand.
  useEffect(() => {
    const ausLink = leseStandAusAdresse(window.location.hash);
    if (ausLink) {
      window.history.replaceState({}, "", window.location.pathname);
      wiederherstellen({ ...LEERE_ANALYSE, ...ausLink.data }, ausLink.phase);
    } else {
      try {
        const lokal = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
        if (lokal?.data) {
          wiederherstellen({ ...LEERE_ANALYSE, ...lokal.data }, lokal.phase);
        }
      } catch {}
    }
    setGeladen(true);
  }, []);

  useEffect(() => {
    if (geladen && phase !== "result") {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            data: daten,
            phase,
          }),
        );
      } catch {}
    }
  }, [daten, phase, geladen]);
  const antworten = daten.v3Answers ?? {};
  const antwortSpeichern = useCallback(
    (id, wert) => {
      const neu = {
        ...daten,
        v3Answers: {
          ...(daten.v3Answers ?? {}),
          [id]: wert,
        },
      };
      setDaten(neu);
      setSpeicherStatus("idle");
      return neu;
    },
    [daten],
  );
  const feldSetzen = useCallback((feld, wert) => {
    setDaten((prev) => ({
      ...prev,
      [feld]: wert,
    }));
  }, []);
  const weiter = useCallback(
    (stand) => {
      const naechste = naechsteFrage(stand);
      setRichtung(1);
      setVerlauf((prev) => (frageId ? [...prev, frageId] : prev));
      if (naechste) {
        setFrageId(naechste.id);
      } else {
        setFrageId(null);
        setPhase("result");
      }
    },
    [frageId],
  );
  const antwortUndWeiter = useCallback(
    (id, wert) => {
      weiter(antwortSpeichern(id, wert));
    },
    [antwortSpeichern, weiter],
  );
  const zurueck = useCallback(() => {
    setRichtung(-1);
    setVerlauf((prev) => {
      if (prev.length === 0) {
        setPhase("intro");
        return prev;
      }
      const rest = [...prev];
      setFrageId(rest.pop());
      return rest;
    });
  }, []);
  const neuStarten = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setDaten(LEERE_ANALYSE);
    setFrageId(null);
    setVerlauf([]);
    setPhase("intro");
    setRichtung(1);
    setLink(null);
    setSpeicherStatus("idle");
  };
  const zwischenstandSpeichern = () => {
    try {
      setLink(erzeugeStandLink(window.location.origin, daten, phase));
      setSpeicherStatus("saved");
    } catch {
      setSpeicherStatus("error");
    }
  };
  const fortschritt = useMemo(() => berechneFortschritt(daten), [daten]);
  const aktuelleFrage = frageId ? findeFrage(frageId) : null;
  if (phase === "result") {
    return <Ergebnis data={daten} onReset={neuStarten} />;
  }
  const inhalt = (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      {phase === "questions" && (
        <div className="mb-8">
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#94A3B8]">
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-primary" /> Ihre Analyse
            </span>
            <span>
              {fortschritt.done} / {fortschritt.total}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-primary"
              animate={{
                width: `${Math.round(100 * fortschritt.ratio)}%`,
              }}
              transition={{
                duration: 0.4,
              }}
            />
          </div>
        </div>
      )}
      <AnimatePresence mode="wait" custom={richtung}>
        {phase === "intro" && (
          <motion.div
            key="intro"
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
              y: -16,
            }}
          >
            <Einstieg
              data={daten}
              setField={feldSetzen}
              onStart={() => {
                setRichtung(1);
                const naechste = naechsteFrage(daten);
                setFrageId(naechste?.id ?? null);
                setVerlauf([]);
                setPhase(naechste ? "questions" : "result");
              }}
            />
          </motion.div>
        )}
        {phase === "questions" && aktuelleFrage && (
          <motion.div
            key={aktuelleFrage.id}
            custom={richtung}
            initial={{
              opacity: 0,
              x: 40 * richtung,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: -40 * richtung,
            }}
            transition={{
              duration: 0.22,
            }}
          >
            <FrageKarte
              q={aktuelleFrage}
              answers={antworten}
              onAnswerNext={antwortUndWeiter}
              onWrite={antwortSpeichern}
              onContinue={() => weiter(daten)}
              onBack={zurueck}
            />
          </motion.div>
        )}
      </AnimatePresence>
      {phase === "questions" && (
        <div className="mt-10 flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <button
              onClick={zwischenstandSpeichern}
              disabled={speicherStatus === "saving"}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#CBD5E1] transition hover:bg-white/10 disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              {speicherStatus === "saving"
                ? "Wird gespeichert …"
                : speicherStatus === "saved"
                  ? "Zwischenstand gespeichert"
                  : "Zwischenstand speichern"}
            </button>
            <button
              onClick={neuStarten}
              className="inline-flex items-center gap-1.5 text-xs text-[#6B7280] transition hover:text-[#94A3B8]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Neu starten
            </button>
          </div>
          {speicherStatus === "saved" && link && (
            <div className="w-full max-w-xl rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4 text-center">
              <p className="mb-2 text-xs text-emerald-300">
                Gespeichert. Mit diesem Link können Sie später – auch auf einem
                anderen Gerät – hier weitermachen:
              </p>
              <div className="flex items-center gap-2">
                <input
                  readOnly
                  value={link}
                  onFocus={(event) => event.currentTarget.select()}
                  className="min-w-0 flex-1 truncate rounded-lg border border-white/10 bg-[#050B14] px-3 py-2 text-xs text-[#CBD5E1]"
                />
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(link);
                    setKopiert(true);
                    setTimeout(() => setKopiert(false), 1800);
                  }}
                  className="shrink-0 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                >
                  {kopiert ? "Kopiert" : "Kopieren"}
                </button>
              </div>
            </div>
          )}
          {speicherStatus === "error" && (
            <p className="text-xs text-amber-400">
              Speichern nicht möglich. Ihr Fortschritt bleibt auf diesem Gerät
              erhalten.
            </p>
          )}
        </div>
      )}
    </div>
  );
  return inhalt;
}
