import { cn } from "@/lib/utils";

const SPARK =
  "M12 2c.6 5.6 4.4 9.4 10 10-5.6.6-9.4 4.4-10 10-.6-5.6-4.4-9.4-10-10 5.6-.6 9.4-4.4 10-10Z";

/** The bare spark glyph of Lumo IA. */
export function AiSpark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-4", className)}>
      <path d={SPARK} fill="currentColor" />
    </svg>
  );
}

/** Lumo IA badge: the spark on a violet gradient tile. */
export function AiMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#9a7bff,#6a4dff_55%,#b04dff)] text-white shadow-[0_6px_16px_-6px_rgb(123_92_255/0.8)]",
        className
      )}
    >
      <AiSpark className="size-[55%]" />
    </span>
  );
}
