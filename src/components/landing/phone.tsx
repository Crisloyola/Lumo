import { ScanLine } from "lucide-react";

import { AiMark, AiSpark } from "@/components/ai-mark";
import { cn } from "@/lib/utils";

const money = "font-mono";

/** iPhone-style frame: metal rim, black bezel, dynamic island and status bar. */
export function IPhone({
  children,
  className,
  screenClassName,
}: {
  children: React.ReactNode;
  className?: string;
  screenClassName?: string;
}) {
  return (
    <div
      className={cn(
        "w-[300px] shrink-0 rounded-[54px] bg-[linear-gradient(145deg,#f7f7f7,#bfbfbf_38%,#ececec_62%,#a8a8a8)] p-[4px] shadow-[0_50px_90px_-40px_rgb(40_30_10/0.55),0_20px_40px_-25px_rgb(0_0_0/0.35)]",
        className
      )}
    >
      <div className="rounded-[50px] bg-[#0b0b0c] p-[7px]">
        <div
          className={cn(
            "relative flex aspect-[9/19.3] flex-col gap-3 overflow-hidden rounded-[43px] bg-white px-4 pt-12 pb-5 text-left text-foreground",
            screenClassName
          )}
        >
          <div className="absolute inset-x-0 top-0 flex h-11 items-center justify-between px-7 text-[12px] font-semibold">
            <span>9:41</span>
            <span className="absolute top-2.5 left-1/2 h-[26px] w-[88px] -translate-x-1/2 rounded-full bg-black" />
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="flex h-2.5 items-end gap-px">
                {[4, 6, 8, 10].map((h) => (
                  <span key={h} className="w-[3px] rounded-[1px] bg-current" style={{ height: h }} />
                ))}
              </span>
              <span className="ml-1 h-[11px] w-[22px] rounded-[3px] border border-current p-px">
                <span className="block h-full w-[75%] rounded-[1.5px] bg-current" />
              </span>
            </span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

const week = [
  { d: "L", done: true },
  { d: "M", done: true, today: true },
  { d: "M" },
  { d: "J" },
  { d: "V" },
  { d: "S" },
  { d: "D" },
];

/** Home: today's sales at a glance. */
export function HomeScreen() {
  return (
    <>
      <div className="flex items-start justify-between">
        <div className="flex flex-col">
          <span className="text-[11px] text-muted-foreground">Martes, 12 de noviembre</span>
          <span className="text-[22px] font-semibold tracking-[-0.03em]">Hola, Rosa</span>
        </div>
        <span className="rounded-full bg-brand px-2.5 py-1 font-mono text-[11px] font-semibold text-white">Pro</span>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl bg-primary p-4 text-white">
        <div className="flex items-center justify-between text-[11px] text-white/60">
          <span>Ventas de hoy</span>
          <span className="text-sun">▲ 18%</span>
        </div>
        <span className="text-[34px] leading-none font-semibold tracking-[-0.04em]">S/ 412.80</span>
        <div className="flex justify-between">
          {week.map((w, i) => (
            <span key={i} className="flex flex-col items-center gap-1.5 text-[9px] text-white/50">
              {w.d}
              <span
                className={cn(
                  "size-5 rounded-full",
                  w.today ? "bg-white" : w.done ? "bg-brand" : "bg-white/12"
                )}
              />
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-2 rounded-2xl bg-ai-soft p-3 text-[11px] leading-snug text-ai-foreground">
        <AiSpark className="mt-px size-3.5 shrink-0 text-ai" />
        <span>
          <b className="font-semibold">Lumo IA:</b> repón arroz y aceite antes del viernes.
        </span>
      </div>

      <span className="pt-1 text-[13px] font-semibold">Últimas ventas</span>
      <div className="flex flex-col gap-2 text-[12px]">
        {[
          ["Venta #0128", "Efectivo · 7:10", "S/ 6.20"],
          ["Venta #0127", "Yape · 6:52", "S/ 14.90"],
          ["Venta #0126", "Fiado · Rosa M.", "S/ 4.50"],
        ].map(([t, s, v]) => (
          <div key={t} className="flex items-center justify-between rounded-2xl bg-[#f6f5f1] px-3 py-2.5">
            <span className="flex flex-col">
              <span className="font-medium">{t}</span>
              <span className="text-[10px] text-muted-foreground">{s}</span>
            </span>
            <span className={money}>{v}</span>
          </div>
        ))}
      </div>
    </>
  );
}

/** New sale: tap products and charge. */
export function SaleScreen() {
  return (
    <>
      <span className="text-[20px] font-semibold tracking-[-0.03em]">Nueva venta</span>
      <div className="flex h-9 items-center justify-between rounded-xl bg-[#f6f5f1] px-3 text-[11px] text-muted-foreground">
        Buscar o escanear producto
        <ScanLine className="size-4" aria-hidden="true" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[
          { n: "Gaseosa 500 ml", p: "S/ 2.50", q: 2 },
          { n: "Pan francés x6", p: "S/ 1.20", q: 1 },
          { n: "Agua 625 ml", p: "S/ 1.50", q: 0 },
          { n: "Arroz 1 kg", p: "S/ 4.20", q: 0 },
          { n: "Aceite 1 L", p: "S/ 9.90", q: 0 },
          { n: "Leche 1 L", p: "S/ 4.50", q: 0 },
        ].map((it) => (
          <div
            key={it.n}
            className={cn(
              "flex h-[66px] flex-col justify-between rounded-xl p-2.5 text-[10.5px] leading-tight tracking-[-0.01em]",
              it.q ? "bg-brand-soft text-brand-ink ring-1 ring-brand/40" : "bg-[#f6f5f1]"
            )}
          >
            <span>{it.n}</span>
            <span className="flex justify-between">
              <span className={money}>{it.p}</span>
              {it.q > 0 && <span className="rounded-md bg-brand px-1.5 font-mono text-white">× {it.q}</span>}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-auto flex flex-col gap-2.5">
        <div className="flex items-baseline justify-between">
          <span className="text-[11px] text-muted-foreground">3 productos</span>
          <span className="text-[24px] font-semibold tracking-tight">S/ 6.20</span>
        </div>
        <span className="flex h-11 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
          Cobrar S/ 6.20
        </span>
      </div>
    </>
  );
}

const bars = [52, 64, 40, 70, 88, 100, 58];

/** Weekly report with the AI's read on it. */
export function WeekScreen() {
  return (
    <>
      <span className="text-[20px] font-semibold tracking-[-0.03em]">Esta semana</span>
      <div className="grid grid-cols-3 gap-1 rounded-full bg-[#f6f5f1] p-1 text-center text-[10px]">
        <span className="rounded-full bg-white py-1 font-semibold shadow-sm">Semana</span>
        <span className="py-1 text-muted-foreground">Mes</span>
        <span className="py-1 text-muted-foreground">Año</span>
      </div>
      <div className="flex flex-col gap-3 rounded-2xl bg-[#f6f5f1] p-3.5">
        <span className="flex flex-col">
          <span className="text-[10px] text-muted-foreground">Ventas totales</span>
          <span className="text-[24px] font-semibold tracking-[-0.03em]">S/ 2,480</span>
        </span>
        <div className="flex h-24 items-end gap-1.5" aria-hidden="true">
          {bars.map((h, i) => (
            <span key={i} className="flex flex-1 flex-col items-center gap-1">
              <span
                className={cn("w-full rounded-md", h === 100 ? "bg-primary" : "bg-black/15")}
                style={{ height: `${h * 0.75}px` }}
              />
              <span className="text-[9px] text-muted-foreground">{"LMMJVSD"[i]}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-start gap-2.5 rounded-2xl bg-ai-soft p-3 text-[11px] leading-snug text-ai-foreground">
        <AiMark className="size-6 rounded-md" />
        <span>
          <b className="font-semibold">Los sábados vendes el doble.</b> Abre más temprano ese día.
        </span>
      </div>
      <div className="flex items-start gap-2.5 rounded-2xl bg-[#f6f5f1] p-3 text-[11px] leading-snug">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-warning text-warning-foreground">
          !
        </span>
        <span>
          <b className="font-semibold">Aceite 1 L se agotó.</b> Repón 12 unidades.
        </span>
      </div>
    </>
  );
}
