import Link from "next/link";

import { downloadHref, launched } from "@/lib/site";
import { cn } from "@/lib/utils";

export function GooglePlayLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-6", className)}>
      <path fill="#4285F4" d="M3.6 1.8 13.7 12 3.6 22.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1Z" />
      <path fill="#34A853" d="M3.6 1.8c.4-.2.9-.2 1.4.1l11.9 6.8-3.2 3.3L3.6 1.8Z" />
      <path fill="#EA4335" d="m13.7 12 3.2 3.3L5 22.1c-.5.3-1 .3-1.4.1L13.7 12Z" />
      <path fill="#FBBC04" d="m16.9 8.7 3.4 1.9c1.1.6 1.1 2.2 0 2.8l-3.4 1.9-3.2-3.3 3.2-3.3Z" />
    </svg>
  );
}

export function AppleLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={cn("size-6", className)}>
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

/**
 * Store badges in the classic black style. Before launch the Google Play
 * badge reads "Muy pronto" and leads to the early-access form; the App
 * Store one is a non-interactive "coming soon" badge.
 * Use tone="dark" on dark backgrounds.
 */
export function StoreBadges({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const dark = tone === "dark";
  return (
    <div className={cn("flex flex-wrap items-center justify-center gap-2.5", className)}>
      <Link
        href={downloadHref}
        className={cn(
          "flex h-[54px] items-center gap-2.5 rounded-[14px] pr-5 pl-3.5 transition-transform hover:-translate-y-0.5 active:scale-[0.98]",
          dark ? "bg-white text-foreground" : "bg-primary text-white"
        )}
      >
        <GooglePlayLogo />
        <span className="flex flex-col text-left leading-none">
          <span className={cn("text-[10px] font-medium", dark ? "text-black/55" : "text-white/70")}>
            {launched ? "DISPONIBLE EN" : "MUY PRONTO EN"}
          </span>
          <span className="mt-0.5 text-[19px] font-semibold tracking-[-0.03em]">Google Play</span>
        </span>
      </Link>

      <div
        role="note"
        aria-label="App Store: muy pronto"
        className={cn(
          "relative flex h-[54px] cursor-default items-center gap-2.5 rounded-[14px] border pr-5 pl-3.5",
          dark ? "border-white/20 bg-white/[0.06] text-white" : "border-black/15 bg-transparent text-foreground"
        )}
      >
        <AppleLogo className="opacity-80" />
        <span className="flex flex-col text-left leading-none">
          <span className={cn("text-[10px] font-medium", dark ? "text-white/55" : "text-black/50")}>MUY PRONTO EN</span>
          <span className="mt-0.5 text-[19px] font-semibold tracking-[-0.03em] opacity-80">App Store</span>
        </span>
        <span className="absolute -top-2 -right-2 rounded-full bg-ai px-2 py-0.5 text-[10px] font-semibold text-white shadow">
          Pronto
        </span>
      </div>
    </div>
  );
}
