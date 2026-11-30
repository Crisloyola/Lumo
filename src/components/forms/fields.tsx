"use client";

import { useFormStatus } from "react-dom";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";

import type { FormState } from "@/app/actions";
import { cn } from "@/lib/utils";

export const inputClass =
  "w-full rounded-2xl bg-white px-4 text-[15px] ring-1 ring-black/10 outline-none transition-shadow placeholder:text-black/35 focus-visible:ring-2 focus-visible:ring-brand aria-invalid:ring-2 aria-invalid:ring-danger-foreground";

/** Label + control + error line. */
export function Field({
  label,
  name,
  error,
  hint,
  optional,
  className,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
        {optional && <span className="font-normal text-muted-foreground"> (opcional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} className="text-[13px] font-medium text-danger-foreground">
          {error}
        </p>
      ) : (
        hint && <p className="text-[13px] text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}

/** Props that wire a control to its <Field> error. */
export function errorProps(state: FormState, name: string) {
  const error = state.status === "error" ? state.fields?.[name] : undefined;
  return { id: name, name, "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${name}-error` : undefined };
}

export function fieldError(state: FormState, name: string) {
  return state.status === "error" ? state.fields?.[name] : undefined;
}

/** Hidden field that only bots fill in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Sitio web
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({ children, className }: { children: React.ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-[15px] font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-70",
        className
      )}
    >
      {pending && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
      {pending ? "Enviando…" : children}
    </button>
  );
}

/** Announces the result of a submit to screen readers too. */
export function FormMessage({ state, className }: { state: FormState; className?: string }) {
  return (
    <div role="status" aria-live="polite" className={className}>
      {state.status !== "idle" && (
        <p
          className={cn(
            "flex items-start gap-2 rounded-2xl px-4 py-3 text-[15px] leading-relaxed",
            state.status === "ok" ? "bg-[#e7f6ec] text-[#14532d]" : "bg-danger text-danger-foreground"
          )}
        >
          {state.status === "ok" ? (
            <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          ) : (
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          )}
          <span>{state.message}</span>
        </p>
      )}
    </div>
  );
}
