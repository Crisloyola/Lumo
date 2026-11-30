import { Reveal } from "@/components/motion";
import { Words } from "@/components/words";
import { cn } from "@/lib/utils";

export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

/** Small white pill with a coloured dot, e.g. "• Funciones". */
export function Eyebrow({
  children,
  dot = "bg-brand",
  className,
}: {
  children: React.ReactNode;
  dot?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[13px] font-medium shadow-[0_1px_2px_rgb(0_0_0/0.06)] ring-1 ring-black/5",
        className
      )}
    >
      <span className={cn("size-1.5 rounded-full", dot)} />
      {children}
    </span>
  );
}

/** Centred section header with a two-tone title: ink lead, muted rest. */
export function SectionHead({
  eyebrow,
  dot,
  lead,
  rest,
  note,
  restClassName = "text-[#a9a7a0]",
  className,
}: {
  eyebrow: string;
  dot?: string;
  lead: string;
  rest: string;
  note?: string;
  restClassName?: string;
  className?: string;
}) {
  const leadCount = lead.split(" ").length;
  return (
    <div className={cn("flex flex-col items-center gap-5 text-center", className)}>
      <Reveal>
        <Eyebrow dot={dot}>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal variant="words" delay={100}>
        <h2 className="max-w-3xl text-[clamp(34px,4.6vw,56px)] leading-[1.04] font-semibold tracking-[-0.045em] text-balance">
          <Words text={lead} /> <Words text={rest} start={leadCount * 45} className={restClassName} />
        </h2>
      </Reveal>
      {note && (
        <Reveal delay={350}>
          <p className="max-w-md text-[17px] leading-relaxed text-muted-foreground">{note}</p>
        </Reveal>
      )}
    </div>
  );
}
