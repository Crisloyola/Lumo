import { Check } from "lucide-react";

import { LogoMark } from "@/components/logo";
import { cn } from "@/lib/utils";

function Phone({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex h-[580px] w-[280px] flex-col gap-3 overflow-hidden rounded-[40px] border-8 border-primary bg-background px-4 py-5",
        className
      )}
    >
      {children}
    </div>
  );
}

const money = "font-mono";

export function AppPreview() {
  return (
    <section id="app" className="mx-auto flex max-w-5xl flex-col gap-10 px-6 pt-8 pb-24">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="font-mono text-xs text-muted-foreground">LA APP</span>
        <h2 className="text-[clamp(28px,3.6vw,40px)] font-semibold tracking-[-0.035em]">
          Así se ve Cuadra en tu celular.
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-7" aria-label="Pantallas de ejemplo de la app">
        {/* Inicio */}
        <Phone>
          <div className="flex items-center justify-between">
            <span className="text-[17px] font-semibold tracking-tight">Bodega Rosa</span>
            <span className="rounded-full bg-brand px-2.5 py-1 font-mono text-[10px]">Pro</span>
          </div>
          <div className="flex flex-col gap-1.5 rounded-2xl bg-primary p-4 text-primary-foreground">
            <span className="font-mono text-[10px] text-neutral-400">VENTAS DE HOY</span>
            <span className="text-[32px] font-semibold tracking-[-0.04em]">$412.80</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              ["Ventas", "38"],
              ["Ganancia", "$118"],
              ["Fiados", "$24.70"],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-0.5 rounded-xl border p-2">
                <span className="text-[10px] text-muted-foreground">{k}</span>
                <span className={cn(money, "text-xs")}>{v}</span>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-muted p-3 text-xs leading-snug">
            Repón arroz y aceite antes del viernes.
          </div>
          <div className="flex flex-col text-xs">
            {[
              ["Venta #0128 · Efectivo", "$6.30"],
              ["Venta #0127 · Transf.", "$14.90"],
              ["Venta #0126 · Fiado", "$4.20"],
            ].map(([l, v]) => (
              <div key={l} className="flex justify-between border-t py-2.5">
                <span>{l}</span>
                <span className={money}>{v}</span>
              </div>
            ))}
          </div>
          <div className="mt-auto flex items-center justify-around border-t pt-2.5 text-[10px] text-muted-foreground">
            <span className="font-semibold text-foreground">Inicio</span>
            <span>Stock</span>
            <span className="flex size-9.5 items-center justify-center rounded-xl bg-primary text-lg text-primary-foreground">+</span>
            <span>Fiados</span>
            <span>IA</span>
          </div>
        </Phone>

        {/* Nueva venta */}
        <Phone>
          <span className="text-[17px] font-semibold tracking-tight">Nueva venta</span>
          <div className="flex h-9 items-center rounded-xl bg-muted px-3 text-xs text-muted-foreground">
            Buscar o escanear producto
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { n: "Gaseosa 500 ml", p: "$1.50", q: 2 },
              { n: "Pan francés x6", p: "$1.80", q: 1 },
              { n: "Agua 625 ml", p: "$0.80", q: 0 },
              { n: "Arroz 1 kg", p: "$1.20", q: 0 },
            ].map((it) => (
              <div
                key={it.n}
                className={cn(
                  "flex h-[70px] flex-col justify-between rounded-xl p-2.5 text-xs",
                  it.q ? "border-[1.5px] border-primary" : "border"
                )}
              >
                <span>{it.n}</span>
                <span className="flex justify-between">
                  <span className={money}>{it.p}</span>
                  {it.q > 0 && <span className="rounded-md bg-brand px-1.5 font-mono">× {it.q}</span>}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-auto flex flex-col gap-2.5 border-t pt-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-muted-foreground">3 productos</span>
              <span className="text-[22px] font-semibold tracking-tight">$4.80</span>
            </div>
            <div className="grid grid-cols-4 gap-1 text-center text-[10px]">
              <span className="rounded-full bg-primary py-1.5 text-primary-foreground">Efectivo</span>
              <span className="rounded-full border py-1.5">Tarjeta</span>
              <span className="rounded-full border py-1.5">Transf.</span>
              <span className="rounded-full border py-1.5">Fiado</span>
            </div>
            <span className="flex h-11 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
              Cobrar $4.80
            </span>
          </div>
        </Phone>

        {/* Pro */}
        <Phone>
          <div className="flex flex-col gap-1.5 rounded-2xl bg-brand p-4 text-brand-foreground">
            <span className="flex items-center gap-1.5">
              <LogoMark className="size-3.5" />
              <span className="font-mono text-[10px]">CUADRA PRO</span>
            </span>
            <span className="text-xl leading-tight font-semibold tracking-[-0.04em]">
              Tu negocio en piloto automático.
            </span>
          </div>
          <ul className="flex flex-col gap-2 text-xs">
            {["Asistente IA ilimitado", "Ventas sin límite", "Reportes y exportación", "Recordatorios de fiados"].map(
              (b) => (
                <li key={b} className="flex items-center gap-2">
                  <span className="flex size-4.5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {b}
                </li>
              )
            )}
          </ul>
          <div className="mt-auto flex flex-col gap-2">
            <div className="flex justify-between rounded-xl border-2 border-primary px-3 py-2.5 text-xs">
              <span className="font-semibold">Anual</span>
              <span className={money}>[PRECIO]/año</span>
            </div>
            <div className="flex justify-between rounded-xl border px-3 py-2.5 text-xs">
              <span className="font-semibold">Mensual</span>
              <span className={money}>[PRECIO]/mes</span>
            </div>
            <span className="flex h-11 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
              Empezar prueba gratis
            </span>
            <span className="text-center text-[10px] text-muted-foreground">
              Cancela en Google Play cuando quieras.
            </span>
          </div>
        </Phone>
      </div>
    </section>
  );
}
