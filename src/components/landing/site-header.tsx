"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";

import { Logo } from "@/components/logo";
import { StoreBadges } from "@/components/store-badges";
import { launched } from "@/lib/site";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/#funciones", label: "Funciones" },
  { href: "/#ia", label: "Lumo IA" },
  { href: "/#precios", label: "Precios" },
  { href: "/#faq", label: "Ayuda" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Tighten the bar once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close the mobile menu on Escape or when the screen grows to desktop size.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:pt-4">
      <div
        className={cn(
          "mx-auto rounded-[26px] ring-1 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          scrolled
            ? "max-w-4xl bg-white/85 shadow-[0_16px_40px_-14px_rgb(40_30_10/0.28)] ring-black/5"
            : "max-w-5xl bg-white/90 shadow-[0_10px_30px_-12px_rgb(40_30_10/0.12)] ring-black/5"
        )}
      >
        <div className="flex h-[60px] items-center justify-between gap-4 pr-2 pl-4">
          <Link href="/" aria-label="Lumo, inicio" onClick={() => setOpen(false)}>
            <Logo />
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-[15px] transition-colors hover:bg-black/[0.04]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <Link
              href="/#descargar"
              className="group hidden h-11 items-center gap-2 rounded-full bg-primary px-5 text-[15px] font-semibold text-white sm:flex"
            >
              {launched ? "Descargar" : "Probar gratis"}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="flex size-11 items-center justify-center rounded-full bg-[#f6f5f1] md:hidden"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              aria-controls="menu-movil"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <nav
          id="menu-movil"
          aria-label="Principal"
          hidden={!open}
          className={cn("flex-col gap-1 px-3 pb-4 md:hidden", open && "animate-rise flex")}
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-3 py-3 text-lg font-semibold tracking-[-0.02em] hover:bg-black/[0.04]"
            >
              {item.label}
            </Link>
          ))}
          <StoreBadges className="mt-2 justify-start px-2" />
        </nav>
      </div>
    </header>
  );
}
