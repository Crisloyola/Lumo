import { SiteFooter } from "@/components/landing/cta-footer";
import { container, Eyebrow } from "@/components/landing/section";
import { SiteHeader } from "@/components/landing/site-header";
import { company, contact } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Typography for long legal text written as plain JSX. */
export const prose = cn(
  "flex flex-col gap-4 text-[16px] leading-[1.7] text-foreground/80",
  "[&_h2]:mt-8 [&_h2]:scroll-mt-28 [&_h2]:text-[22px] [&_h2]:leading-tight [&_h2]:font-semibold [&_h2]:tracking-[-0.03em] [&_h2]:text-foreground",
  "[&_h3]:mt-3 [&_h3]:font-semibold [&_h3]:text-foreground",
  "[&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-1.5 [&_ul]:pl-5 [&_li]:marker:text-brand",
  "[&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-2 [&_strong]:text-foreground"
);

export function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className={cn(container, "max-w-3xl pt-16 pb-24 sm:pt-24 sm:pb-32")}>
        <header className="flex flex-col items-start gap-5 border-b border-black/5 pb-10">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="text-[clamp(34px,5vw,56px)] leading-[1.04] font-semibold tracking-[-0.045em] text-balance">
            {title}
          </h1>
          {intro && <div className="max-w-2xl text-[17px] leading-relaxed text-muted-foreground">{intro}</div>}
          {updated && <p className="font-mono text-xs text-muted-foreground">Última actualización: {updated}</p>}
        </header>
        <div className="pt-10">{children}</div>
      </main>
      <SiteFooter />
    </>
  );
}

/** Who is responsible, for the end of every legal page. */
export function ContactBlock() {
  return (
    <div className="mt-10 flex flex-col gap-1 rounded-[24px] bg-white p-6 text-[15px] ring-1 ring-black/5">
      <p className="font-semibold">¿Dudas sobre este documento?</p>
      <p className="text-muted-foreground">
        Escríbenos a{" "}
        <a href={`mailto:${contact.email}`} className="font-medium text-foreground underline underline-offset-2">
          {contact.email}
        </a>{" "}
        o por{" "}
        <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-2">
          WhatsApp
        </a>
        .
      </p>
      <p className="mt-2 text-[13px] text-muted-foreground">
        {company.legalName}
        {company.ruc && ` · RUC ${company.ruc}`}
        {company.address && ` · ${company.address}`}
      </p>
    </div>
  );
}
