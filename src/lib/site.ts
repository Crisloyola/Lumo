// Datos de la empresa, contacto y lanzamiento. Edita aquí y se actualiza toda la web.

/** Dominio público de la web. Configúralo con NEXT_PUBLIC_SITE_URL al desplegar. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lumo.nexusdv.pe").replace(/\/$/, "");

export const company = {
  brand: "Lumo",
  /** Razón social tal como figura en SUNAT. */
  legalName: "nexusdv",
  /** RUC de 11 dígitos. Obligatorio en el Libro de Reclamaciones. */
  ruc: "",
  /** Domicilio fiscal. */
  address: "",
};

export const contact = {
  email: "contacto@nexusdv.pe",
  // El número no se muestra en la web; solo se usa para abrir el chat.
  whatsappUrl: "https://wa.me/51941163771?text=" + encodeURIComponent("Hola, tengo una consulta sobre Lumo."),
};

/** Fecha de la última actualización de los documentos legales. */
export const legalUpdated = "30 de noviembre de 2026";

export const android = {
  /** applicationId de la app Flutter (android/app/build.gradle). */
  packageName: process.env.ANDROID_PACKAGE_NAME ?? "pe.nexusdv.lumo",
};

/**
 * Enlace a la ficha de Google Play. Mientras sea null, la web muestra
 * "Muy pronto" y los botones llevan al registro de acceso anticipado.
 */
export const playStoreUrl: string | null = null;
export const launched = playStoreUrl !== null;
export const downloadHref = playStoreUrl ?? "/#acceso-anticipado";
