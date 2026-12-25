import { ArrowRight, Mail, Phone, ShieldCheck } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCta() {
  return (
    <Section id="kontakt">
      <div className="absolute inset-0 hero-glow opacity-50" aria-hidden />
      <Reveal className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl">
            Den größten Engpass erkennen –{" "}
            <span className="text-primary text-glow">
              kostenlos und unverbindlich.
            </span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#CBD5E1]">
            In wenigen Minuten sehen Sie Ihren größten Engpass und den passende
            System – unverbindlich, kostenlos und ohne Verpflichtung.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="/analyse"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-4 text-sm font-semibold text-white shadow-[0_0_45px_-12px_rgba(30,136,255,0.8)] transition-all hover:bg-[#3b97ff]"
            >
              Kostenlose Prozessanalyse starten
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
          <div className="mx-auto mt-10 flex max-w-2xl flex-col items-center gap-5 rounded-2xl bg-[#0B1F3A]/55 p-6 ring-1 ring-white/10 sm:flex-row sm:justify-between">
            <p className="flex items-center gap-2.5 text-sm text-[#CBD5E1]">
              <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
              Unverbindlich &amp; kostenlos – KI nur mit Ihrer Freigabe.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="mailto:kontakt@sleiman-systems.de"
                className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium text-[#F8FAFC] ring-1 ring-white/10 transition-colors hover:ring-primary/30"
              >
                <Mail className="h-4 w-4 text-primary" />{" "}
                kontakt@sleiman-systems.de
              </a>
              <a
                href="tel:+4917620440657"
                className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium text-[#F8FAFC] ring-1 ring-white/10 transition-colors hover:ring-primary/30"
              >
                <Phone className="h-4 w-4 text-primary" /> +49 176 20440657
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
