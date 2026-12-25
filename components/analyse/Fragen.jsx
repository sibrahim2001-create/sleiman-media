"use client";

import {
  ArrowLeft,
  ArrowRight,
  CircleCheck,
  CircleHelp,
  SkipForward,
} from "lucide-react";
import { parseAuswahl } from "@/lib/analyse/ablauf";
import { formatZahl } from "@/lib/analyse/format";

export function FrageKarte({
  q: frage,
  answers,
  onAnswerNext,
  onWrite,
  onContinue,
  onBack,
}) {
  const bereich =
    frage.areaKey !== "orient"
      ? ({
          kommunikation: {
            nr: 1,
            label: "Kommunikation",
          },
          vertrieb: {
            nr: 2,
            label: "Angebote & Vertrieb",
          },
          auftraege: {
            nr: 3,
            label: "Aufträge & Einsätze",
          },
          doku: {
            nr: 4,
            label: "Dokumentation",
          },
          finanzen: {
            nr: 5,
            label: "Rechnungen & Verwaltung",
          },
          einkauf: {
            nr: 6,
            label: "Material & Einkauf",
          },
          personal: {
            nr: 7,
            label: "Mitarbeiter & Personal",
          },
          steuerung: {
            nr: 8,
            label: "Übersicht & Steuerung",
          },
        }[frage.areaKey] ?? null)
      : null;
  return (
    <div>
      {bereich && (
        <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#94A3B8]">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/15 text-[11px] font-bold text-primary ring-1 ring-primary/25">
            {bereich.nr}
          </span>
          {bereich.label}
        </div>
      )}
      <h2 className="font-display text-2xl font-extrabold leading-snug text-[#F8FAFC] sm:text-[2rem]">
        {frage.text}
      </h2>
      {frage.hint && (
        <p className="mt-3 text-sm text-[#94A3B8] sm:text-base">{frage.hint}</p>
      )}
      <div className="mt-8">
        <FrageEingabe
          q={frage}
          answers={answers}
          onAnswerNext={onAnswerNext}
          onWrite={onWrite}
          onContinue={onContinue}
        />
      </div>
      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#94A3B8] transition hover:text-[#F8FAFC]"
        >
          <ArrowLeft className="h-4 w-4" /> Zurück
        </button>
      </div>
    </div>
  );
}

function FrageEingabe({
  q: frage,
  answers,
  onAnswerNext,
  onWrite,
  onContinue,
}) {
  switch (frage.type) {
    case "SINGLE_SELECT":
    case "YES_NO":
      return (
        <Einfachauswahl
          q={frage}
          answers={answers}
          onAnswerNext={onAnswerNext}
          onWrite={onWrite}
          onContinue={onContinue}
        />
      );
    case "MULTI_SELECT":
      return (
        <Mehrfachauswahl
          q={frage}
          answers={answers}
          onWrite={onWrite}
          onContinue={onContinue}
        />
      );
    case "SLIDER":
      return (
        <Schieberegler
          q={frage}
          answers={answers}
          onWrite={onWrite}
          onContinue={onContinue}
          onAnswerNext={onAnswerNext}
        />
      );
    case "NUMBER":
    case "CURRENCY":
    case "PERCENTAGE":
    case "TIME":
      return (
        <Zahleneingabe
          q={frage}
          answers={answers}
          onWrite={onWrite}
          onContinue={onContinue}
          onAnswerNext={onAnswerNext}
        />
      );
    case "FREE_TEXT":
    case "PROCESS_DESCRIPTION":
      return (
        <Textantwort
          q={frage}
          answers={answers}
          onWrite={onWrite}
          onContinue={onContinue}
        />
      );
    default:
      return null;
  }
}

function WeiterButton({ onClick, disabled, label = "Weiter" }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-base font-bold text-white shadow-[0_0_40px_-10px_rgba(30,136,255,0.8)] transition hover:bg-[#3b97ff] disabled:cursor-not-allowed disabled:opacity-40"
    >
      {label} <ArrowRight className="h-5 w-5" />
    </button>
  );
}

