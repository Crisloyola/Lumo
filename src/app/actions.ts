"use server";

import { insertRow } from "@/lib/supabase";
import { contact } from "@/lib/site";

export type FormState =
  | { status: "idle" }
  | { status: "ok"; message: string; code?: string }
  | { status: "error"; message: string; fields?: Record<string, string> };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const fallback = `No pudimos enviar el formulario. Inténtalo de nuevo o escríbenos a ${contact.email}.`;

function text(form: FormData, name: string, max: number) {
  const v = form.get(name);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/** Bots fill the hidden "website" field; people never see it. */
function isBot(form: FormData) {
  return text(form, "website", 200) !== "";
}

export async function joinWaitlist(_: FormState, form: FormData): Promise<FormState> {
  const email = text(form, "email", 254).toLowerCase();
  const businessType = text(form, "business_type", 40);
  if (!EMAIL.test(email)) return { status: "error", message: "Revisa tu correo.", fields: { email: "Correo no válido" } };
  if (isBot(form)) return { status: "ok", message: "¡Listo!" };

  // A repeated email is silently ignored, so signing up twice still reads as success.
  const ok = await insertRow("waitlist", { email, business_type: businessType || null }, { ignoreDuplicatesOn: "email" });
  if (!ok) return { status: "error", message: fallback };
  return { status: "ok", message: "¡Listo! Te escribiremos cuando la prueba en Google Play esté abierta." };
}

export async function requestDeletion(_: FormState, form: FormData): Promise<FormState> {
  const email = text(form, "email", 254).toLowerCase();
  const reason = text(form, "reason", 1000);
  if (!EMAIL.test(email)) return { status: "error", message: "Revisa tu correo.", fields: { email: "Correo no válido" } };
  if (form.get("confirm") !== "on") {
    return { status: "error", message: "Confirma que quieres eliminar tu cuenta.", fields: { confirm: "Obligatorio" } };
  }
  if (isBot(form)) return { status: "ok", message: "Solicitud recibida." };

  const ok = await insertRow("deletion_requests", { email, reason: reason || null });
  if (!ok) return { status: "error", message: fallback };
  return {
    status: "ok",
    message: `Recibimos tu solicitud. Te escribiremos a ${email} para confirmar que eres el titular de la cuenta y eliminaremos tus datos en un máximo de 30 días.`,
  };
}

export async function submitComplaint(_: FormState, form: FormData): Promise<FormState> {
  const v = {
    kind: text(form, "kind", 10),
    full_name: text(form, "full_name", 120),
    doc_type: text(form, "doc_type", 10),
    doc_number: text(form, "doc_number", 20),
    address: text(form, "address", 200),
    phone: text(form, "phone", 20),
    email: text(form, "email", 254).toLowerCase(),
    guardian: text(form, "guardian", 120),
    item_type: text(form, "item_type", 10),
    item_description: text(form, "item_description", 300),
    amount: text(form, "amount", 12),
    detail: text(form, "detail", 3000),
    request: text(form, "request", 2000),
  };

  const fields: Record<string, string> = {};
  if (!["reclamo", "queja"].includes(v.kind)) fields.kind = "Elige reclamo o queja";
  if (!v.full_name) fields.full_name = "Obligatorio";
  if (!["DNI", "CE", "Pasaporte", "RUC"].includes(v.doc_type)) fields.doc_type = "Obligatorio";
  if (!v.doc_number) fields.doc_number = "Obligatorio";
  if (!v.address) fields.address = "Obligatorio";
  if (!EMAIL.test(v.email)) fields.email = "Correo no válido";
  if (!["producto", "servicio"].includes(v.item_type)) fields.item_type = "Obligatorio";
  if (!v.item_description) fields.item_description = "Obligatorio";
  if (v.amount && !/^\d+(\.\d{1,2})?$/.test(v.amount)) fields.amount = "Usa solo números, ej. 29.90";
  if (!v.detail) fields.detail = "Obligatorio";
  if (!v.request) fields.request = "Obligatorio";
  if (form.get("accept") !== "on") fields.accept = "Obligatorio";
  if (Object.keys(fields).length) return { status: "error", message: "Revisa los campos marcados.", fields };
  if (isBot(form)) return { status: "ok", message: "Recibido.", code: "LR-0" };

  const now = new Date();
  const code = `LR-${now.getFullYear()}-${now.getTime().toString(36).toUpperCase()}`;
  const ok = await insertRow("complaints", {
    ...v,
    code,
    phone: v.phone || null,
    guardian: v.guardian || null,
    amount: v.amount ? Number(v.amount) : null,
  });
  if (!ok) return { status: "error", message: fallback };
  return {
    status: "ok",
    code,
    message: `Registramos tu ${v.kind}. Te responderemos a ${v.email} en un plazo máximo de 15 días hábiles.`,
  };
}
