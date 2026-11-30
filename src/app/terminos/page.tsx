import type { Metadata } from "next";
import Link from "next/link";

import { ContactBlock, LegalPage, prose } from "@/components/legal/legal-page";
import { plans } from "@/lib/data";
import { company, contact, legalUpdated } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Las condiciones para usar Lumo: cuenta, planes, pagos por Google Play, cancelación y responsabilidades.",
  alternates: { canonical: "/terminos" },
};

const soles = (n: number) => `S/ ${n.toFixed(2)}`;

export default function TermsPage() {
  const paid = plans.filter((p) => p.monthly > 0);
  return (
    <LegalPage
      eyebrow="Legal"
      title="Términos y condiciones"
      updated={legalUpdated}
      intro={
        <p>
          Estas condiciones regulan el uso de la app Lumo y de este sitio web. Al crear una cuenta o usar la app aceptas
          estos términos y nuestra <Link href="/privacidad" className="font-medium text-foreground underline underline-offset-2">política de privacidad</Link>.
        </p>
      }
    >
      <div className={prose}>
        <h2 id="servicio">1. El servicio</h2>
        <p>
          Lumo es una aplicación para registrar ventas, controlar inventario y fiados, y consultar el estado de tu negocio
          con un asistente de inteligencia artificial (Lumo IA). La ofrece <strong>{company.legalName}</strong>
          {company.ruc && <> (RUC {company.ruc})</>}. Lumo es una herramienta de gestión: no es un sistema de facturación
          electrónica ni reemplaza a tu contador.
        </p>

        <h2 id="cuenta">2. Tu cuenta</h2>
        <ul>
          <li>Debes ser mayor de 18 años y dar datos verdaderos al registrarte.</li>
          <li>
            Eres responsable de lo que se haga con tu cuenta y con los accesos de los vendedores que invites. Cuida tu
            contraseña y avísanos si sospechas un uso no autorizado.
          </li>
          <li>
            Eres responsable de la información que registras, incluidos los datos de tus clientes de fiado, y de contar
            con su autorización para anotarlos y escribirles.
          </li>
        </ul>

        <h2 id="planes">3. Planes y precios</h2>
        <p>
          El plan <strong>Gratis</strong> no tiene costo y tiene los límites que se indican en la app y en la sección de
          precios. Los planes de pago son:
        </p>
        <ul>
          {paid.map((p) => (
            <li key={p.name}>
              <strong>{p.name}</strong>: {soles(p.monthly)} al mes o {soles(p.yearly)} al año.
            </li>
          ))}
        </ul>
        <p>
          Los precios están en soles e incluyen IGV. Podemos cambiar los precios avisándote con al menos 30 días de
          anticipación; el cambio se aplica desde tu siguiente renovación.
        </p>

        <h2 id="pagos">4. Pagos, prueba gratis y renovación</h2>
        <ul>
          <li>
            Los pagos se hacen a través de <strong>Google Play</strong> con el medio de pago de tu cuenta de Google, y se
            rigen también por las condiciones de Google Play.
          </li>
          <li>
            El plan Pro incluye una prueba gratis de 7 días para cuentas nuevas. Si no cancelas antes de que termine, se
            cobra el plan elegido.
          </li>
          <li>Las suscripciones se renuevan automáticamente cada mes o cada año hasta que las canceles.</li>
        </ul>

        <h2 id="cancelacion">5. Cancelación y reembolsos</h2>
        <p>
          Puedes cancelar cuando quieras desde Google Play &gt; Pagos y suscripciones. Mantienes tu plan hasta el final del
          periodo ya pagado y después tu cuenta pasa al plan Gratis, sin perder tus datos. Los reembolsos se gestionan
          según las políticas de Google Play; si tienes un problema con un cobro escríbenos a{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a> y te ayudamos.
        </p>

        <h2 id="offline">6. Uso sin conexión y sincronización</h2>
        <p>
          La app funciona sin internet y sincroniza tus datos cuando vuelve la conexión. Hasta que eso pase, la información
          solo está en tu celular. No somos responsables por datos que se pierdan antes de sincronizarse, por ejemplo si
          desinstalas la app, restableces o pierdes el equipo sin conexión.
        </p>

        <h2 id="ia">7. Lumo IA</h2>
        <p>
          Lumo IA da respuestas automáticas a partir de tus datos. Son <strong>orientativas</strong>: pueden contener
          errores y no constituyen asesoría contable, tributaria, financiera ni legal. Las decisiones que tomes con base en
          ellas son tuyas. Los límites de preguntas dependen de tu plan.
        </p>

        <h2 id="uso">8. Uso permitido</h2>
        <p>No puedes usar Lumo para:</p>
        <ul>
          <li>Actividades ilegales, o para registrar o vender productos prohibidos.</li>
          <li>Enviar mensajes no deseados, acosar a tus clientes o usar sus datos para otros fines.</li>
          <li>Intentar acceder a datos de otros negocios, copiar, descompilar o sobrecargar el servicio.</li>
        </ul>
        <p>Si incumples estas reglas podemos suspender o cerrar tu cuenta, avisándote cuando sea posible.</p>

        <h2 id="datos">9. Tus datos y nuestro contenido</h2>
        <p>
          Los datos de tu negocio son tuyos. Nos das permiso para guardarlos y procesarlos solo para prestarte el servicio,
          como se explica en la política de privacidad. La marca Lumo, el diseño y el software son de {company.legalName}.
        </p>

        <h2 id="disponibilidad">10. Disponibilidad y cambios del servicio</h2>
        <p>
          Trabajamos para que Lumo esté siempre disponible, pero puede haber interrupciones por mantenimiento o causas
          ajenas a nosotros. Podemos mejorar, cambiar o retirar funciones; si un cambio afecta lo que pagaste, te
          avisaremos con anticipación.
        </p>

        <h2 id="responsabilidad">11. Responsabilidad</h2>
        <p>
          Lumo se ofrece tal como está. En la medida en que la ley lo permita, no respondemos por lucro cesante ni por
          daños indirectos derivados del uso de la app, y nuestra responsabilidad total se limita a lo que pagaste en los
          últimos 12 meses. Nada de esto limita los derechos que te reconoce el Código de Protección y Defensa del
          Consumidor.
        </p>

        <h2 id="baja">12. Eliminar tu cuenta</h2>
        <p>
          Puedes eliminar tu cuenta cuando quieras desde la app o en <Link href="/eliminar-cuenta">Eliminar cuenta</Link>.
          Eliminar la cuenta no cancela la suscripción de Google Play: cancélala primero para que no se te cobre.
        </p>

        <h2 id="ley">13. Ley aplicable y reclamos</h2>
        <p>
          Estos términos se rigen por las leyes del Perú. Si tienes un reclamo o una queja, puedes registrarlo en nuestro{" "}
          <Link href="/libro-de-reclamaciones">Libro de Reclamaciones</Link>. Cualquier controversia se someterá a los
          jueces y tribunales del Perú.
        </p>

        <h2 id="cambios">14. Cambios a estos términos</h2>
        <p>
          Si cambiamos estos términos te avisaremos en la app o por correo. Si sigues usando Lumo después de la fecha de
          entrada en vigor, se entiende que aceptas la nueva versión.
        </p>
      </div>
      <ContactBlock />
    </LegalPage>
  );
}
