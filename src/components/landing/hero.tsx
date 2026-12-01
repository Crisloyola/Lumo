import { Check } from "lucide-react";

import { AiMark } from "@/components/ai-mark";
import { HomeScreen, IPhone, SaleScreen, WeekScreen } from "@/components/landing/phone";
import { container } from "@/components/landing/section";
import { Parallax } from "@/components/motion";
import { StoreBadges } from "@/components/store-badges";
import { Words } from "@/components/words";
import { cn } from "@/lib/utils";

const d = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

const facts = [
  ["3 toques", "para registrar una venta"],
  ["S/ 0", "para empezar"],
  ["Ventas · Stock · Fiados", "en una sola app"],
  ["Lumo IA", "incluida en la app"],
];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* Soft warm glow behind the phones, gently breathing */}
      <div
        aria-hidden="true"
        className="animate-breathe absolute inset-x-0 top-[38%] -z-10 mx-auto h-[620px] max-w-5xl rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,rgb(221_83_19/0.38),transparent_70%),radial-gradient(35%_40%_at_20%_60%,rgb(255_181_71/0.5),transparent_70%),radial-gradient(35%_40%_at_80%_55%,rgb(164_139_255/0.35),transparent_70%)] blur-2xl"
      />

      <div className={cn(container, "flex flex-col items-center pt-14 text-center sm:pt-20")}>
        <a
          href="#ia"
          className="animate-rise group flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-4 pl-1.5 text-[13px] shadow-[0_1px_2px_rgb(0_0_0/0.06)] ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
          style={d(0)}
        >
          <AiMark className="size-6 rounded-full transition-transform duration-500 group-hover:rotate-90" />
          <span>
            <b className="font-semibold">Nuevo:</b> Lumo IA, tu asistente de negocio
          </span>
        </a>

        <h1 className="mt-7 text-[clamp(44px,7.6vw,96px)] leading-[0.98] font-semibold tracking-[-0.055em] text-balance">
          <Words text="Tu negocio más ordenado." onLoad start={120} step={70} />{" "}
          {/* Mobile: the phrase wraps and each line gets its own highlight. sm+: one line, animated sweep. */}
          <span className="relative isolate sm:inline-block sm:whitespace-nowrap">
            <span
              aria-hidden="true"
              className="animate-sweep absolute inset-x-[-0.08em] bottom-[0.06em] -z-10 hidden h-[0.42em] rounded-[0.15em] bg-brand-soft sm:block"
              style={d(700)}
            />
            <span className="box-decoration-clone bg-[linear-gradient(transparent_56%,var(--color-brand-soft)_56%,var(--color-brand-soft)_94%,transparent_94%)] px-[0.08em] sm:bg-none sm:px-0">
              <Words text="Tus cuentas más claras." onLoad start={330} step={70} className="text-brand" />
            </span>
          </span>
        </h1>

        <p
          className="animate-rise mt-6 max-w-xl text-[clamp(17px,1.6vw,20px)] leading-relaxed text-pretty text-muted-foreground"
          style={d(520)}
        >
          Lumo convierte cada venta en números claros. Stock que se cuida solo, fiados sin olvidos y una IA
          que te dice cómo va tu negocio.
        </p>

        <div className="animate-rise mt-9" style={d(640)}>
          <StoreBadges />
        </div>

        {/* Three phones: rise in on load, side ones drift with the scroll */}
        <div className="relative mt-16 flex w-full justify-center sm:mt-20">
          <div className="relative z-0 hidden translate-y-14 md:block">
            <Parallax speed={0.06}>
              <div className="animate-phone -rotate-6" style={d(900)}>
                <IPhone className="w-[270px]">
                  <SaleScreen />
                </IPhone>
              </div>
            </Parallax>
          </div>
          <div className="animate-phone relative z-10 md:-mx-10" style={d(760)}>
            <IPhone>
              <HomeScreen />
            </IPhone>
          </div>
          <div className="relative z-0 hidden translate-y-14 md:block">
            <Parallax speed={0.06}>
              <div className="animate-phone rotate-6" style={d(1040)}>
                <IPhone className="w-[270px]">
                  <WeekScreen />
                </IPhone>
              </div>
            </Parallax>
          </div>

          {/* Floating notifications */}
          <div className="animate-rise absolute top-[22%] right-[2%] z-20 hidden lg:block" style={d(1600)}>
            <Parallax speed={-0.05}>
              <div
                className="animate-float flex items-center gap-3 rounded-2xl bg-primary py-3 pr-5 pl-3 text-left text-white shadow-[0_24px_50px_-20px_rgb(0_0_0/0.6)]"
                style={{ "--tilt": "3deg" } as React.CSSProperties}
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-brand text-white">
                  <Check className="size-5" strokeWidth={3} />
                </span>
                <span className="flex flex-col">
                  <span className="text-[17px] font-semibold tracking-[-0.02em]">Venta registrada</span>
                  <span className="text-sm text-white/60">S/ 6.20 · Efectivo · 7:10</span>
                </span>
              </div>
            </Parallax>
          </div>
          <div className="animate-rise absolute top-[48%] left-[1%] z-20 hidden lg:block" style={d(1850)}>
            <Parallax speed={-0.08}>
              <div
                className="animate-float flex items-center gap-3 rounded-2xl bg-white py-3 pr-5 pl-3 text-left shadow-[0_24px_50px_-20px_rgb(40_30_10/0.4)] ring-1 ring-black/5"
                style={{ "--tilt": "-3deg", "--float-delay": "-3s" } as React.CSSProperties}
              >
                <AiMark className="size-10 rounded-full" />
                <span className="flex flex-col">
                  <span className="text-[15px] font-semibold">Lumo IA</span>
                  <span className="text-sm text-muted-foreground">Rosa te debe S/ 24.70</span>
                </span>
              </div>
            </Parallax>
          </div>
        </div>
      </div>

      {/* Facts strip */}
      <div className="relative z-20 -mt-24 border-t bg-background sm:-mt-28">
        <dl className={cn(container, "grid grid-cols-2 gap-y-6 py-8 lg:grid-cols-4")}>
          {facts.map(([k, v], i) => (
            <div key={k} className="animate-rise flex flex-col items-center gap-0.5 text-center" style={d(1200 + i * 90)}>
              <dt className="text-[19px] font-semibold tracking-[-0.03em]">{k}</dt>
              <dd className="text-sm text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
