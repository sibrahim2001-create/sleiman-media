import { Reveal } from "@/components/ui/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}) {
  return (
    <Reveal>
      <div
        className={`flex flex-col gap-4 max-w-3xl ${align === "center" ? "text-center mx-auto items-center" : "text-left items-start"}`}
      >
        {eyebrow ? (
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-line" />
            {eyebrow}
          </span>
        ) : null}
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
          {title}
        </h2>
        {description ? (
          <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
