import type { Metadata } from "next";
import Link from "next/link";

import { DeletionForm } from "@/components/forms/deletion-form";
import { ContactBlock, LegalPage, prose } from "@/components/legal/legal-page";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Eliminar tu cuenta",
  description: "Cómo eliminar tu cuenta de Lumo y todos los datos de tu negocio, desde la app o desde esta página.",
  alternates: { canonical: "/eliminar-cuenta" },
};

export default function DeleteAccountPage() {
  return (
    <LegalPage
      eyebrow="Tu cuenta"
      title="Eliminar tu cuenta de Lumo"
      intro={<p>Puedes eliminar tu cuenta y los datos de tu negocio cuando quieras, desde la app o desde esta página.</p>}
    >
      <div className={prose}>
        <h2 id="app">Desde la app</h2>
        <ul>
          <li>Abre Lumo y entra a <strong>Ajustes</strong>.</li>
          <li>Toca <strong>Cuenta</strong> y luego <strong>Eliminar cuenta</strong>.</li>
          <li>Confirma con tu contraseña o con tu cuenta de Google.</li>
        </ul>

        <h2 id="web">Desde la web</h2>
        <p>
          Si ya no tienes la app instalada, completa este formulario. Te escribiremos al correo de tu cuenta para confirmar
          que eres el titular antes de borrar nada.
        </p>
      </div>

      <div className="mt-6">
        <DeletionForm />
      </div>

      <div className={`${prose} mt-6`}>
        <h2 id="importante">Antes de eliminarla</h2>
        <p>
          <strong>Eliminar la cuenta no cancela tu suscripción.</strong> Cancélala primero en Google Play &gt; Pagos y
          suscripciones para que no se te vuelva a cobrar.
        </p>

        <h2 id="que-se-borra">Qué se elimina</h2>
        <ul>
          <li>Tu cuenta, tus datos de acceso y los accesos de tus vendedores.</li>
          <li>Productos, inventario, ventas, cierres de caja, reportes y fiados (incluidos los datos de tus clientes).</li>
          <li>Tus conversaciones con Lumo IA.</li>
        </ul>

        <h2 id="plazos">Plazos y qué se conserva</h2>
        <ul>
          <li>Eliminamos tus datos de nuestros servidores en un máximo de 30 días desde que confirmas la solicitud.</li>
          <li>Las copias de seguridad se borran en los 30 días siguientes.</li>
          <li>
            Solo conservamos lo que la ley nos obliga a guardar, como los reclamos registrados en el Libro de
            Reclamaciones.
          </li>
        </ul>
        <p>
          ¿Solo quieres borrar algunos datos y no toda la cuenta? Escríbenos a{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>. Más detalles en la{" "}
          <Link href="/privacidad">política de privacidad</Link>.
        </p>
      </div>
      <ContactBlock />
    </LegalPage>
  );
}
