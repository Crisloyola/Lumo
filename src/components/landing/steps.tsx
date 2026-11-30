import { HomeScreen, IPhone, SaleScreen, WeekScreen } from "@/components/landing/phone";
import { container, SectionHead } from "@/components/landing/section";
import { Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

const steps = [
  {
    n: "01",
    title: "Registra cada venta",
    text: "Toca los productos y cobra. Tu stock se descuenta solo.",
    screen: <SaleScreen />,
  },
  {
    n: "02",
    title: "Mira tu día en vivo",
    text: "Ventas, ganancia y fiados de hoy, en la pantalla de inicio.",
    screen: <HomeScreen />,
  },
  {
    n: "03",
    title: "Deja que Lumo IA te guíe",
    text: "Al final del día te dice qué reponer y cómo mejorar.",
    screen: <WeekScreen />,
  },
];

export function Steps() {
  return (
    <section className={cn(container, "flex flex-col gap-12 py-24 sm:gap-16 sm:py-32")}>
      <SectionHead eyebrow="Cómo funciona" lead="Tres pasos." rest="Dos minutos al día." />

      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 120} className="h-full">
          <article className="lift flex h-full flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-black/5">
            <div className="flex flex-col gap-2 p-7 pb-0 text-center">
              <span className="mx-auto rounded-full bg-[#f6f5f1] px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                {s.n}
              </span>
              <h3 className="text-[19px] font-semibold tracking-[-0.03em]">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
            <div
              aria-hidden="true"
              className="relative mt-8 flex h-[330px] justify-center overflow-hidden bg-[linear-gradient(to_bottom,transparent,#f6f5f1)]"
            >
              <div className="rise-child">
                <div className="lift-zoom origin-top">
                  <IPhone className="w-[260px] shadow-[0_30px_60px_-30px_rgb(40_30_10/0.5)]">{s.screen}</IPhone>
                </div>
              </div>
            </div>
          </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
