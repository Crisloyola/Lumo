import { Bell, MessageCircle } from "lucide-react";

import { container, SectionHead } from "@/components/landing/section";
import { CountUp, Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

function Card({
  title,
  text,
  visual,
  className,
  delay = 0,
}: {
  title: string;
  text: string;
  visual: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={cn("h-full", className)}>
      <article className="lift flex h-full flex-col gap-5 rounded-[28px] bg-white p-3 ring-1 ring-black/5">
      <div aria-hidden="true" className="flex min-h-[220px] items-center justify-center overflow-hidden rounded-[20px] bg-[#f6f5f1] p-5">
        <div className="lift-zoom flex w-full justify-center">{visual}</div>
      </div>
      <div className="flex flex-col gap-1.5 px-3 pb-4">
        <h3 className="text-[19px] font-semibold tracking-[-0.03em]">{title}</h3>
        <p className="text-[15px] leading-relaxed text-muted-foreground">{text}</p>
      </div>
      </article>
    </Reveal>
  );
}

const products = [
  ["Gaseosa", 2],
  ["Pan x6", 1],
  ["Agua", 0],
  ["Arroz", 0],
  ["Aceite", 0],
  ["Leche", 1],
  ["Huevos", 0],
  ["Azúcar", 0],
] as const;

const close: [string, number][] = [
  ["Efectivo", 286.4],
  ["Yape y Plin", 101.7],
  ["Fiado", 24.7],
  ["Ganancia", 118],
];

export function Features() {
  return (
    <section id="funciones" className={cn(container, "flex flex-col gap-12 py-24 sm:gap-16 sm:py-32")}>
      <SectionHead
        eyebrow="Funciones"
        lead="Todo lo que necesitas"
        rest="para que tu caja cuadre."
        note="Lumo es simple a propósito. Cada función existe para ahorrarte tiempo y cuentas."
      />

      <div className="grid gap-4 md:grid-cols-5">
        <Card
          className="md:col-span-3"
          title="Ventas en 3 toques"
          text="Toca los productos, elige cómo te pagan y listo. Efectivo, tarjeta, transferencia o fiado."
          visual={
            <div className="grid w-full max-w-md grid-cols-4 gap-2">
              {products.map(([n, q]) => (
                <span
                  key={n}
                  className={cn(
                    "flex h-16 flex-col justify-between rounded-xl p-2 text-left text-xs",
                    q ? "bg-brand-soft text-brand-ink ring-1 ring-brand/40" : "bg-white"
                  )}
                >
                  {n}
                  {q > 0 && <span className="w-fit rounded bg-brand px-1.5 font-mono text-[10px] text-white">× {q}</span>}
                </span>
              ))}
              <span className="shine col-span-4 mt-1 flex h-11 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                Cobrar S/ 10.70
              </span>
            </div>
          }
        />
        <Card
          className="md:col-span-2"
          delay={80}
          title="Stock que te avisa"
          text="Cada venta descuenta tu inventario. Te avisamos antes de que algo se agote."
          visual={
            <div className="flex w-full max-w-[260px] items-start gap-3 rounded-2xl bg-white p-3.5 text-left shadow-[0_12px_30px_-16px_rgb(40_30_10/0.35)]">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-warning text-warning-foreground">
                <Bell className="animate-ring size-4" />
              </span>
              <span className="flex flex-col text-sm">
                <span className="font-semibold">Arroz 1 kg por agotarse</span>
                <span className="text-muted-foreground">Quedan 4 unidades. Al ritmo de hoy, se acaba el jueves.</span>
              </span>
            </div>
          }
        />
        <Card
          className="md:col-span-2"
          title="Fiados sin olvidos"
          text="Quién te debe, cuánto y desde cuándo. Con recordatorios amables por WhatsApp."
          visual={
            <div className="flex w-full max-w-[260px] flex-col gap-2 text-sm">
              {[
                ["Rosa M.", "S/ 24.70", "9 días"],
                ["Don Julio", "S/ 12.40", "4 días"],
              ].map(([w, a, s]) => (
                <span key={w} className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5">
                  <span className="flex flex-col text-left">
                    <span className="font-medium">{w}</span>
                    <span className="text-xs text-muted-foreground">hace {s}</span>
                  </span>
                  <span className="font-mono">{a}</span>
                </span>
              ))}
              <span className="shine flex h-10 items-center justify-center gap-2 rounded-full bg-[#25d366] font-semibold text-white">
                <MessageCircle className="size-4" /> Recordar por WhatsApp
              </span>
            </div>
          }
        />
        <Card
          className="md:col-span-3"
          delay={80}
          title="Cierre del día en un toque"
          text="Cuánto vendiste, cuánto ganaste y cuánto debe haber en caja. Sin sumar nada a mano."
          visual={
            <div className="grid w-full max-w-md grid-cols-2 gap-2">
              {close.map(([k, v], i) => (
                <span
                  key={k}
                  className={cn(
                    "flex flex-col gap-1 rounded-2xl p-4 text-left",
                    ["bg-brand-soft text-brand-ink", "bg-ai-soft text-ai-foreground", "bg-sun-soft text-[#7a4a00]", "bg-primary text-white"][i]
                  )}
                >
                  <span className={cn("text-xs", i === 3 ? "text-white/60" : "opacity-70")}>{k}</span>
                  <CountUp value={v} decimals={2} prefix="S/ " className="font-mono text-xl font-medium" />
                </span>
              ))}
            </div>
          }
        />
      </div>
    </section>
  );
}
