"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Check,
  ChevronRight,
  CircleCheck,
  FileText,
  Gauge,
  Inbox,
  LayoutList,
  Minus,
  Plug,
  Plus,
  SearchCheck,
  Send,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  UserCheck,
  Workflow,
  Zap,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { trackCtaClick } from "@/lib/tracking";

const STEP_ICONS = [Inbox, LayoutList, SearchCheck, Workflow, UserCheck, Send];

const POINT_ICONS = [
  LayoutList,
  Workflow,
  SearchCheck,
  Gauge,
  Send,
  FileText,
  Bell,
  CircleCheck,
];

function TitleWithAccent({ title, accent }) {
  if (!accent || !title.includes(accent)) {
    return <>{title}</>;
  }
  const [before, after] = title.split(accent);
  return (
    <>
      {before}
      <span className="text-primary">{accent}</span>
      {after}
    </>
  );
}

export function LandingView({ data }) {
  const [openFaq, setOpenFaq] = useState(0);
  const breadcrumbs = [
    {
      name: "Start",
      path: "/",
    },
    {
      name: data.breadcrumb,
      path: data.path,
    },
  ];
  return (
    <div className="relative">
      <section className="relative pt-28 sm:pt-36">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(30,136,255,0.14),transparent)]"
          aria-hidden
        />
        <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-6 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-primary ring-1 ring-primary/20">
                <Sparkles className="h-3.5 w-3.5" />
                {data.eyebrow}
              </span>
              <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-5xl">
                <TitleWithAccent title={data.title} accent={data.titleAccent} />
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
                {data.answer}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href={data.ctaPath}
                  onClick={() => trackCtaClick(data.slug, "hero")}
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 text-sm font-semibold text-white shadow-[0_0_45px_-12px_rgba(30,136,255,0.8)] transition-all hover:bg-[#3b97ff]"
                >
                  {data.ctaLabel}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                {data.secondaryCta ? (
                  <Link
                    href={data.secondaryCta.href}
                    className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-semibold text-[#CBD5E1] ring-1 ring-white/10 transition-colors hover:text-white hover:ring-primary/30"
                  >
                    {data.secondaryCta.label}
                  </Link>
                ) : null}
              </div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#6B7280]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#22D3EE]" />
                  KI bereitet vor · Mensch gibt frei
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#22D3EE]" />
                  Kostenlose Prozessanalyse
                </span>
              </div>
            </div>
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl bg-[#0B1F3A]/60 p-6 ring-1 ring-white/8 sm:p-8">
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/15 blur-[80px]"
                  aria-hidden
                />
                <p className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B7280]">
                  {data.serviceName}
                </p>
                <div className="relative mt-5 space-y-3">
                  <FlowNode
                    icon={Inbox}
                    color="#22D3EE"
                    label="Eingang"
                    sub="Anfrage, Nachricht oder Vorgang"
                  />
                  <FlowConnector />
                  <FlowNode
                    icon={Zap}
                    color="#1E88FF"
                    label="KI bereitet vor"
                    sub="strukturiert, prüft, schlägt vor"
                    highlight
                  />
                  <FlowConnector />
                  <FlowNode
                    icon={UserCheck}
                    color="#F59E0B"
                    label="Mensch gibt frei"
                    sub="Ihr Team prüft und entscheidet"
                  />
                  <FlowConnector />
                  <FlowNode
                    icon={CircleCheck}
                    color="#10B981"
                    label="Erledigt"
                    sub="nachvollziehbar dokumentiert"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative py-14 sm:py-20">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <div className="flex items-start gap-4 rounded-3xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/6 sm:p-10">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EF4444]/12 text-[#EF4444] ring-1 ring-[#EF4444]/25">
              <TriangleAlert className="h-5 w-5" />
            </span>
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#6B7280]">
                Die Herausforderung
              </span>
              <p className="mt-3 max-w-3xl text-lg leading-relaxed text-[#F8FAFC] sm:text-xl">
                {data.problem}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="relative py-4 sm:py-8">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            {data.stepsTitle}
          </h2>
          <ol className="mt-10 grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {data.steps.map((step, index) => {
              const StepIcon = STEP_ICONS[index % STEP_ICONS.length];
              return (
                <li
                  key={step.title}
                  className="relative rounded-2xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/6"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/25">
                      <StepIcon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                      Schritt {index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-[#F8FAFC]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                    {step.text}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      <section className="relative py-14 sm:py-20">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Funktionen im Überblick
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.features.map((item, index) => {
              const PointIcon = POINT_ICONS[index % POINT_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl bg-[#0B1F3A]/40 p-6 ring-1 ring-white/6 transition-colors hover:ring-[#22D3EE]/25"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#22D3EE]/12 text-[#22D3EE] ring-1 ring-[#22D3EE]/25">
                    <PointIcon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="relative py-4 sm:py-8">
        <div className="mx-auto grid w-full max-w-[1200px] gap-4 px-5 sm:px-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-[#0B1F3A]/50 p-8 ring-1 ring-white/6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F59E0B]/12 text-[#F59E0B] ring-1 ring-[#F59E0B]/25">
                <TriangleAlert className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-bold tracking-tight text-[#F8FAFC]">
                Klare Grenzen
              </h2>
            </div>
            <ul className="mt-6 space-y-3">
              {data.limits.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-[#CBD5E1]"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-primary/[0.07] p-8 ring-1 ring-primary/20">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/30">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-bold tracking-tight text-[#F8FAFC]">
                Menschliche Freigabe
              </h2>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-[#CBD5E1]">
              {data.approval}
            </p>
          </div>
        </div>
      </section>
      <section className="relative py-14 sm:py-20">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10B981]/12 text-[#10B981] ring-1 ring-[#10B981]/25">
              <Plug className="h-5 w-5" />
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Mögliche Anbindungen
            </h2>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {data.integrations.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A]/60 px-4 py-2 text-sm text-[#CBD5E1] ring-1 ring-white/8"
              >
                <Check className="h-3.5 w-3.5 text-[#10B981]" />
                {item}
              </span>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#6B7280]">
            Kein Systemwechsel nötig – das System fügt sich in bestehende
            Abläufe ein.
          </p>
        </div>
      </section>
      <section className="relative py-4 sm:py-8">
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
          <h2 className="text-center font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Häufige Fragen
          </h2>
          <div className="mt-8 space-y-3">
            {data.faqs.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl bg-[#0B1F3A]/50 ring-1 ring-white/6"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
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
        </div>
      </section>
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#0B1F3A]/60 p-8 ring-1 ring-primary/15 sm:p-14">
            <div
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-[100px]"
              aria-hidden
            />
            <div className="relative mx-auto max-w-2xl text-center">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                Herausfinden, was sich bei Ihnen lohnt
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#CBD5E1]">
                Die kostenlose Prozessanalyse zeigt Ihren größten Engpass –
                ehrlich und unverbindlich.
              </p>
              <div className="mt-8 flex justify-center">
                <Link
                  href={data.ctaPath}
                  onClick={() => trackCtaClick(data.slug, "cta_band")}
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 text-sm font-semibold text-white shadow-[0_0_45px_-12px_rgba(30,136,255,0.8)] transition-all hover:bg-[#3b97ff]"
                >
                  {data.ctaLabel}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative pb-20">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            Weiterlesen
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {data.related.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl bg-[#0B1F3A]/40 p-6 ring-1 ring-white/6 transition-colors hover:ring-primary/30"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-semibold text-[#F8FAFC]">
                    {item.label}
                  </span>
                  <ChevronRight className="h-4 w-4 text-[#6B7280] transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                  {item.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function FlowNode({ icon: Icon, color, label, sub, highlight }) {
  return (
    <div
      className={`flex items-center gap-4 rounded-2xl p-4 ring-1 ${highlight ? "bg-primary/10 ring-primary/25" : "bg-[#050B14]/60 ring-white/8"}`}
    >
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
        style={{
          backgroundColor: `${color}1F`,
          color,
          boxShadow: `0 0 0 1px ${color}40 inset`,
        }}
      >
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="font-display text-sm font-semibold text-[#F8FAFC]">
          {label}
        </p>
        <p className="truncate text-xs text-[#94A3B8]">{sub}</p>
      </div>
    </div>
  );
}

function FlowConnector() {
  return (
    <div className="flex justify-center" aria-hidden>
      <span className="h-4 w-px bg-gradient-to-b from-white/20 to-transparent" />
    </div>
  );
}
