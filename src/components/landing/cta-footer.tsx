import Link from "next/link";

import { HomeScreen, IPhone } from "@/components/landing/phone";
import { container } from "@/components/landing/section";
import { LogoTile } from "@/components/logo";
import { Reveal } from "@/components/motion";
import { StoreBadges } from "@/components/store-badges";
import { WaitlistForm } from "@/components/forms/waitlist-form";
import { contact, launched } from "@/lib/site";
import { Words } from "@/components/words";
import { cn } from "@/lib/utils";

export function Cta() {
  return (
    <section id="descargar" className="relative isolate overflow-hidden rounded-t-[40px] bg-primary pt-24 text-white sm:rounded-t-[56px] sm:pt-32">
      <div
        aria-hidden="true"
        className="animate-breathe absolute inset-x-0 bottom-0 -z-10 mx-auto h-[520px] max-w-4xl rounded-full bg-[radial-gradient(50%_50%_at_50%_60%,rgb(221_83_19/0.45),transparent_70%),radial-gradient(35%_40%_at_25%_70%,rgb(255_181_71/0.3),transparent_70%),radial-gradient(30%_35%_at_80%_75%,rgb(123_92_255/0.3),transparent_70%)] blur-2xl"
      />
      <Reveal className={cn(container, "flex flex-col items-center gap-6 text-center")}>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[13px] font-medium ring-1 ring-white/15">
          <span className="size-1.5 rounded-full bg-brand" />
          {launched ? "Gratis para Android · Muy pronto en iPhone" : "Muy pronto en Android · Después en iPhone"}
        </span>
        <Reveal variant="words" delay={100}>
          <h2 className="max-w-3xl text-[clamp(38px,6vw,76px)] leading-[1.0] font-semibold tracking-[-0.05em] text-balance">
            <Words text="Tu caja cuadrada" /> <Words text="empieza hoy." start={135} className="text-brand" />
          </h2>
        </Reveal>
        <p className="max-w-md text-[17px] leading-relaxed text-white/60">
          {launched
            ? "Descarga Lumo y cierra tu primer día sin calculadora."
            : "Déjanos tu correo y sé de los primeros en probar Lumo, gratis, antes del lanzamiento."}
        </p>
        {launched ? (
          <StoreBadges tone="dark" className="mt-2" />
        ) : (
          <div id="acceso-anticipado" className="mt-2 flex w-full scroll-mt-28 justify-center">
            <WaitlistForm />
          </div>
        )}
      </Reveal>

      <Reveal className="mt-16 flex h-[340px] justify-center overflow-hidden sm:h-[400px]">
        <div aria-hidden="true" className="rise-child">
          <IPhone>
            <HomeScreen />
          </IPhone>
        </div>
      </Reveal>
    </section>
  );
}

const links = [
  { href: "/#funciones", label: "Funciones" },
  { href: "/#ia", label: "Lumo IA" },
  { href: "/#precios", label: "Precios" },
  { href: "/#faq", label: "Ayuda" },
];

const legal = [
  { href: "/privacidad", label: "Privacidad" },
  { href: "/terminos", label: "Términos" },
  { href: "/eliminar-cuenta", label: "Eliminar cuenta" },
  { href: "/libro-de-reclamaciones", label: "Libro de Reclamaciones" },
];

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-primary text-white">
      <div className={cn(container, "flex flex-col gap-8 border-t border-white/10 pt-10")}>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <span className="flex items-center gap-2">
            <LogoTile inverted />
            <span className="font-logo text-[21px] font-extrabold tracking-[-0.05em]">lumo</span>
          </span>
          <nav aria-label="Pie de página" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
            {links.map((l) => (
              <Link key={l.label} href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-col justify-between gap-4 text-sm sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-white/60">
            <a href={`mailto:${contact.email}`} className="transition-colors hover:text-white">
              {contact.email}
            </a>
            <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
              Escríbenos por WhatsApp
            </a>
          </div>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2 text-white/60">
            {legal.map((l) => (
              <Link key={l.href} href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-col justify-between gap-2 text-sm text-white/40 sm:flex-row">
          <span>© 2026 Lumo</span>
          <span>Hecho para negocios de barrio.</span>
        </div>
      </div>
      <Reveal variant="words">
        <div
          aria-hidden="true"
          className="mt-6 overflow-hidden text-center font-logo text-[clamp(120px,30vw,420px)] leading-[0.75] font-extrabold tracking-[-0.07em] text-brand select-none"
        >
          <Words text="lumo" letters step={90} />
        </div>
      </Reveal>
      <p className="pt-4 pb-8 text-center text-[13px] font-medium tracking-[0.02em] text-[#f1e4d3]/45">by nexusdv</p>
    </footer>
  );
}
