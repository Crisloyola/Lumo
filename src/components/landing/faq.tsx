import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { container, Eyebrow } from "@/components/landing/section";
import { Reveal } from "@/components/motion";
import { Words } from "@/components/words";
import { faqs } from "@/lib/data";
import { contact } from "@/lib/site";
import { Mail, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function Faq() {
  return (
    <section id="faq" className={cn(container, "grid gap-10 pb-24 sm:pb-32 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16")}>
      <Reveal className="flex flex-col items-start gap-5 lg:sticky lg:top-28 lg:self-start">
        <Eyebrow>Ayuda</Eyebrow>
        <Reveal variant="words" delay={100}>
          <h2 className="text-[clamp(34px,4.6vw,56px)] leading-[1.04] font-semibold tracking-[-0.045em]">
            <Words text="¿Preguntas?" /> <Words text="Tenemos respuestas." start={45} className="text-[#a9a7a0]" />
          </h2>
        </Reveal>
        <p className="max-w-sm text-[17px] leading-relaxed text-muted-foreground">
          Si no encuentras lo que buscas, escríbenos y te ayudamos.
        </p>
        <div className="flex flex-wrap gap-2">
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-[15px] font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-semibold ring-1 ring-black/10 transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Mail className="size-4" aria-hidden="true" />
            Correo
          </a>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <Accordion type="single" collapsible defaultValue="item-0" className="flex flex-col gap-2">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="rounded-2xl border-0 bg-white px-5 ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-[0_12px_30px_-16px_rgb(40_30_10/0.3)]">
              <AccordionTrigger className="py-5 text-base font-medium hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}
