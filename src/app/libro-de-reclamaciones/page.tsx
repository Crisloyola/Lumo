import type { Metadata } from "next";

import { ComplaintForm } from "@/components/forms/complaint-form";
import { LegalPage, prose } from "@/components/legal/legal-page";
import { company, contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Libro de Reclamaciones",
  description: "Registra un reclamo o una queja sobre Lumo. Te respondemos en un máximo de 15 días hábiles.",
  alternates: { canonical: "/libro-de-reclamaciones" },
};

export default function ComplaintsPage() {
  return (
    <LegalPage
      eyebrow="Atención al consumidor"
      title="Libro de Reclamaciones"
      intro={
        <p>
          Conforme al Código de Protección y Defensa del Consumidor (Ley N.° 29571), ponemos a tu disposición este Libro
          de Reclamaciones virtual.
        </p>
      }
    >
      <div className="mb-6 flex flex-col gap-1 rounded-[24px] bg-sand p-6 text-[15px]">
        <p className="font-semibold">Proveedor</p>
        <p>{company.legalName}</p>
        {company.ruc && <p>RUC {company.ruc}</p>}
        {company.address && <p>{company.address}</p>}
        <p className="text-muted-foreground">{contact.email}</p>
      </div>

      <ComplaintForm />

      <div className={`${prose} mt-8 text-[14px]`}>
        <ul>
          <li>
            <strong>Reclamo</strong>: disconformidad relacionada con los productos o servicios.{" "}
            <strong>Queja</strong>: disconformidad no relacionada con los productos o servicios, o malestar respecto a la
            atención al público.
          </li>
          <li>La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante el INDECOPI.</li>
          <li>El proveedor deberá dar respuesta al reclamo o queja en un plazo no mayor a quince (15) días hábiles.</li>
        </ul>
      </div>
    </LegalPage>
  );
}
