"use client";

import { ArrowRight, Gauge, Sparkles, Target, Zap } from "lucide-react";

export function Einstieg({ data, setField, onStart }) {
  return (
    <div className="text-center">
      <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary ring-1 ring-primary/20">
        <Sparkles className="h-4 w-4" /> Kostenlose Prozessanalyse
      </span>
      <h1 className="mt-6 font-display text-3xl font-extrabold leading-tight text-[#F8FAFC] sm:text-5xl">
        Wo verliert Ihr Betrieb
        <br />
        <span className="text-primary">am meisten Zeit und Umsatz?</span>
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-base text-[#CBD5E1] sm:text-lg">
        Ein kurzes, ehrliches Gespräch in Frageform: Wir finden Ihren größten
        Engpass – und rechnen nur mit den Zahlen, die Sie tatsächlich kennen.
      </p>
      <div className="mx-auto mt-8 grid max-w-lg gap-3 sm:grid-cols-3">
        {[
          {
            icon: Zap,
            t: "Nur relevante Fragen",
            s: "passt sich an",
          },
          {
            icon: Gauge,
            t: "Nachvollziehbar",
            s: "keine erfundenen Werte",
          },
          {
            icon: Target,
            t: "1 klare Empfehlung",
            s: "Ihr größter Hebel",
          },
        ].map(({ icon: Icon, t: titel, s: text }) => (
          <div
            key={titel}
            className="rounded-2xl bg-[#0B1F3A]/60 p-4 ring-1 ring-white/5"
          >
            <Icon className="mx-auto h-6 w-6 text-primary" />
            <div className="mt-2 text-sm font-bold text-[#F8FAFC]">{titel}</div>
            <div className="text-xs text-[#94A3B8]">{text}</div>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-8 max-w-xs text-left">
        <label className="mb-1.5 block text-xs font-medium text-[#94A3B8]">
          Gewerk <span className="text-[#6B7280]">(optional)</span>
        </label>
        <select
          value={data.gewerk}
          onChange={(event) => setField("gewerk", event.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#050B14] px-3.5 py-3 text-sm text-[#F8FAFC] outline-none focus:border-primary/50"
        >
          <option value="">bitte wählen</option>
          <option value="elektro">Elektro</option>
          <option value="shk">SHK</option>
          <option value="gebaeudetechnik">Gebäudetechnik</option>
          <option value="maler">Maler</option>
          <option value="tischler">Tischler</option>
          <option value="gebaeudereinigung">Gebäudereinigung</option>
          <option value="anderes">anderes Gewerk</option>
        </select>
      </div>
      <button
        onClick={onStart}
        className="mt-9 inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-8 py-4 text-lg font-bold text-white shadow-[0_0_40px_-10px_rgba(30,136,255,0.8)] transition hover:bg-[#3b97ff]"
      >
        Analyse starten <ArrowRight className="h-5 w-5" />
      </button>
      <p className="mt-3 text-xs text-[#6B7280]">
        Kostenlos · unverbindlich · keine Anmeldung nötig
      </p>
    </div>
  );
}
