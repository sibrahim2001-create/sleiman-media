"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Zap, X } from "lucide-react";
import Link from "next/link";

function Logo({ onClick }) {
  return (
    <Link
      href="/#top"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5"
      aria-label="Sleiman Systems Startseite"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/30 transition-colors group-hover:bg-primary/25">
        <Zap className="h-5 w-5 text-primary" strokeWidth={2.4} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-bold tracking-tight text-[#F8FAFC]">
          Sleiman <span className="text-primary">Systems</span>
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B7280]">
          Diagnose &amp; Systeme
        </span>
      </span>
    </Link>
  );
}

const SECTIONS = [
  {
    id: "beispiel",
    label: "Beispiel",
  },
  {
    id: "systeme",
    label: "Systeme",
  },
  {
    id: "schritte",
    label: "Ablauf",
  },
  {
    id: "gruender",
    label: "Gründer",
  },
  {
    id: "faq",
    label: "FAQ",
  },
];

const LOESUNGEN = [
  {
    href: "/kommunikationssystem",
    label: "Kommunikationssystem",
  },
  {
    href: "/auftragssystem",
    label: "Auftragssystem",
  },
  {
    href: "/nachverfolgungssystem",
    label: "Nachverfolgungssystem",
  },
  {
    href: "/prozessanalyse",
    label: "Prozessanalyse",
  },
  {
    href: "/ki-systeme-kmu",
    label: "KI-Systeme für KMU",
  },
];

export function NavHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loesungenOpen, setLoesungenOpen] = useState(false);
  useEffect(() => {
    const e = () => setScrolled(window.scrollY > 20);
    e();
    window.addEventListener("scroll", e, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", e);
  }, []);
  const scrollToSection = (id) => {
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      window.location.href = `/#${id}`;
    }
  };
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3">
      <div
        className={`flex w-full max-w-[1200px] items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${scrolled ? "bg-[#050B14]/85 backdrop-blur-xl ring-1 ring-primary/15 shadow-[0_10px_40px_-16px_rgba(0,0,0,0.8)]" : "bg-[#050B14]/40 backdrop-blur-md ring-1 ring-white/5"}`}
      >
        <Logo onClick={() => setMenuOpen(false)} />
        <nav className="hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setLoesungenOpen(true)}
            onMouseLeave={() => setLoesungenOpen(false)}
          >
            <button
              onClick={() => setLoesungenOpen((prev) => !prev)}
              className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-primary/10 hover:text-[#F8FAFC]"
            >
              Lösungen
              <ChevronDown
                className={`h-4 w-4 transition-transform ${loesungenOpen ? "rotate-180" : ""}`}
              />
            </button>
            {loesungenOpen ? (
              <div className="absolute left-0 top-full w-64 pt-2">
                <div className="rounded-xl bg-[#0B1F3A]/95 p-2 backdrop-blur-xl ring-1 ring-primary/20 shadow-2xl">
                  {LOESUNGEN.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-sm text-[#CBD5E1] transition-colors hover:bg-primary/10 hover:text-[#F8FAFC]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          {SECTIONS?.map((item) => (
            <button
              key={item?.id}
              onClick={() => scrollToSection(item?.id)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-primary/10 hover:text-[#F8FAFC]"
            >
              {item?.label}
            </button>
          ))}
          <a
            href="/wissen"
            className="rounded-lg px-3 py-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-primary/10 hover:text-[#F8FAFC]"
          >
            Wissen
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="/analyse"
            className="hidden items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_30px_-8px_rgba(30,136,255,0.7)] transition-all hover:bg-[#3b97ff] hover:shadow-[0_0_40px_-6px_rgba(30,136,255,0.9)] sm:inline-flex"
          >
            Prozessanalyse
            <ArrowRight className="h-4 w-4" />
          </a>
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#F8FAFC] ring-1 ring-white/10 transition-colors hover:bg-primary/10 lg:hidden"
            aria-label="Menü öffnen"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <div className="absolute inset-x-4 top-[68px] rounded-2xl bg-[#0B1F3A]/95 p-3 backdrop-blur-xl ring-1 ring-primary/20 shadow-2xl lg:hidden">
          <div className="grid grid-cols-2 gap-1">
            {SECTIONS?.map((item) => (
              <button
                key={item?.id}
                onClick={() => scrollToSection(item?.id)}
                className="rounded-lg px-3 py-3 text-left text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-primary/10 hover:text-[#F8FAFC]"
              >
                {item?.label}
              </button>
            ))}
          </div>
          <div className="mt-2 border-t border-white/10 pt-2">
            <span className="px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B7280]">
              Lösungen
            </span>
            <div className="mt-1 grid grid-cols-2 gap-1">
              {LOESUNGEN.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-left text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-primary/10 hover:text-[#F8FAFC]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/wissen"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-left text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-primary/10 hover:text-[#F8FAFC]"
              >
                Wissen
              </a>
            </div>
          </div>
          <a
            href="/analyse"
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white"
          >
            Kostenlose Prozessanalyse
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      ) : null}
    </header>
  );
}
