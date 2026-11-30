import type { Metadata } from "next";
import Link from "next/link";

import { ContactBlock, LegalPage, prose } from "@/components/legal/legal-page";
import { company, contact, legalUpdated } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Qué datos recoge Lumo, para qué los usa, con quién los comparte y cómo ejercer tus derechos.",
  alternates: { canonical: "/privacidad" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Política de privacidad"
      updated={legalUpdated}
      intro={
        <p>
          En Lumo tus datos son tuyos. Aquí te explicamos, en simple, qué información guardamos, para qué la usamos y
          cómo puedes pedirnos que la corrijamos o la eliminemos.
        </p>
      }
    >
      <div className={prose}>
        <h2 id="responsable">1. Quién es responsable de tus datos</h2>
        <p>
          El responsable del tratamiento es <strong>{company.legalName}</strong>
          {company.ruc && <>, con RUC {company.ruc}</>}
          {company.address && <>, con domicilio en {company.address}</>}, titular de la aplicación Lumo y de este sitio
          web. Tratamos tus datos conforme a la Ley N.° 29733, Ley de Protección de Datos Personales, y su Reglamento.
          Puedes contactarnos en <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>

        <h2 id="datos">2. Qué datos recogemos</h2>
        <h3>Datos de tu cuenta</h3>
        <ul>
          <li>Nombre, correo electrónico y, si lo das, número de celular.</li>
          <li>Nombre y tipo de tu negocio.</li>
          <li>Datos de acceso de los vendedores que invites a tu cuenta.</li>
        </ul>
        <h3>Datos de tu negocio</h3>
        <ul>
          <li>Productos, precios, costos e inventario.</li>
          <li>Ventas, cobros, cierres de caja y reportes.</li>
          <li>
            Fiados: el nombre, el celular y la deuda de los clientes que registres. Sobre estos datos tú decides qué
            anotar; nosotros los guardamos por encargo tuyo y solo para darte el servicio.
          </li>
          <li>Las preguntas que le haces a Lumo IA y sus respuestas.</li>
        </ul>
        <h3>Datos técnicos</h3>
        <ul>
          <li>Modelo del celular, versión de Android y de la app, idioma y zona horaria.</li>
          <li>Registros de errores y de uso para mejorar la app y detectar fallas.</li>
        </ul>
        <h3>Datos de pago</h3>
        <p>
          Los planes se pagan a través de Google Play. <strong>No vemos ni guardamos los datos de tu tarjeta</strong>;
          Google solo nos informa si tu suscripción está activa.
        </p>
        <h3>En este sitio web</h3>
        <p>
          Si te registras al acceso anticipado, envías una solicitud de eliminación o un reclamo, guardamos los datos que
          escribes en el formulario. Esta web no usa cookies de publicidad.
        </p>

        <h2 id="uso">3. Para qué los usamos</h2>
        <ul>
          <li>Darte el servicio: registrar ventas, calcular ganancias, controlar stock y fiados.</li>
          <li>Sincronizar tu información entre tu celular y nuestros servidores, y entre los vendedores de tu negocio.</li>
          <li>Responder tus preguntas con Lumo IA a partir de los datos de tu negocio.</li>
          <li>Enviar, cuando tú lo pidas, recordatorios de fiado por WhatsApp a tus clientes.</li>
          <li>Gestionar tu plan, tu periodo de prueba y la atención de soporte.</li>
          <li>Avisarte de cambios importantes en la app o en estas condiciones.</li>
          <li>Mantener la seguridad del servicio y cumplir obligaciones legales.</li>
        </ul>
        <p>
          La base legal es la ejecución del contrato que aceptas al usar Lumo y, para comunicaciones promocionales, tu
          consentimiento, que puedes retirar cuando quieras.{" "}
          <strong>No vendemos tus datos ni los usamos para publicidad de terceros.</strong>
        </p>

        <h2 id="offline">4. Datos en tu celular y sin conexión</h2>
        <p>
          Lumo funciona sin internet: tus ventas, productos y fiados se guardan primero en tu celular y se envían a
          nuestros servidores cuando vuelve la conexión. Mientras no se sincronicen, esa información solo existe en tu
          equipo. Te recomendamos proteger tu celular con bloqueo de pantalla. Si desinstalas la app antes de
          sincronizar, los datos pendientes se pueden perder.
        </p>

        <h2 id="ia">5. Lumo IA</h2>
        <p>
          Cuando le haces una pregunta a Lumo IA, enviamos tu pregunta y un resumen de los datos de tu negocio necesarios
          para responderla a un proveedor de inteligencia artificial que procesa la información por encargo nuestro.
          Contratamos proveedores que <strong>no usan tus datos para entrenar sus modelos</strong>. Las respuestas de la IA
          son orientativas y pueden contener errores; revísalas antes de tomar decisiones importantes.
        </p>

        <h2 id="terceros">6. Con quién compartimos datos</h2>
        <p>Solo con proveedores que necesitamos para darte el servicio, bajo contrato y con obligación de confidencialidad:</p>
        <ul>
          <li>
            <strong>Supabase</strong>: base de datos, autenticación y almacenamiento en la nube.
          </li>
          <li>
            <strong>Google</strong>: Google Play para la descarga y los pagos, e inicio de sesión con Google si lo usas.
          </li>
          <li>
            <strong>Proveedor de inteligencia artificial</strong>: para las respuestas de Lumo IA.
          </li>
          <li>
            <strong>WhatsApp</strong>: los recordatorios se abren en tu propio WhatsApp; tú decides si los envías.
          </li>
        </ul>
        <p>
          Algunos de estos proveedores guardan la información en servidores fuera del Perú. En esos casos realizamos un
          flujo transfronterizo de datos con proveedores que ofrecen niveles de protección adecuados. También podemos
          entregar datos a una autoridad cuando la ley lo exija.
        </p>

        <h2 id="seguridad">7. Cómo protegemos tus datos</h2>
        <ul>
          <li>La información viaja cifrada (HTTPS/TLS) entre la app y nuestros servidores.</li>
          <li>Cada negocio solo puede ver sus propios datos, mediante reglas de acceso en la base de datos.</li>
          <li>Los vendedores solo ven lo que el dueño de la cuenta les permite.</li>
          <li>Hacemos copias de seguridad y limitamos el acceso interno a lo estrictamente necesario.</li>
        </ul>

        <h2 id="conservacion">8. Cuánto tiempo los guardamos</h2>
        <p>
          Guardamos tus datos mientras tengas una cuenta. Si la eliminas, borramos tu cuenta y los datos de tu negocio en
          un máximo de 30 días, y las copias de seguridad se eliminan en los 30 días siguientes. Podemos conservar por
          más tiempo solo lo que la ley nos obligue a guardar, como registros de reclamos.
        </p>

        <h2 id="derechos">9. Tus derechos</h2>
        <p>
          Puedes ejercer en cualquier momento tus derechos de <strong>acceso, rectificación, cancelación y oposición</strong>{" "}
          (derechos ARCO), así como revocar tu consentimiento. Escríbenos a{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a> desde el correo de tu cuenta indicando qué necesitas. Te
          responderemos dentro de los plazos de la ley. Para borrar tu cuenta, sigue los pasos de{" "}
          <Link href="/eliminar-cuenta">Eliminar cuenta</Link>.
        </p>
        <p>
          Si consideras que no atendimos tu solicitud, puedes acudir a la Autoridad Nacional de Protección de Datos
          Personales del Ministerio de Justicia y Derechos Humanos.
        </p>

        <h2 id="menores">10. Menores de edad</h2>
        <p>
          Lumo está pensado para dueños y trabajadores de negocios mayores de 18 años. No recogemos a sabiendas datos de
          menores de edad.
        </p>

        <h2 id="cambios">11. Cambios a esta política</h2>
        <p>
          Si cambiamos esta política te avisaremos en la app o por correo antes de que el cambio entre en vigor. La fecha
          de la última actualización aparece al inicio de esta página.
        </p>
      </div>
      <ContactBlock />
    </LegalPage>
  );
}
