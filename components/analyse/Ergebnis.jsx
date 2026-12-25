"use client";

import {
  Badge,
  DATENLAGE_FARBEN,
  DATENLAGE_TEXTE,
  HerkunftBadge,
  Karte,
} from "@/components/analyse/Bausteine";
import { STATUS_TEXTE } from "@/lib/analyse/daten";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { berechneAnalyse } from "@/lib/analyse/berechnung";
import {
  ArrowRight,
  CircleArrowRight,
  CircleCheck,
  Clock,
  Gauge,
  Info,
  RotateCcw,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
  TriangleAlert,
  Zap,
} from "lucide-react";
import { Kontaktformular } from "@/components/analyse/Kontaktformular";
import {
  findeVergleichswert,
  vergleichbarkeitText,
} from "@/lib/analyse/benchmarks";
import { formatEuro, formatStunden, formatZahl } from "@/lib/analyse/format";

function BewertungsDetails({ res }) {
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge className="bg-white/5 text-[#CBD5E1] ring-white/10">
          Bedarf {res.need}/100
        </Badge>
        <Badge className="bg-white/5 text-[#CBD5E1] ring-white/10">
          Datenlage {res.confidence}/100
        </Badge>
        <Badge className={DATENLAGE_FARBEN[res.roi]}>
          {DATENLAGE_TEXTE[res.roi]}
        </Badge>
        <Badge className="bg-white/5 text-[#CBD5E1] ring-white/10">
          {STATUS_TEXTE[res.state]}
        </Badge>
      </div>
      <div className="space-y-2">
        {res.faktoren
          .filter((item) => item.gewicht > 0)
          .map((item) => (
            <div key={item.key} className="flex items-center gap-3">
              <div className="w-40 shrink-0 text-xs text-[#94A3B8]">
                {item.label}
              </div>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
                <div
                  className={`h-full rounded-full ${item.vorhanden ? "bg-primary" : "bg-white/10"}`}
                  style={{
                    width: `${item.wert ?? 0}%`,
                  }}
                />
              </div>
              <div className="w-24 shrink-0 text-right text-[11px] text-[#6B7280]">
                {item.vorhanden ? `${item.wert}/100` : "unspecified"}
              </div>
            </div>
          ))}
      </div>
      {res.fehlend.length > 0 && (
        <p className="mt-3 text-xs text-[#6B7280]">
          Noch offen: {res.fehlend.join(" · ")}
        </p>
      )}
    </div>
  );
}

