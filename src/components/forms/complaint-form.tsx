"use client";

import { useActionState } from "react";
import { Printer } from "lucide-react";

import { submitComplaint, type FormState } from "@/app/actions";
import { errorProps, Field, fieldError, FormMessage, Honeypot, inputClass, SubmitButton } from "@/components/forms/fields";
import { cn } from "@/lib/utils";

const input = cn(inputClass, "h-12");
const area = cn(inputClass, "py-3");

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-4 border-t border-black/5 pt-6 first:border-t-0 first:pt-0">
      <legend className="mb-4 flex items-center gap-2 text-[17px] font-semibold tracking-[-0.02em]">
        <span className="flex size-6 items-center justify-center rounded-full bg-primary text-[12px] text-white">{n}</span>
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

function Choice({ name, value, label, desc }: { name: string; value: string; label: string; desc?: string }) {
  return (
    <label className="flex flex-1 cursor-pointer items-start gap-3 rounded-2xl p-4 ring-1 ring-black/10 has-checked:ring-2 has-checked:ring-primary">
      <input type="radio" name={name} value={value} required className="mt-1 accent-[var(--primary)]" />
      <span className="flex flex-col gap-0.5">
        <span className="font-semibold">{label}</span>
        {desc && <span className="text-[13px] leading-snug text-muted-foreground">{desc}</span>}
      </span>
    </label>
  );
}

export function ComplaintForm() {
  const [state, action] = useActionState<FormState, FormData>(submitComplaint, { status: "idle" });
  const err = (n: string) => fieldError(state, n);

  if (state.status === "ok") {
    return (
      <div className="flex flex-col gap-4 rounded-[28px] bg-white p-6 ring-1 ring-black/5 sm:p-8">
        <p className="font-mono text-xs text-muted-foreground">
          Hoja de reclamación N.° · {new Intl.DateTimeFormat("es-PE", { dateStyle: "long", timeZone: "America/Lima" }).format(new Date())}
        </p>
        <p className="text-[28px] font-semibold tracking-[-0.03em]">{state.code}</p>
        <FormMessage state={state} />
        <p className="text-[15px] text-muted-foreground">
          Guarda este número: lo necesitarás para hacer seguimiento. Puedes imprimir esta constancia o guardarla como PDF.
        </p>
        <button
          type="button"
          onClick={() => window.print()}
          className="flex h-11 items-center gap-2 self-start rounded-full bg-primary px-5 text-[15px] font-semibold text-white print:hidden"
        >
          <Printer className="size-4" aria-hidden="true" />
          Imprimir constancia
        </button>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="relative flex flex-col gap-6 rounded-[28px] bg-white p-6 ring-1 ring-black/5 sm:p-8">
      <Honeypot />

      <Section n={1} title="Identificación del consumidor">
        <Field label="Nombre completo" name="full_name" error={err("full_name")}>
          <input {...errorProps(state, "full_name")} autoComplete="name" className={input} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
          <Field label="Documento" name="doc_type" error={err("doc_type")}>
            <select {...errorProps(state, "doc_type")} defaultValue="DNI" className={input}>
              <option>DNI</option>
              <option value="CE">Carné de extranjería</option>
              <option>Pasaporte</option>
              <option>RUC</option>
            </select>
          </Field>
          <Field label="Número de documento" name="doc_number" error={err("doc_number")}>
            <input {...errorProps(state, "doc_number")} inputMode="numeric" className={input} />
          </Field>
        </div>
        <Field label="Domicilio" name="address" error={err("address")}>
          <input {...errorProps(state, "address")} autoComplete="street-address" className={input} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Correo electrónico" name="email" error={err("email")} hint="Aquí te enviaremos la respuesta.">
            <input {...errorProps(state, "email")} type="email" autoComplete="email" className={input} />
          </Field>
          <Field label="Teléfono" name="phone" optional>
            <input {...errorProps(state, "phone")} type="tel" autoComplete="tel" className={input} />
          </Field>
        </div>
        <Field label="Padre, madre o apoderado" name="guardian" optional hint="Solo si quien reclama es menor de edad.">
          <input {...errorProps(state, "guardian")} className={input} />
        </Field>
      </Section>

      <Section n={2} title="Identificación del bien contratado">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Choice name="item_type" value="servicio" label="Servicio" desc="Suscripción o uso de la app Lumo." />
          <Choice name="item_type" value="producto" label="Producto" />
        </div>
        {err("item_type") && <p className="-mt-2 text-[13px] font-medium text-danger-foreground">{err("item_type")}</p>}
        <div className="grid gap-4 sm:grid-cols-[1fr_180px]">
          <Field label="Descripción" name="item_description" error={err("item_description")}>
            <input {...errorProps(state, "item_description")} placeholder="Ej. Plan Pro mensual" className={input} />
          </Field>
          <Field label="Monto reclamado (S/)" name="amount" optional error={err("amount")}>
            <input {...errorProps(state, "amount")} inputMode="decimal" placeholder="0.00" className={input} />
          </Field>
        </div>
      </Section>

      <Section n={3} title="Detalle de la reclamación">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Choice name="kind" value="reclamo" label="Reclamo" desc="Disconformidad con el producto o servicio." />
          <Choice name="kind" value="queja" label="Queja" desc="Malestar con la atención, sin relación con el producto o servicio." />
        </div>
        {err("kind") && <p className="-mt-2 text-[13px] font-medium text-danger-foreground">{err("kind")}</p>}
        <Field label="Detalle" name="detail" error={err("detail")}>
          <textarea {...errorProps(state, "detail")} rows={5} maxLength={3000} className={area} />
        </Field>
        <Field label="Pedido" name="request" error={err("request")} hint="¿Qué solución esperas?">
          <textarea {...errorProps(state, "request")} rows={3} maxLength={2000} className={area} />
        </Field>
      </Section>

      <div className="flex flex-col gap-1.5">
        <label className="flex items-start gap-3 text-[15px] leading-snug">
          <input {...errorProps(state, "accept")} type="checkbox" className="mt-0.5 size-5 shrink-0 accent-[var(--primary)]" />
          Declaro que los datos son verdaderos y autorizo su uso para atender esta reclamación.
        </label>
        {err("accept") && <p className="pl-8 text-[13px] font-medium text-danger-foreground">{err("accept")}</p>}
      </div>

      <FormMessage state={state} />
      <SubmitButton className="self-start">Enviar hoja de reclamación</SubmitButton>
    </form>
  );
}
