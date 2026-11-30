"use client";

import { useActionState } from "react";
import Link from "next/link";

import { joinWaitlist, type FormState } from "@/app/actions";
import { errorProps, fieldError, FormMessage, Honeypot, SubmitButton } from "@/components/forms/fields";

const businessTypes = ["Bodega", "Restaurante", "Tienda de ropa", "Otro"];

/** Early-access sign-up, shown on the dark CTA band. */
export function WaitlistForm() {
  const [state, action] = useActionState<FormState, FormData>(joinWaitlist, { status: "idle" });

  if (state.status === "ok") {
    return <FormMessage state={state} className="w-full max-w-md text-left" />;
  }

  const emailError = fieldError(state, "email");
  return (
    <form action={action} noValidate className="relative flex w-full max-w-md flex-col gap-3 text-left">
      <Honeypot />
      <label htmlFor="email" className="sr-only">
        Correo de Gmail
      </label>
      <input
        {...errorProps(state, "email")}
        type="email"
        autoComplete="email"
        inputMode="email"
        required
        placeholder="tucorreo@gmail.com"
        className="h-12 w-full rounded-full bg-white/10 px-5 text-[15px] text-white ring-1 ring-white/20 outline-none placeholder:text-white/40 focus-visible:ring-2 focus-visible:ring-brand aria-invalid:ring-2 aria-invalid:ring-[#ff8a7a]"
      />
      {emailError && (
        <p id="email-error" className="-mt-1 px-5 text-[13px] font-medium text-[#ff8a7a]">
          {emailError}
        </p>
      )}

      <fieldset className="flex flex-wrap gap-2">
        <legend className="mb-2 px-1 text-[13px] text-white/55">¿Qué negocio tienes?</legend>
        {businessTypes.map((t) => (
          <label key={t} className="cursor-pointer">
            <input type="radio" name="business_type" value={t} className="peer sr-only" />
            <span className="block rounded-full px-3.5 py-1.5 text-[13px] font-medium text-white/75 ring-1 ring-white/20 transition-colors peer-checked:bg-white peer-checked:text-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-brand hover:text-white">
              {t}
            </span>
          </label>
        ))}
      </fieldset>

      <SubmitButton className="mt-1 bg-brand">Quiero probar Lumo</SubmitButton>
      {state.status === "error" && !emailError && <FormMessage state={state} />}
      <p className="px-1 text-[12px] leading-relaxed text-white/45">
        Usa el correo de tu cuenta de Google: con él te damos acceso a la prueba en Google Play. Al registrarte
        aceptas la{" "}
        <Link href="/privacidad" className="underline underline-offset-2 hover:text-white">
          política de privacidad
        </Link>
        .
      </p>
    </form>
  );
}
