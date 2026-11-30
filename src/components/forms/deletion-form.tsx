"use client";

import { useActionState } from "react";

import { requestDeletion, type FormState } from "@/app/actions";
import { errorProps, Field, fieldError, FormMessage, Honeypot, inputClass, SubmitButton } from "@/components/forms/fields";
import { cn } from "@/lib/utils";

export function DeletionForm() {
  const [state, action] = useActionState<FormState, FormData>(requestDeletion, { status: "idle" });

  if (state.status === "ok") return <FormMessage state={state} />;

  return (
    <form action={action} noValidate className="relative flex flex-col gap-5 rounded-[28px] bg-white p-6 ring-1 ring-black/5 sm:p-8">
      <Honeypot />
      <Field label="Correo de tu cuenta Lumo" name="email" error={fieldError(state, "email")}>
        <input {...errorProps(state, "email")} type="email" autoComplete="email" required className={cn(inputClass, "h-12")} />
      </Field>
      <Field label="¿Por qué te vas?" name="reason" optional hint="Nos ayuda a mejorar.">
        <textarea {...errorProps(state, "reason")} rows={3} maxLength={1000} className={cn(inputClass, "py-3")} />
      </Field>
      <div className="flex flex-col gap-1.5">
        <label className="flex items-start gap-3 text-[15px] leading-snug">
          <input
            {...errorProps(state, "confirm")}
            type="checkbox"
            required
            className="mt-0.5 size-5 shrink-0 accent-[var(--primary)]"
          />
          Entiendo que se eliminarán mi cuenta y todos los datos de mi negocio, y que no se pueden recuperar.
        </label>
        {fieldError(state, "confirm") && (
          <p id="confirm-error" className="pl-8 text-[13px] font-medium text-danger-foreground">
            {fieldError(state, "confirm")}
          </p>
        )}
      </div>
      <FormMessage state={state} />
      <SubmitButton className="self-start">Solicitar eliminación</SubmitButton>
    </form>
  );
}
