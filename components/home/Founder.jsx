import { Wrench } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Founder() {
  return (
    <Section id="gruender">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="mx-auto w-full max-w-sm">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#0B1F3A] ring-1 ring-primary/15">
              <img
                src="/ibrahim_business_portrait-768.webp"
                srcSet="/ibrahim_business_portrait-480.webp 480w, /ibrahim_business_portrait-768.webp 768w, /ibrahim_business_portrait-1024.webp 1024w"
                sizes="(max-width: 1023px) 90vw, 420px"
                width={768}
                height={960}
                loading="lazy"
                decoding="async"
                alt="Ibrahim Sleiman, Gründer von Sleiman Systems, im Business-Porträt."
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-primary ring-1 ring-primary/20">
              <Wrench className="h-3.5 w-3.5" />
              Gründer
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl">
              Aus der Praxis gedacht.{" "}
              <span className="text-primary">
                Für echte Unternehmensabläufe entwickelt.
              </span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#CBD5E1]">
              Ibrahim Sleiman – gelernter Elektroniker für Betriebstechnik –
              gründete Sleiman Systems mit einer klaren Überzeugung: KI muss
              dort ansetzen, wo sie echte Prozesse entlastet, nicht nur
              beeindruckt. Von der Anfrage über das Angebot bis zur Rechnung –
              jedes System wurde aus dem Arbeitsalltag heraus entwickelt.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
              Das Besondere: Sleiman Systems nutzt die eigenen Systeme selbst –
              als erste und härteste Referenz. Was bei uns nicht funktioniert,
              kommt nicht zum Kunden.
            </p>
            <div className="mt-8">
              <p className="font-display text-lg font-bold text-[#F8FAFC]">
                Ibrahim Sleiman
              </p>
              <p className="text-sm font-medium text-primary">
                Gründer – Sleiman Systems
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