export function Ergebnis({ data, onReset }) {
  const { primaer, zweit, keinFit, insufficient, revenue, vertriebIstPrimary } =
    useMemo(() => berechneAnalyse(data), [data]);
  if (keinFit || !primaer) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="text-center">
          <Search className="mx-auto h-10 w-10 text-[#6B7280]" />
          <h2 className="mt-4 font-display text-2xl font-extrabold text-[#F8FAFC]">
            Kein deutlicher Engpass erkennbar
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-[#CBD5E1]">
            Auf Basis Ihrer Angaben läuft vieles bereits rund – wir erfinden
            hier bewusst keine Zahlen. Gern schauen wir in einem kurzen Gespräch
            gemeinsam auf Details.
          </p>
        </div>
        <div className="mt-8">
          <Kontaktformular data={data} />
        </div>
        <div className="mt-8 text-center">
          <button
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs text-[#6B7280] transition hover:text-[#94A3B8]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Neu starten
          </button>
        </div>
      </div>
    );
  }
  const bereich = primaer.area;
  const zeit = primaer.zeit;
  const tempo = primaer.velocity;
  const kapazitaet = primaer.capacity;
  const vergleich = findeVergleichswert({
    area: bereich.key,
  });
  const stundenHeute = zeit.baseHMonat;
  const stundenFrei = zeit.szenarien?.realistisch ?? null;
  const angebotsvolumen =
    revenue.offers !== null && revenue.avgOfferValue !== null
      ? revenue.offers * revenue.avgOfferValue
      : null;
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:py-14">
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-4 py-1.5 text-sm font-semibold text-emerald-400 ring-1 ring-emerald-400/20">
          <CircleCheck className="h-4 w-4" /> Ihr Ergebnis
        </span>
        <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight text-[#F8FAFC] sm:text-4xl">
          Größter Engpass: <span className="text-primary">{bereich.label}</span>
        </h1>
        {primaer.customerPriorityLabel && (
          <p className="mx-auto mt-3 max-w-lg text-sm text-[#CBD5E1]">
            Sie haben diesen Bereich als{" "}
            <span className="font-semibold text-[#F8FAFC]">
              {primaer.customerPriorityLabel.toLowerCase()}
            </span>{" "}
            eingestuft – genau hier setzen wir an.
          </p>
        )}
      </div>
      {insufficient && (
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-5">
          <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <div>
            <div className="text-sm font-bold text-[#F8FAFC]">
              Für belastbare Zahlen fehlen noch Angaben
            </div>
            <p className="mt-1 text-sm text-[#CBD5E1]">
              Menge oder Zeit sind noch offen („unspecified"). Die Richtung ist
              klar, die genauen Werte gehen wir im Auswertungsgespräch gemeinsam
              durch – wir erfinden hier keine Zahlen.
            </p>
          </div>
        </div>
      )}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <motion.div
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="rounded-2xl bg-[#0B1F3A]/60 p-6 text-center ring-1 ring-white/5"
        >
          <Clock className="mx-auto h-6 w-6 text-primary" />
          <div className="mt-3 font-display text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
            {stundenHeute !== null
              ? formatStunden(stundenHeute)
              : "unspecified"}
          </div>
          <div className="mt-1 text-xs text-[#94A3B8]">
            manuelle Büroarbeit / Monat
          </div>
        </motion.div>
        <motion.div
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.08,
          }}
          className="rounded-2xl bg-[#0B1F3A]/60 p-6 text-center ring-1 ring-emerald-400/20"
        >
          <Gauge className="mx-auto h-6 w-6 text-emerald-400" />
          <div className="mt-3 font-display text-3xl font-extrabold text-emerald-400 sm:text-4xl">
            {stundenFrei !== null ? formatStunden(stundenFrei) : "unspecified"}
          </div>
          <div className="mt-1 text-xs text-[#94A3B8]">
            realistisch freisetzbar / Monat
          </div>
        </motion.div>
        <motion.div
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.16,
          }}
          className="rounded-2xl bg-[#0B1F3A]/60 p-6 text-center ring-1 ring-white/5"
        >
          <TrendingUp className="mx-auto h-6 w-6 text-primary" />
          <div className="mt-3 font-display text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
            {angebotsvolumen !== null ? formatEuro(angebotsvolumen) : "–"}
          </div>
          <div className="mt-1 text-xs text-[#94A3B8]">
            {angebotsvolumen !== null
              ? "Angebotsvolumen / Monat*"
              : "Umsatzpotenzial nur für Vertrieb"}
          </div>
        </motion.div>
      </div>
      <div className="mt-6 rounded-2xl border border-primary/25 bg-primary/[0.07] p-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
              <Target className="h-4 w-4" /> Empfohlener Einstieg
            </div>
            <div className="mt-1.5 font-display text-2xl font-extrabold text-[#F8FAFC]">
              {bereich.system}
            </div>
            <p className="mt-1 max-w-xl text-sm text-[#CBD5E1]">
              {bereich.warum}
            </p>
          </div>
          <a
            href="#gespraech"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-base font-bold text-white shadow-[0_0_40px_-10px_rgba(30,136,255,0.8)] transition hover:bg-[#3b97ff]"
          >
            Lösung ansehen <ArrowRight className="h-5 w-5" />
          </a>
        </div>
        {zweit && (
          <div className="mt-4 border-t border-white/10 pt-4 text-sm text-[#94A3B8]">
            Später sinnvoll:{" "}
            <span className="font-semibold text-[#CBD5E1]">
              {zweit.area.system}
            </span>{" "}
            – ein weiterer bestätigter Hebel im Bereich{" "}
            <span className="font-semibold text-[#CBD5E1]">
              {zweit.area.label}
            </span>
            . Modular ergänzbar, sobald das erste System läuft.
          </div>
        )}
      </div>
      <div className="mt-10 space-y-6">
        <Karte>
          <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#F8FAFC]">
            <ShieldCheck className="h-4 w-4 text-primary" /> Nachvollziehbare
            Bewertung
          </div>
          <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#94A3B8]">
            Engpass: {bereich.label}
          </div>
          <BewertungsDetails res={primaer} />
          {zweit && (
            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#94A3B8]">
                Später sinnvoll: {zweit.area.label}
              </div>
              <BewertungsDetails res={zweit} />
            </div>
          )}
        </Karte>
        {zeit.szenarien && (
          <Karte>
            <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#F8FAFC]">
              <Clock className="h-4 w-4 text-primary" /> Freisetzbare Zeit – 3
              Szenarien
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                {
                  t: "Konservativ",
                  v: zeit.szenarien.konservativ,
                  p: bereich.caps.konservativ,
                },
                {
                  t: "Realistisch",
                  v: zeit.szenarien.realistisch,
                  p: bereich.caps.realistisch,
                  hl: true,
                },
                {
                  t: "Hoch",
                  v: zeit.szenarien.hoch,
                  p: bereich.caps.hoch,
                },
              ].map((item) => (
                <div
                  key={item.t}
                  className={`rounded-xl p-4 text-center ring-1 ${item.hl ? "bg-emerald-400/10 ring-emerald-400/25" : "bg-white/[0.02] ring-white/10"}`}
                >
                  <div className="text-xs text-[#94A3B8]">
                    {item.t} · {item.p} %
                  </div>
                  <div
                    className={`mt-1 font-display text-xl font-extrabold ${item.hl ? "text-emerald-400" : "text-[#F8FAFC]"}`}
                  >
                    {formatStunden(item.v)}
                  </div>
                  <div className="text-[10px] text-[#6B7280]">pro Monat</div>
                </div>
              ))}
            </div>
            {zeit.liveText && (
              <p className="mt-3 text-xs text-[#94A3B8]">{zeit.liveText}</p>
            )}
            <p className="mt-2 text-xs text-[#6B7280]">
              Automatisierungsgrade je Prozess unterschiedlich. Aktivzeit
              (Bearbeitung), nicht Durchlaufzeit. Verantwortungskritische
              Entscheidungen bleiben beim Menschen.
            </p>
          </Karte>
        )}
        {tempo &&
          (tempo.vorgangstageProMonat !== null || tempo.loops !== null) && (
            <Karte>
              <div className="mb-1 flex items-center gap-2 text-sm font-bold text-[#F8FAFC]">
                <Gauge className="h-4 w-4 text-primary" />{" "}
                Prozessgeschwindigkeit
              </div>
              <div className="mb-4 text-xs text-[#94A3B8]">
                {tempo.phaseLabel}
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl bg-white/[0.02] p-4 ring-1 ring-white/10">
                  <div className="text-xs text-[#94A3B8]">
                    Durchlaufzeit heute
                  </div>
                  <div className="mt-1 font-display text-xl font-extrabold text-[#F8FAFC]">
                    {tempo.tageProVorgangHeute !== null
                      ? `${formatZahl(tempo.tageProVorgangHeute)} Tage`
                      : "unspecified"}
                  </div>
                  <div className="mt-1">
                    <HerkunftBadge kind="ihre" />
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.02] p-4 ring-1 ring-white/10">
                  <div className="text-xs text-[#94A3B8]">
                    Ziel-Durchlaufzeit
                  </div>
                  <div className="mt-1 font-display text-xl font-extrabold text-emerald-400">
                    {tempo.zielTageProVorgang !== null
                      ? `${formatZahl(tempo.zielTageProVorgang)} Tage`
                      : "–"}
                  </div>
                  <div className="mt-1">
                    <HerkunftBadge kind="szenario" />
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.02] p-4 ring-1 ring-white/10">
                  <div className="text-xs text-[#94A3B8]">
                    Betroffene Vorgänge / Monat
                  </div>
                  <div className="mt-1 font-display text-xl font-extrabold text-[#F8FAFC]">
                    {tempo.betroffeneVorgaenge !== null
                      ? formatZahl(tempo.betroffeneVorgaenge)
                      : "unspecified"}
                  </div>
                  <div className="mt-1">
                    <HerkunftBadge kind="ihre" />
                  </div>
                </div>
                <div className="rounded-xl bg-emerald-400/10 p-4 ring-1 ring-emerald-400/25">
                  <div className="text-xs text-[#94A3B8]">Kürzer / Monat</div>
                  <div className="mt-1 font-display text-xl font-extrabold text-emerald-400">
                    {tempo.vorgangstageProMonat !== null
                      ? `${formatZahl(tempo.vorgangstageProMonat)} Vorgangstage`
                      : "–"}
                  </div>
                  <div className="mt-1">
                    <HerkunftBadge kind="szenario" />
                  </div>
                </div>
              </div>
              {tempo.loops !== null && (
                <p className="mt-3 text-xs text-[#94A3B8]">
                  Ø {formatZahl(tempo.loops)} Rückfrage-Schleifen je Vorgang –
                  jede Schleife kostet zusätzliche Durchlaufzeit.
                </p>
              )}
              <p className="mt-2 text-xs text-[#6B7280]">
                Beeinflussbarkeit dieser Phase:{" "}
                {tempo.influenceability === "DIREKT"
                  ? "direkt beeinflussbar"
                  : tempo.influenceability === "TEILWEISE"
                    ? "teilweise beeinflussbar"
                    : "kaum durch Software beeinflussbar (nur transparent gemacht)"}
                . Durchlaufzeit ist Kalenderzeit, nicht Bearbeitungszeit –
                beides wird getrennt ausgewiesen.
              </p>
            </Karte>
          )}
        {kapazitaet && kapazitaet.zusatzKapazitaet !== null && (
          <Karte>
            <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#F8FAFC]">
              <TrendingUp className="h-4 w-4 text-primary" /> Theoretische
              Bearbeitungskapazität
            </div>
            <div className="rounded-xl bg-white/[0.02] p-4 ring-1 ring-white/10">
              <div className="text-xs text-[#94A3B8]">
                Zusätzlich bearbeitbare Vorgänge / Monat
              </div>
              <div className="mt-1 font-display text-2xl font-extrabold text-[#F8FAFC]">
                +{formatZahl(kapazitaet.zusatzKapazitaet)} Vorgänge
              </div>
              <div className="mt-1">
                <HerkunftBadge kind="szenario" />
              </div>
            </div>
            <p className="mt-3 text-xs text-[#6B7280]">
              Theoretische Bearbeitungskapazität aus der freigesetzten Zeit –
              kein automatischer Mehrumsatz, sondern zusätzlicher Spielraum für
              dasselbe Team.
            </p>
          </Karte>
        )}
        {revenue.hasData && (
          <Karte>
            <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#F8FAFC]">
              <TrendingUp className="h-4 w-4 text-primary" /> Vertrieb &amp;
              Follow-up
              {!vertriebIstPrimary && (
                <span className="ml-1 rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-[#94A3B8] ring-1 ring-white/10">
                  optional, später
                </span>
              )}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-white/[0.02] p-4 ring-1 ring-white/10">
                <div className="text-xs text-[#94A3B8]">
                  Angebote werden Auftrag
                </div>
                <div className="mt-1 font-display text-2xl font-extrabold text-[#F8FAFC]">
                  {revenue.closeRatePct !== null
                    ? `${formatZahl(revenue.closeRatePct)} von 100`
                    : "unspecified"}
                </div>
                <div className="mt-1">
                  <HerkunftBadge kind="ihre" />
                </div>
              </div>
              <div className="rounded-xl bg-white/[0.02] p-4 ring-1 ring-white/10">
                <div className="text-xs text-[#94A3B8]">
                  Angebote mit Follow-up
                </div>
                <div className="mt-1 font-display text-2xl font-extrabold text-[#F8FAFC]">
                  {revenue.followUpCoveragePct !== null
                    ? `${formatZahl(revenue.followUpCoveragePct)} von 100`
                    : "unspecified"}
                </div>
                <div className="mt-1">
                  <HerkunftBadge kind="ihre" />
                </div>
              </div>
            </div>
            {revenue.unfollowedOfferVolume !== null && (
              <div className="mt-3 rounded-xl bg-amber-400/[0.06] p-4 ring-1 ring-amber-400/20">
                <div className="text-xs text-[#94A3B8]">
                  {revenue.unfollowedOffers !== null
                    ? `${formatZahl(revenue.unfollowedOffers)} Angebote`
                    : "Ein Teil der Angebote"}{" "}
                  ohne geregelten Follow-up-Prozess
                </div>
                <div className="mt-1 font-display text-2xl font-extrabold text-amber-400">
                  {formatEuro(revenue.unfollowedOfferVolume)}
                </div>
                <div className="mt-1 text-[11px] text-[#6B7280]">
                  Angebotsvolumen ohne geregelten Follow-up-Prozess (kein
                  verlorener Umsatz, sondern ungenutzter Spielraum)
                </div>
              </div>
            )}
            {revenue.szenarien.length > 0 && (
              <div className="mt-4">
                <div className="mb-2 text-xs font-semibold text-[#94A3B8]">
                  Was zusätzliche gewonnene Aufträge pro Monat bedeuten
                  {revenue.avgWonValue !== null && (
                    <> (× Ø Auftragswert {formatEuro(revenue.avgWonValue)})</>
                  )}
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {revenue.szenarien.map((item) => (
                    <div
                      key={item.n}
                      className="rounded-xl bg-white/[0.02] p-4 text-center ring-1 ring-white/10"
                    >
                      <div className="text-xs text-[#94A3B8]">
                        +{item.n} {item.n === 1 ? "Auftrag" : "Aufträge"} /
                        Monat
                      </div>
                      <div className="mt-1 font-display text-xl font-extrabold text-emerald-400">
                        +{formatEuro(item.zusatz)}
                      </div>
                      <div className="mt-1">
                        <HerkunftBadge kind="szenario" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <p className="mt-3 text-xs text-[#6B7280]">
              Szenariorechnung auf Basis Ihrer Angaben – kein garantierter
              Umsatz.
            </p>
          </Karte>
        )}
        {vergleich && (
          <Karte>
            <div className="mb-1 flex flex-wrap items-center gap-2 text-sm font-bold text-[#F8FAFC]">
              <Info className="h-4 w-4 text-primary" /> Externer Vergleich{" "}
              <HerkunftBadge kind="extern" />
            </div>
            <div className="mb-3 text-xs text-[#94A3B8]">
              {vergleichbarkeitText(vergleich.confidence)}
            </div>
            <div className="rounded-xl bg-white/[0.02] p-4 ring-1 ring-white/10">
              <div className="text-sm font-semibold text-[#F8FAFC]">
                {vergleich.entry.metric_name}
              </div>
              <div className="mt-1 font-display text-xl font-extrabold text-[#F8FAFC]">
                {vergleich.entry.metric_value !== null
                  ? `${formatZahl(vergleich.entry.metric_value)} ${vergleich.entry.unit}`
                  : vergleich.entry.metric_range_low !== null &&
                      vergleich.entry.metric_range_high !== null
                    ? `${formatZahl(vergleich.entry.metric_range_low)}–${formatZahl(vergleich.entry.metric_range_high)} ${vergleich.entry.unit}`
                    : vergleich.entry.unit}
              </div>
              <div className="mt-1 text-[11px] text-[#6B7280]">
                {vergleich.entry.source_organization} ·{" "}
                {vergleich.entry.source_title} (
                {vergleich.entry.publication_year})
              </div>
            </div>
            <details className="mt-3">
              <summary className="cursor-pointer text-xs font-semibold text-primary">
                Quelle &amp; Einordnung
              </summary>
              <div className="mt-2 space-y-2 text-xs text-[#94A3B8]">
                <p>{vergleich.entry.notes}</p>
                {vergleich.entry.prohibited_usage.length > 0 && (
                  <ul className="list-disc space-y-1 pl-4">
                    {vergleich.entry.prohibited_usage.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                )}
                {vergleich.entry.sample_size && (
                  <p className="text-[#6B7280]">
                    Stichprobe: {vergleich.entry.sample_size} ·{" "}
                    {vergleich.entry.country_or_region}
                  </p>
                )}
              </div>
            </details>
            <p className="mt-3 text-xs text-[#6B7280]">
              Externer Vergleichswert zur Einordnung – keine 1:1-Übertragung auf
              Ihren Betrieb.
            </p>
          </Karte>
        )}
        <Karte>
          <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#F8FAFC]">
            <CircleArrowRight className="h-4 w-4 text-primary" /> So sieht der
            Prozess aus
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                t: "Heute",
                v: bereich.ziel.heute,
                c: "ring-white/10 bg-white/[0.02]",
              },
              {
                t: "Mit Sleiman Systems",
                v: bereich.ziel.system,
                c: "ring-primary/25 bg-primary/[0.06]",
              },
              {
                t: "Ergebnis",
                v: bereich.ziel.ergebnis,
                c: "ring-emerald-400/25 bg-emerald-400/[0.06]",
              },
            ].map((item) => (
              <div key={item.t} className={`rounded-xl p-4 ring-1 ${item.c}`}>
                <div className="text-xs font-semibold uppercase tracking-wide text-[#94A3B8]">
                  {item.t}
                </div>
                <p className="mt-1.5 text-sm text-[#E2E8F0]">{item.v}</p>
              </div>
            ))}
          </div>
        </Karte>
        <Karte>
          <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#F8FAFC]">
            <Zap className="h-4 w-4 text-primary" /> Pilot: was wir messen
            (vorher → nachher)
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {bereich.kpis.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-white/[0.02] p-4 ring-1 ring-white/10"
              >
                <div className="text-sm font-semibold text-[#F8FAFC]">
                  {item.label}
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs">
                  <span className="rounded-md bg-white/5 px-2 py-1 text-[#94A3B8]">
                    {item.heute}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#6B7280]" />
                  <span className="rounded-md bg-emerald-400/10 px-2 py-1 text-emerald-400">
                    {item.ziel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Karte>
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#F8FAFC]">
            <ShieldCheck className="h-4 w-4 text-primary" /> Automation first –
            Human by exception
          </div>
          <p className="mt-2 text-sm text-[#CBD5E1]">
            Die Systeme sortieren, strukturieren, übertragen und bereiten vor.
            Entscheidungen und Freigaben bleiben beim Menschen.{" "}
            {bereich.humanException} Niemand wird ersetzt – Ihr Team wird von
            wiederkehrender Büroarbeit entlastet.
          </p>
        </div>
      </div>
      <div id="gespraech" className="mt-10">
        <Kontaktformular data={data} />
      </div>
      <div className="mt-8 text-center">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs text-[#6B7280] transition hover:text-[#94A3B8]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Neue Analyse starten
        </button>
      </div>
    </div>
  );
}
