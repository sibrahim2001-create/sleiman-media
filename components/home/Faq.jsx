"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const FRAGEN = [
  {
    q: "Was kostet ein Pilotprojekt?",
    a: "Das hängt vom Umfang des Prozesses ab. Die kostenlose Prozessanalyse gibt Ihnen zuerst eine klare Einordnung – ein konkretes, unverbindliches Angebot folgt erst danach.",
  },
  {
    q: "Wie viel Aufwand entsteht für unser Team?",
    a: "Minimal. Wir brauchen ein kurzes Erstgespräch und Zugang zu den relevanten Abläufen. Den Rest übernehmen wir – Ihr Tagesgeschäft läuft weiter wie gewohnt.",
  },
  {
    q: "Wie lange dauert die Einführung?",
    a: "Der Pilot startet bewusst schlank an einem klar abgegrenzten Prozess. Erste Ergebnisse sind häufig innerhalb weniger Wochen sichtbar – erweitert wird erst bei sichtbarem Nutzen.",
  },
  {
    q: "Was passiert mit unseren Daten?",
    a: "Kunden- und Betriebsdaten werden sorgsam und nach den Grundsätzen der DSGVO behandelt. Es werden keine Daten ungefragt weitergegeben oder für andere Zwecke genutzt.",
  },
  {
    q: "Brauchen wir dafür neue Software?",
    a: "Nein. Kein vollständiger Systemwechsel und kein neues ERP. Unsere Systeme docken an das an, was Sie heute schon nutzen – E-Mail, Telefonnotizen, Ihre Vorlagen.",
  },
  {
    q: "Welche Programme und Schnittstellen werden unterstützt?",
    a: "Wir arbeiten mit gängigen Büroprogrammen, E-Mail-Anbietern, Cloud-Speichern und vielen branchenüblichen Tools. Konkrete Schnittstellen klären wir in der Prozessanalyse.",
  },
  {
    q: "Was, wenn die KI einen Fehler macht?",
    a: "Das System bereitet Vorschläge und Entwürfe vor – nichts wird eigenständig versendet. Ihr Team prüft und gibt wichtige Vorgänge frei, so bleiben Fehler kontrollierbar.",
  },
  {
    q: "Ist das auch für kleinere Betriebe geeignet?",
    a: "Ja, gerade dort. Schon ein einzelner Engpass – etwa Anfragen, Angebote oder Rechnungen – reicht, um sinnvoll zu starten.",
  },
  {
    q: "Müssen wir gleich mehrere Systeme einsetzen?",
    a: "Nein. Wir empfehlen ein primäres System am größten Engpass. Weitere werden erst ergänzt, wenn der Nutzen klar sichtbar ist.",
  },
  {
    q: "Was, wenn sich ein Pilot nicht lohnt?",
    a: "Dann sagen wir das ehrlich. Zeigt die Analyse keinen klaren Nutzen, raten wir vom Einsatz ab – ohne Verpflichtung.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <Section id="faq">
      <SectionHeading
        eyebrow="Häufige Fragen"
        title={
          <>
            Kurz und <span className="text-primary">ehrlich beantwortet.</span>
          </>
        }
      />
      <Reveal delay={0.05} className="mx-auto mt-12 max-w-3xl">
        <div className="space-y-3">
          {FRAGEN.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl bg-[#0B1F3A]/50 ring-1 ring-white/6"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-semibold text-[#F8FAFC]">
                    {item.q}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary ring-1 ring-primary/25">
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>
                {isOpen ? (
                  <div className="px-6 pb-5">
                    <p className="text-sm leading-relaxed text-[#CBD5E1]">
                      {item.a}
                    </p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}
