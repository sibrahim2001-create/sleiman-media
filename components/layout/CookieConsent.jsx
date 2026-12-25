"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

const STORAGE_KEY = "sleiman_cookie_consent_v1";

const OPEN_EVENT = "open-cookie-settings";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    try {
      if (!window.localStorage.getItem(STORAGE_KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
    const openBanner = () => setVisible(true);
    window.addEventListener(OPEN_EVENT, openBanner);
    return () => window.removeEventListener(OPEN_EVENT, openBanner);
  }, []);
  const saveChoice = useCallback((choice) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          choice,
          ts: new Date().toISOString(),
        }),
      );
    } catch {}
    setVisible(false);
  }, []);
  return visible ? (
    <div className="fixed inset-x-0 bottom-0 z-[60] px-4 pb-4 sm:px-6 sm:pb-6">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#0B1F3A]/95 shadow-2xl backdrop-blur-xl">
        <div className="flex items-start gap-4 p-5 sm:p-6">
          <span className="mt-0.5 hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 ring-1 ring-primary/30 sm:flex">
            <Cookie className="h-5 w-5 text-primary" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-[#F8FAFC]">
              Datenschutz &amp; Cookies
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
              Wir verwenden ausschließlich technisch notwendige Cookies, um
              diese Website bereitzustellen. Optionale Cookies setzen wir nur
              mit Ihrer Zustimmung ein. Details finden Sie in der{" "}
              <Link
                href="/datenschutz"
                className="font-semibold text-primary underline-offset-2 hover:underline"
              >
                Datenschutzerklärung
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <button
                onClick={() => saveChoice("all")}
                className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#3b97ff]"
              >
                Alle akzeptieren
              </button>
              <button
                onClick={() => saveChoice("essential")}
                className="inline-flex items-center justify-center rounded-xl bg-white/5 px-5 py-2.5 text-sm font-semibold text-[#CBD5E1] ring-1 ring-white/10 transition-all hover:bg-white/10"
              >
                Nur notwendige
              </button>
            </div>
          </div>
          <button
            onClick={() => saveChoice("essential")}
            aria-label="Schließen"
            className="rounded-lg p-1 text-[#6B7280] transition-colors hover:bg-white/5 hover:text-[#CBD5E1]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  ) : null;
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}
