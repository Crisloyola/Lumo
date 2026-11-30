"use client";

import { useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const fmt = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

function Field({
  id,
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between text-sm">
        <Label htmlFor={id} className="font-normal text-muted-foreground">
          {label}
        </Label>
        <span className="font-mono">{display}</span>
      </div>
      <Slider
        id={id}
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={([v]) => onChange(v)}
      />
    </div>
  );
}

export function ProfitCalculator() {
  const [daily, setDaily] = useState(400);
  const [margin, setMargin] = useState(25);
  const [days, setDays] = useState(26);

  const sales = daily * days;
  const profit = (sales * margin) / 100;

  return (
    <section id="calculadora" className="border-y bg-muted">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-12 px-6 py-24">
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-7">
          <h2 className="text-[clamp(28px,3.6vw,40px)] leading-tight font-semibold tracking-[-0.035em]">
            ¿Cuánto ganas de verdad al mes?
          </h2>
          <Field id="ventas-dia" label="Ventas por día" value={daily} display={fmt(daily)} min={50} max={2000} step={50} onChange={setDaily} />
          <Field id="margen" label="Margen de ganancia" value={margin} display={`${margin} %`} min={5} max={60} step={1} onChange={setMargin} />
          <Field id="dias" label="Días abiertos al mes" value={days} display={String(days)} min={10} max={31} step={1} onChange={setDays} />
        </div>

        <Card className="min-w-0 flex-[1_1_360px] rounded-3xl py-8 shadow-none">
          <CardContent className="flex flex-col gap-4 px-8">
            <span className="font-mono text-xs text-muted-foreground">GANANCIA ESTIMADA AL MES</span>
            <span className="text-[clamp(44px,6vw,64px)] leading-none font-semibold tracking-[-0.04em]" aria-live="polite">
              {fmt(profit)}
            </span>
            <div className="flex flex-col gap-2">
              <div className="relative h-2 rounded-full bg-secondary" aria-hidden="true">
                <div className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: `${margin}%` }} />
              </div>
              <div className="flex justify-between font-mono text-[11px] text-muted-foreground">
                <span>Ventas {fmt(sales)}</span>
                <span>Costos {fmt(sales - profit)}</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Cuadra calcula esto con tus ventas reales, todos los días, sin que hagas cuentas.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
