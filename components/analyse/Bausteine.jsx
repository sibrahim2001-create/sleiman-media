"use client";

export const DATENLAGE_TEXTE = {
  HIGH: "Hohe Aussagekraft",
  MEDIUM: "Mittlere Aussagekraft",
  LOW: "Grobe Orientierung",
  INSUFFICIENT: "Zahlen noch offen",
};

export const DATENLAGE_FARBEN = {
  HIGH: "text-emerald-400 ring-emerald-400/25 bg-emerald-400/10",
  MEDIUM: "text-primary ring-primary/25 bg-primary/10",
  LOW: "text-amber-400 ring-amber-400/25 bg-amber-400/10",
  INSUFFICIENT: "text-[#94A3B8] ring-white/10 bg-white/5",
};

export function Karte({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl bg-[#0B1F3A]/60 p-5 ring-1 ring-white/5 sm:p-6 ${className}`}
    >
      {children}
    </div>
  );
}

export function Badge({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${className}`}
    >
      {children}
    </span>
  );
}

export function HerkunftBadge({ kind }) {
  const stil = {
    ihre: {
      t: "Ihre Angabe",
      c: "bg-emerald-400/10 text-emerald-400 ring-emerald-400/20",
    },
    szenario: {
      t: "Szenario",
      c: "bg-primary/10 text-primary ring-primary/20",
    },
    extern: {
      t: "Externer Vergleich",
      c: "bg-white/5 text-[#94A3B8] ring-white/10",
    },
  }[kind];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${stil.c}`}
    >
      {stil.t}
    </span>
  );
}
