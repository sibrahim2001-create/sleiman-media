"use client";

import Link from "next/link";
import { Mail, Phone, Zap } from "lucide-react";
import { openCookieSettings } from "@/components/layout/CookieConsent";

function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className="text-left text-sm text-[#CBD5E1] transition-colors hover:text-primary"
    >
      Cookie-Einstellungen
    </button>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-border/60 bg-[#050B14]">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/30">
                <Zap className="h-5 w-5 text-primary" strokeWidth={2.4} />
              </span>
              <span className="font-display text-base font-bold tracking-tight text-[#F8FAFC]">
                Sleiman <span className="text-primary">Systems</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
              Systeme für Anfrage, Angebotsvorbereitung und Einsatzplanung –
              individuell angepasst an Handwerksbetriebe und KMU.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#6B7280]">
              Lösungen
            </span>
            <Link
              href="/kommunikationssystem"
              className="text-sm text-[#CBD5E1] transition-colors hover:text-primary"
            >
              Kommunikationssystem
            </Link>
            <Link
              href="/auftragssystem"
              className="text-sm text-[#CBD5E1] transition-colors hover:text-primary"
            >
              Auftragssystem
            </Link>
            <Link
              href="/nachverfolgungssystem"
              className="text-sm text-[#CBD5E1] transition-colors hover:text-primary"
            >
              Nachverfolgungssystem
            </Link>
            <Link
              href="/ki-systeme-kmu"
              className="text-sm text-[#CBD5E1] transition-colors hover:text-primary"
            >
              KI-Systeme für KMU
            </Link>
            <Link
              href="/wissen"
              className="text-sm text-[#CBD5E1] transition-colors hover:text-primary"
            >
              Wissen
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#6B7280]">
              Kontakt
            </span>
            <a
              href="mailto:kontakt@sleiman-systems.de"
              className="inline-flex items-center gap-2 text-sm text-[#CBD5E1] transition-colors hover:text-primary"
            >
              <Mail className="h-4 w-4 text-primary" />
              kontakt@sleiman-systems.de
            </a>
            <a
              href="tel:+4917620440657"
              className="inline-flex items-center gap-2 text-sm text-[#CBD5E1] transition-colors hover:text-primary"
            >
              <Phone className="h-4 w-4 text-primary" />
              +49 176 20440657
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#6B7280]">
              Rechtliches
            </span>
            <Link
              href="/impressum"
              className="text-sm text-[#CBD5E1] transition-colors hover:text-primary"
            >
              Impressum
            </Link>
            <Link
              href="/datenschutz"
              className="text-sm text-[#CBD5E1] transition-colors hover:text-primary"
            >
              Datenschutz
            </Link>
            <CookieSettingsButton />
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-border/60 pt-6 text-xs text-[#6B7280] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2025 Sleiman Systems. Alle Rechte vorbehalten.</span>
          <span>
            Beispiele und Berechnungen sind Schätzwerte zur Orientierung.
          </span>
        </div>
      </div>
    </footer>
  );
}
