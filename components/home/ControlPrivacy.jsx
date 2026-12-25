import { Lock, ShieldCheck, UserCheck } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const PUNKTE = [
  {
    icon: UserCheck,
    title: "Menschliche Freigabe",
    text: "Das System bereitet vor, versendet aber nichts eigenständig. Wichtige Schritte gibt immer Ihr Team frei.",
  },
  {
    icon: Lock,
    title: "DSGVO-konform gedacht",
    text: "Kunden- und Betriebsdaten werden sorgsam und nach den Grundsätzen der DSGVO behandelt.",
  },
  {
    icon: ShieldCheck,
    title: "Nachvollziehbar",
    text: "Jeder Vorschlag ist einsehbar und überprüfbar – Sie behalten jederzeit den Überblick.",
  },
];

export function ControlPrivacy() {
  return (
    <Section id="kontrolle" alt>
      <SectionHeading
        eyebrow={"Kontrolle & Datenschutz"}
        title={
          <>
            Das System bereitet vor.{" "}
            <span className="text-primary">Ihr Team entscheidet.</span>
          </>
        }
      />
      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
        {PUNKTE.map((item, index) => (
          <Reveal key={item.title} delay={0.08 * index}>
            <div className="flex h-full flex-col rounded-2xl bg-[#0B1F3A]/50 p-7 ring-1 ring-white/6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/12 ring-1 ring-primary/25">
                <item.icon className="h-5 w-5 text-primary" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-[#F8FAFC]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                {item.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