function Einfachauswahl({
  q: frage,
  answers,
  onAnswerNext,
  onWrite,
  onContinue,
}) {
  const gewaehlt = answers[frage.id] || "";
  const zeigeAndersFeld = frage.options?.find(
    (item) => item.value === gewaehlt,
  )?.anders;
  const waehlen = (wert, istAnders) => {
    if (istAnders) {
      onWrite(frage.id, wert);
      return;
    }
    onAnswerNext(frage.id, wert);
  };
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {frage.options?.map((item) => {
          const aktiv = gewaehlt === item.value;
          return (
            <button
              key={item.value}
              onClick={() => waehlen(item.value, item.anders)}
              className={`group flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition ${aktiv ? "border-primary bg-primary/10" : "border-white/10 bg-[#0B1F3A]/50 hover:border-primary/40 hover:bg-white/[0.04]"} ${item.weissNicht ? "sm:col-span-2" : ""}`}
            >
              <span className="flex items-center gap-2 text-[15px] font-semibold text-[#F8FAFC]">
                {item.weissNicht && (
                  <CircleHelp className="h-4 w-4 text-[#94A3B8]" />
                )}
                {item.label}
              </span>
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${aktiv ? "border-primary bg-primary" : "border-white/20 group-hover:border-primary/50"}`}
              >
                {aktiv && <span className="h-2 w-2 rounded-full bg-white" />}
              </span>
            </button>
          );
        })}
      </div>
      {zeigeAndersFeld && (
        <div className="mt-4">
          <input
            autoFocus
            value={answers[`${frage.id}__andersText`] || ""}
            onChange={(event) =>
              onWrite(`${frage.id}__andersText`, event.target.value)
            }
            placeholder="Kurz beschreiben …"
            className="w-full rounded-xl border border-white/10 bg-[#050B14] px-4 py-3 text-sm text-[#F8FAFC] outline-none placeholder:text-[#6B7280] focus:border-primary/50"
          />
          <div className="mt-4">
            <WeiterButton onClick={onContinue} />
          </div>
        </div>
      )}
    </div>
  );
}

function Mehrfachauswahl({ q: frage, answers, onWrite, onContinue }) {
  const auswahl = parseAuswahl(answers[frage.id]);
  const maximum = frage.maxSelect ?? 99;
  const zeigeAndersFeld = auswahl.includes("anders");
  const umschalten = (wert) => {
    let neu;
    if (frage.options?.find((item) => item.value === wert)?.weissNicht) {
      neu = auswahl.includes(wert) ? [] : [wert];
    } else {
      let liste = auswahl.filter((item) => {
        const option = frage.options?.find((item2) => item2.value === item);
        return !option?.weissNicht;
      });
      if (liste.includes(wert)) {
        liste = liste.filter((item) => item !== wert);
      } else {
        if (liste.length >= maximum) {
          return;
        }
        liste = [...liste, wert];
      }
      neu = liste;
    }
    onWrite(frage.id, JSON.stringify(neu));
  };
  return (
    <div>
      {frage.maxSelect && (
        <p className="mb-3 text-xs text-[#6B7280]">
          Bis zu {frage.maxSelect} auswählen ·{" "}
          {auswahl.filter((item) => item !== "weiss_nicht").length}/
          {frage.maxSelect}
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        {frage.options?.map((item) => {
          const aktiv = auswahl.includes(item.value);
          return (
            <button
              key={item.value}
              onClick={() => umschalten(item.value)}
              className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition ${aktiv ? "border-primary bg-primary/10" : "border-white/10 bg-[#0B1F3A]/50 hover:border-primary/40 hover:bg-white/[0.04]"} ${item.weissNicht ? "sm:col-span-2" : ""}`}
            >
              <span className="flex items-center gap-2 text-[15px] font-semibold text-[#F8FAFC]">
                {item.weissNicht && (
                  <CircleHelp className="h-4 w-4 text-[#94A3B8]" />
                )}
                {item.label}
              </span>
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition ${aktiv ? "border-primary bg-primary" : "border-white/20"}`}
              >
                {aktiv && <CircleCheck className="h-3.5 w-3.5 text-white" />}
              </span>
            </button>
          );
        })}
      </div>
      {zeigeAndersFeld && (
        <input
          value={answers[`${frage.id}__andersText`] || ""}
          onChange={(event) =>
            onWrite(`${frage.id}__andersText`, event.target.value)
          }
          placeholder="Kurz beschreiben …"
          className="mt-4 w-full rounded-xl border border-white/10 bg-[#050B14] px-4 py-3 text-sm text-[#F8FAFC] outline-none placeholder:text-[#6B7280] focus:border-primary/50"
        />
      )}
      <div className="mt-6">
        <WeiterButton onClick={onContinue} disabled={auswahl.length === 0} />
      </div>
    </div>
  );
}

function Schieberegler({
  q: frage,
  answers,
  onWrite,
  onContinue,
  onAnswerNext,
}) {
  const min = frage.min ?? 0;
  const max = frage.max ?? 100;
  const schritt = frage.step ?? 1;
  const antwort = answers[frage.id];
  const wert =
    antwort !== undefined && antwort !== "" && antwort !== "weiss_nicht"
      ? Number(antwort)
      : (frage.default ?? min);
  return (
    <div>
      <div className="rounded-2xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-sm font-semibold text-[#94A3B8]">
            Ihre Schätzung
          </span>
          <span className="font-display text-3xl font-extrabold text-primary">
            {formatZahl(wert)}
            <span className="ml-1 text-sm font-medium text-[#94A3B8]">
              {frage.suffix}
            </span>
          </span>
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={schritt}
          value={wert}
          onChange={(event) => onWrite(frage.id, String(event.target.value))}
          className="mt-5 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-primary"
        />
        <div className="mt-1 flex justify-between text-[10px] text-[#6B7280]">
          <span>
            {formatZahl(min)}
            {frage.suffix}
          </span>
          <span>
            {formatZahl(max)}
            {frage.suffix}
          </span>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <WeiterButton
          onClick={() => {
            if (antwort === undefined || antwort === "") {
              onWrite(frage.id, String(wert));
            }
            onContinue();
          }}
        />
        <button
          onClick={() => onAnswerNext(frage.id, "weiss_nicht")}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] transition hover:text-[#CBD5E1]"
        >
          <CircleHelp className="h-4 w-4" /> Weiß ich nicht genau
        </button>
      </div>
    </div>
  );
}

function Zahleneingabe({
  q: frage,
  answers,
  onWrite,
  onContinue,
  onAnswerNext,
}) {
  const antwort = answers[frage.id];
  const wert = antwort && antwort !== "weiss_nicht" ? antwort : "";
  return (
    <div>
      <div className="rounded-2xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/5">
        <div className="flex items-center gap-2">
          <input
            inputMode="numeric"
            autoFocus
            value={wert}
            onChange={(event) => onWrite(frage.id, event.target.value)}
            placeholder="z. B. 40"
            className="w-full rounded-xl border border-white/10 bg-[#050B14] px-4 py-3 font-display text-2xl font-bold text-[#F8FAFC] outline-none placeholder:text-[#6B7280] focus:border-primary/50"
          />
          {frage.suffix && (
            <span className="shrink-0 text-sm font-medium text-[#94A3B8]">
              {frage.suffix}
            </span>
          )}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <WeiterButton
          onClick={onContinue}
          disabled={wert.trim() === "" && !frage.optional}
        />
        {frage.optional ? (
          <button
            onClick={() => onAnswerNext(frage.id, "")}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] transition hover:text-[#CBD5E1]"
          >
            <SkipForward className="h-4 w-4" /> Überspringen
          </button>
        ) : (
          <button
            onClick={() => onAnswerNext(frage.id, "weiss_nicht")}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] transition hover:text-[#CBD5E1]"
          >
            <CircleHelp className="h-4 w-4" /> Weiß ich nicht genau
          </button>
        )}
      </div>
    </div>
  );
}

function Textantwort({ q: frage, answers, onWrite, onContinue }) {
  const wert = answers[frage.id] || "";
  return (
    <div>
      <textarea
        autoFocus
        value={wert}
        onChange={(event) => onWrite(frage.id, event.target.value)}
        rows={4}
        placeholder="In eigenen Worten …"
        className="w-full rounded-2xl border border-white/10 bg-[#050B14] px-4 py-3 text-sm text-[#F8FAFC] outline-none placeholder:text-[#6B7280] focus:border-primary/50"
      />
      <div className="mt-6">
        <WeiterButton
          onClick={onContinue}
          disabled={wert.trim() === "" && !frage.optional}
        />
      </div>
    </div>
  );
}
