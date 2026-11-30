"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

import { AiSpark } from "@/components/ai-mark";
import { container, SectionHead } from "@/components/landing/section";
import { Reveal } from "@/components/motion";
import { plans, type Plan } from "@/lib/data";
import { downloadHref } from "@/lib/site";
import { cn } from "@/lib/utils";

type Billing = "mensual" | "anual";

const soles = (n: number) =>
  "S/ " + (Number.isInteger(n) ? n.toString() : n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));

/** What to show for a plan under the chosen billing. */
function priceFor(p: Plan, billing: Billing) {
  if (p.monthly === 0) return { main: "S/ 0", unit: "", sub: p.note ?? "" };
  if (billing === "mensual") return { main: soles(p.monthly), unit: "/ mes", sub: p.note ?? "Se cobra cada mes" };
  const perMonth = Math.round((p.yearly / 12) * 100) / 100;
  const saving = Math.round((p.monthly * 12 - p.yearly) * 100) / 100;
  return { main: soles(p.yearly), unit: "/ año", sub: `Equivale a ${soles(perMonth)} al mes · ahorras ${soles(saving)}` };
}

export function Pricing() {
  const [billing, setBilling] = useState<Billing>("mensual");

  return (
    <section id="precios" className={cn(container, "flex flex-col gap-10 py-24 sm:gap-12 sm:py-32")}>
      <SectionHead
        eyebrow="Precios"
        lead="Empieza gratis."
        rest="Sube de plan cuando lo necesites."
        note="Sin contratos. Cambia o cancela tu plan desde Google Play cuando quieras."
      />

      <Reveal className="flex justify-center">
        <div role="radiogroup" aria-label="Forma de pago" className="flex rounded-full bg-white p-1 ring-1 ring-black/5">
          {(["mensual", "anual"] as const).map((b) => {
            const active = billing === b;
            return (
              <button
                key={b}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setBilling(b)}
                className={cn(
                  "flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium capitalize transition-all duration-300",
                  active ? "bg-primary text-white" : "text-foreground/70 hover:text-foreground"
                )}
              >
                {b}
                {b === "anual" && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px] font-semibold normal-case",
                      active ? "bg-brand text-white" : "bg-brand-soft text-brand-ink"
                    )}
                  >
                    2 meses gratis
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="grid items-center gap-4 lg:grid-cols-3">
        {plans.map((p, i) => {
          const dark = p.featured;
          const price = priceFor(p, billing);
          return (
            <Reveal key={p.name} delay={i * 90}>
              <article
                className={cn(
                  "lift flex flex-col gap-6 rounded-[28px] p-7",
                  dark
                    ? "bg-primary text-white shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] lg:py-10"
                    : "bg-white ring-1 ring-black/5"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-semibold">{p.name}</h3>
                    <p className={cn("text-sm", dark ? "text-white/55" : "text-muted-foreground")}>{p.desc}</p>
                  </div>
                  {dark && (
                    <span className="shrink-0 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
                      Más popular
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <p className="flex items-baseline gap-1.5">
                    <span
                      key={`${p.name}-${billing}`}
                      className="animate-rise text-[clamp(40px,4.2vw,52px)] leading-none font-semibold tracking-[-0.05em] tabular-nums"
                    >
                      {price.main}
                    </span>
                    {price.unit && (
                      <span className={cn("text-sm", dark ? "text-white/55" : "text-muted-foreground")}>{price.unit}</span>
                    )}
                  </p>
                  <p className={cn("min-h-5 text-[13px]", dark ? "text-sun" : "text-muted-foreground")}>{price.sub}</p>
                </div>

                <Link
                  href={downloadHref}
                  className={cn(
                    "flex h-12 items-center justify-center rounded-full text-[15px] font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98]",
                    dark ? "shine bg-brand text-white" : "bg-primary text-white"
                  )}
                >
                  {p.cta}
                </Link>

                <ul className={cn("flex flex-col gap-3 border-t pt-6 text-sm", dark ? "border-white/15" : "border-black/5")}>
                  {p.features.map((f) => {
                    const ai = f.includes("IA");
                    return (
                      <li key={f} className="flex items-center gap-3">
                        <span
                          className={cn(
                            "flex size-5 shrink-0 items-center justify-center rounded-full",
                            ai ? "bg-ai text-white" : dark ? "bg-white/15" : "bg-[#f6f5f1]"
                          )}
                        >
                          {ai ? <AiSpark className="size-2.5" /> : <Check className="size-3" strokeWidth={3} />}
                        </span>
                        <span className={cn(ai && "font-semibold")}>{f}</span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal>
        <p className="text-center text-sm text-muted-foreground">
          Precios en soles (S/), IGV incluido. El cobro se hace de forma segura a través de Google Play.
        </p>
      </Reveal>
    </section>
  );
}
