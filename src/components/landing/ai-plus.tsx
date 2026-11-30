"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { HandCoins, MessageCircle, PackageSearch, Receipt, TrendingUp } from "lucide-react";

import { AiMark } from "@/components/ai-mark";
import { container, SectionHead } from "@/components/landing/section";
import { Reveal, useInView } from "@/components/motion";
import { cn } from "@/lib/utils";

type Topic = {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  question: string;
  answer: string;
  result: React.ReactNode;
};

const days = [48, 62, 40, 70, 88, 100, 56];

const topics: Topic[] = [
  {
    id: "reponer",
    label: "Qué reponer",
    icon: PackageSearch,
    question: "¿Qué tengo que comprar esta semana?",
    answer: "Tienes 3 productos por agotarse. Al ritmo que vendes, el arroz se acaba el jueves. Te armé la lista:",
    result: (
      <ul className="flex flex-col divide-y divide-black/5 rounded-2xl bg-white text-sm">
        {[
          ["Aceite 1 L", "Agotado", "+12 u.", "bg-danger text-danger-foreground"],
          ["Arroz 1 kg", "Quedan 4", "+20 u.", "bg-warning text-warning-foreground"],
          ["Lejía 1 L", "Quedan 7", "+10 u.", "bg-warning text-warning-foreground"],
        ].map(([n, s, q, c]) => (
          <li key={n} className="flex items-center justify-between px-4 py-3">
            <span className="flex flex-col gap-1">
              <span className="font-medium">{n}</span>
              <span className={cn("w-fit rounded px-1.5 font-mono text-[10px]", c)}>{s}</span>
            </span>
            <span className="font-mono">{q}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "ventas",
    label: "Cómo voy",
    icon: TrendingUp,
    question: "¿Qué día vendo más?",
    answer: "Los sábados vendes casi el doble que los miércoles. Te conviene abrir más temprano ese día.",
    result: (
      <div className="flex flex-col gap-3 rounded-2xl bg-white p-4">
        <span className="text-xs text-muted-foreground">Ventas por día · últimas 4 semanas</span>
        <div className="flex h-28 items-end gap-2" aria-hidden="true">
          {days.map((v, i) => (
            <span key={i} className="flex flex-1 flex-col items-center gap-1">
              <span className={cn("w-full rounded-md", v === 100 ? "bg-ai" : "bg-ai/20")} style={{ height: `${v * 0.9}px` }} />
              <span className="text-[10px] text-muted-foreground">{"LMMJVSD"[i]}</span>
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "fiados",
    label: "Fiados",
    icon: HandCoins,
    question: "¿Quién me debe plata?",
    answer: "Te deben S/ 37.10 entre 2 clientes. Rosa lleva 9 días sin pagar. ¿Le mando un recordatorio amable?",
    result: (
      <div className="flex flex-col gap-2">
        <ul className="flex flex-col divide-y divide-black/5 rounded-2xl bg-white text-sm">
          {[
            ["Rosa M.", "hace 9 días", "S/ 24.70"],
            ["Don Julio", "hace 4 días", "S/ 12.40"],
          ].map(([w, s, a]) => (
            <li key={w} className="flex items-center justify-between px-4 py-3">
              <span className="flex flex-col">
                <span className="font-medium">{w}</span>
                <span className="text-xs text-muted-foreground">{s}</span>
              </span>
              <span className="font-mono">{a}</span>
            </li>
          ))}
        </ul>
        <span className="flex h-11 items-center justify-center gap-2 rounded-full bg-[#25d366] text-sm font-semibold text-white">
          <MessageCircle className="size-4" /> Enviar recordatorio a Rosa
        </span>
      </div>
    ),
  },
  {
    id: "cierre",
    label: "Cierre del día",
    icon: Receipt,
    question: "Cierra la caja de hoy.",
    answer: "Listo. Hoy hiciste 38 ventas y ganaste S/ 118. En caja debería haber S/ 286.40 en efectivo. Todo cuadra.",
    result: (
      <div className="grid grid-cols-2 gap-2">
        {[
          ["Efectivo", "S/ 286.40"],
          ["Yape y Plin", "S/ 101.70"],
          ["Fiado", "S/ 24.70"],
          ["Ganancia", "S/ 118.00"],
        ].map(([k, v], i) => (
          <span key={k} className={cn("flex flex-col gap-1 rounded-2xl p-4", i === 3 ? "bg-ai text-white" : "bg-white")}>
            <span className={cn("text-xs", i === 3 ? "text-white/70" : "text-muted-foreground")}>{k}</span>
            <span className="font-mono text-lg font-medium">{v}</span>
          </span>
        ))}
      </div>
    ),
  },
];

const ROTATE_MS = 6500;
const TYPING_MS = 1000;

export function AiPlus() {
  const [tab, setTab] = useState(topics[0].id);
  const [typing, setTyping] = useState(false);
  const [auto, setAuto] = useState(true);
  const [ref, inView] = useInView<HTMLDivElement>(0.35);
  const typingTimer = useRef(0);
  const topic = topics.find((t) => t.id === tab)!;

  const startTyping = useCallback(() => {
    setTyping(true);
    window.clearTimeout(typingTimer.current);
    typingTimer.current = window.setTimeout(() => setTyping(false), TYPING_MS);
  }, []);

  useEffect(() => () => window.clearTimeout(typingTimer.current), []);

  // Cycle through the questions on its own until the visitor picks one.
  useEffect(() => {
    if (!inView || !auto) return;
    const id = window.setInterval(() => {
      setTab((cur) => topics[(topics.findIndex((t) => t.id === cur) + 1) % topics.length].id);
      startTyping();
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [inView, auto, startTyping]);

  const choose = (id: string) => {
    setAuto(false);
    if (id === tab) return;
    setTab(id);
    startTyping();
  };

  return (
    <section id="ia" className="px-3 sm:px-5">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 rounded-[40px] bg-[radial-gradient(60%_60%_at_0%_0%,#e6ddff,transparent_60%),radial-gradient(50%_60%_at_100%_100%,#ffdcc7,transparent_60%)] bg-[#f1edff] py-20 sm:gap-14 sm:py-28">
        <SectionHead
          eyebrow="El plus · Lumo IA"
          dot="bg-ai"
          lead="Y además, una IA"
          rest="que entiende tu negocio."
          restClassName="text-ai"
          note="Lumo IA viene dentro de la app. Pregúntale lo que necesites y te responde con tus números."
        />

        <div ref={ref} className={cn(container, "flex flex-col gap-5")}>
          <Reveal>
            <div
              role="tablist"
              aria-label="Ejemplos de preguntas a Lumo IA"
              className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:justify-center sm:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {topics.map((t) => {
                const active = t.id === tab;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    id={`ia-tab-${t.id}`}
                    aria-selected={active}
                    aria-controls="ia-panel"
                    onClick={() => choose(t.id)}
                    className={cn(
                      "relative flex h-11 shrink-0 items-center gap-2 overflow-hidden rounded-full px-5 text-sm font-medium transition-all duration-300 active:scale-95",
                      active ? "bg-primary text-white" : "bg-white text-foreground/70 hover:text-foreground"
                    )}
                  >
                    <t.icon className="size-4" aria-hidden="true" />
                    {t.label}
                    {active && auto && inView && (
                      <span
                        key={tab}
                        aria-hidden="true"
                        className="animate-progress absolute inset-x-4 bottom-1.5 h-[2px] rounded-full bg-brand"
                        style={{ "--dur": `${ROTATE_MS}ms` } as React.CSSProperties}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div
              id="ia-panel"
              role="tabpanel"
              aria-labelledby={`ia-tab-${tab}`}
              aria-live="polite"
              className="grid gap-4 rounded-[32px] bg-white/60 p-3 ring-1 ring-white backdrop-blur md:grid-cols-2 md:p-4"
            >
              <div className="flex min-h-[280px] flex-col gap-3 rounded-[24px] bg-white p-5 text-[15px]">
                <span className="flex items-center gap-2.5 border-b border-black/5 pb-3 text-sm font-semibold">
                  <AiMark /> Lumo IA
                  <span className="ml-auto flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-emerald-500" /> En línea
                  </span>
                </span>
                <span
                  key={`q-${tab}`}
                  className="animate-rise mt-1 self-end rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-white"
                >
                  {topic.question}
                </span>
                {typing ? (
                  <span
                    className="animate-rise flex w-fit gap-1 self-start rounded-2xl rounded-bl-md bg-ai-soft px-4 py-3.5"
                    style={{ "--delay": "150ms" } as React.CSSProperties}
                    aria-label="Lumo IA está escribiendo"
                  >
                    <span className="typing-dot size-2 rounded-full bg-ai" />
                    <span className="typing-dot size-2 rounded-full bg-ai" />
                    <span className="typing-dot size-2 rounded-full bg-ai" />
                  </span>
                ) : (
                  <p
                    key={`a-${tab}`}
                    className="animate-rise max-w-[92%] self-start rounded-2xl rounded-bl-md bg-ai-soft px-4 py-3 leading-relaxed text-ai-foreground"
                  >
                    {topic.answer}
                  </p>
                )}
              </div>
              <div className="flex min-h-[280px] flex-col justify-center gap-3 rounded-[24px] bg-[#f6f5f1] p-4">
                {typing ? (
                  <div className="flex flex-col gap-2" aria-hidden="true">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="h-14 animate-pulse rounded-2xl bg-white/80" />
                    ))}
                  </div>
                ) : (
                  <div
                    key={`r-${tab}`}
                    className="animate-rise flex flex-col gap-3"
                    style={{ "--delay": "150ms" } as React.CSSProperties}
                  >
                    <span className="flex items-center gap-2 text-sm">
                      <AiMark className="size-6 rounded-md" />
                      <span>
                        <b className="font-semibold">Lumo IA</b> preparó esto para ti
                      </span>
                    </span>
                    {topic.result}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
