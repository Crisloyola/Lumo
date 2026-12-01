import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
  /** Color del trazo de la L */
  stroke?: string;
  /** Color de la pieza interior */
  piece?: string;
};

/** Símbolo de Lumo: una L de esquinas rectas con una pieza de luz en su interior. */
export function LogoMark({
  className,
  stroke = "currentColor",
  piece = "currentColor",
}: LogoMarkProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-6", className)}>
      <path d="M12 4v48h48" fill="none" stroke={stroke} strokeWidth={12} />
      <rect x={30} y={18} width={16} height={16} fill={piece} />
    </svg>
  );
}

/**
 * App-icon style tile: rounded black tile, white L, orange light piece.
 * Use `inverted` on dark backgrounds (white square, black L).
 */
export function LogoTile({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-[10px]",
        inverted ? "bg-white" : "bg-primary",
        className
      )}
    >
      <LogoMark className="size-[58%]" stroke={inverted ? "var(--primary)" : "#fff"} piece="var(--brand)" />
    </span>
  );
}

export function Logo({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <LogoTile className={markClassName} />
      <span className="font-logo text-[21px] font-extrabold tracking-[-0.05em]">lumo</span>
    </span>
  );
}
