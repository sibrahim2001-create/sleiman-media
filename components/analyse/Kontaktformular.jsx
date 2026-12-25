"use client";

import { useState } from "react";
import {
  EMAIL_MUSTER,
  erstelleAnfrage,
  sendeAnfrage,
} from "@/lib/analyse/anfrage";
import { trackConversion, trackTerminbuchung } from "@/lib/tracking";
import { Karte } from "@/components/analyse/Bausteine";
import {
  ArrowRight,
  CircleCheck,
  FileDown,
  Info,
  LoaderCircle,
} from "lucide-react";

export function Kontaktformular({ data }) {
  const [kontakt, setKontakt] = useState({
    firmenname: data.firmenname || "",
    ansprechpartner: data.ansprechpartner || "",
    email: data.email || "",
    telefon: data.telefon || "",
  });
  const [einwilligung, setEinwilligung] = useState(false);
  const [aktiv, setAktiv] = useState(null);
  const [gesendet, setGesendet] = useState(false);
  const [fehler, setFehler] = useState(null);
  const aendern = (feld) => (event) =>
    setKontakt((prev) => ({ ...prev, [feld]: event.target.value }));

  // Druckt nur. Es werden dabei keine Angaben übertragen.
  const pdfDrucken = () => {
    setFehler(null);
    setAktiv("pdf");
    setTimeout(() => {
      window.print();
      setAktiv(null);
    }, 150);
  };

  const absenden = async () => {
    setFehler(null);
    if (!EMAIL_MUSTER.test(kontakt.email.trim())) {
      setFehler("Bitte geben Sie eine gültige E-Mail-Adresse an.");
      return;
    }
    if (!einwilligung) {
      setFehler("Bitte stimmen Sie der Verarbeitung Ihrer Daten zu.");
      return;
    }
    setAktiv("beratung");
    try {
      await sendeAnfrage(erstelleAnfrage(data, kontakt, einwilligung));
      trackTerminbuchung("analyse");
      trackConversion("auswertungsgespraech_angefragt", "analyse");
      setGesendet(true);
    } catch (error) {
      setFehler(error?.message || "Es ist ein Fehler aufgetreten.");
    } finally {
      setAktiv(null);
    }
  };

  return gesendet ? (
    <Karte className="text-center">
      <CircleCheck className="mx-auto h-10 w-10 text-emerald-400" />
      <h3 className="mt-3 font-display text-xl font-bold text-[#F8FAFC]">
        Vielen Dank – Ihre Anfrage ist eingegangen
      </h3>
      <p className="mt-2 text-sm text-[#CBD5E1]">
        Wir melden uns zeitnah für Ihr kostenloses Auswertungsgespräch.
      </p>
    </Karte>
  ) : (
    <Karte className="border border-primary/20">
      <h3 className="font-display text-2xl font-extrabold text-[#F8FAFC]">
        Ihr nächster Schritt: kostenloses Auswertungsgespräch
      </h3>
      <p className="mt-2 text-sm text-[#CBD5E1]">
        Wir gehen Ihr Ergebnis gemeinsam durch und richten Ihren Pilot startklar
        ein. Einfach Kontaktdaten eintragen, wir melden uns.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {[
          "100 % kostenlos",
          "Unverbindlich",
          "ca. 15 Minuten",
          "Keine Vorkenntnisse nötig",
        ].map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-[#CBD5E1] ring-1 ring-white/10"
          >
            <CircleCheck className="h-3.5 w-3.5 text-emerald-400" /> {item}
          </span>
        ))}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-[#94A3B8]">
            Firma
          </label>
          <input
            value={kontakt.firmenname}
            onChange={aendern("firmenname")}
            placeholder="Mustermann GmbH"
            className="w-full rounded-lg border border-white/10 bg-[#050B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] outline-none placeholder:text-[#6B7280] focus:border-primary/50"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#94A3B8]">
            Ansprechpartner
          </label>
          <input
            value={kontakt.ansprechpartner}
            onChange={aendern("ansprechpartner")}
            placeholder="Vor- und Nachname"
            className="w-full rounded-lg border border-white/10 bg-[#050B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] outline-none placeholder:text-[#6B7280] focus:border-primary/50"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#94A3B8]">
            E-Mail <span className="text-primary">*</span>
          </label>
          <input
            type="email"
            value={kontakt.email}
            onChange={aendern("email")}
            placeholder="name@firma.de"
            className="w-full rounded-lg border border-white/10 bg-[#050B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] outline-none placeholder:text-[#6B7280] focus:border-primary/50"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#94A3B8]">
            Telefon <span className="text-[#6B7280]">(optional)</span>
          </label>
          <input
            value={kontakt.telefon}
            onChange={aendern("telefon")}
            placeholder="+49 ..."
            className="w-full rounded-lg border border-white/10 bg-[#050B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] outline-none placeholder:text-[#6B7280] focus:border-primary/50"
          />
        </div>
      </div>
      <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#94A3B8]">
        <input
          type="checkbox"
          checked={einwilligung}
          onChange={(event) => setEinwilligung(event.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-[#050B14] accent-primary"
        />
        <span>
          Ich stimme zu, dass meine Angaben zur Bearbeitung meiner Anfrage
          gespeichert und verarbeitet werden. Weitere Informationen in der{" "}
          <a
            href="/datenschutz"
            target="_blank"
            className="text-primary underline underline-offset-2"
          >
            Datenschutzerklärung
          </a>
          .
        </span>
      </label>
      {fehler && (
        <p className="mt-3 flex items-center gap-2 rounded-lg bg-red-400/10 px-3.5 py-2.5 text-sm text-red-400 ring-1 ring-red-400/20">
          <Info className="h-4 w-4 shrink-0" />
          {fehler}
        </p>
      )}
      <div className="mt-5">
        <button
          type="button"
          onClick={absenden}
          disabled={aktiv !== null}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-bold text-white shadow-[0_0_40px_-10px_rgba(30,136,255,0.8)] transition hover:bg-[#3b97ff] disabled:opacity-60"
        >
          {aktiv === "beratung" ? (
            <>
              <LoaderCircle className="h-5 w-5 animate-spin" /> Wird gesendet
              ...
            </>
          ) : (
            <>
              Kostenloses Gespräch sichern <ArrowRight className="h-5 w-5" />
            </>
          )}
        </button>
      </div>
      <div className="mt-4 text-center">
        <button
          type="button"
          onClick={pdfDrucken}
          disabled={aktiv !== null}
          className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#94A3B8] underline underline-offset-2 transition hover:text-[#CBD5E1] disabled:opacity-60"
        >
          {aktiv === "pdf" ? (
            <>
              <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> ...
            </>
          ) : (
            <>
              <FileDown className="h-3.5 w-3.5" /> Lieber nur das Ergebnis als
              PDF speichern
            </>
          )}
        </button>
      </div>
    </Karte>
  );
}
