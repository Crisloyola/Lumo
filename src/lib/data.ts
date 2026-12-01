// Contenido de la landing: planes y preguntas frecuentes.

export type Plan = {
  name: string;
  desc: string;
  /** Monthly price in soles. */
  monthly: number;
  /** Price for a full year paid at once, in soles. */
  yearly: number;
  features: string[];
  cta: string;
  featured: boolean;
  note?: string;
};

// Precios en soles (S/). Pro y Negocio: el pago anual equivale a 2 meses gratis.
export const plans: Plan[] = [
  {
    name: "Gratis",
    desc: "Para empezar a ordenar tu caja.",
    monthly: 0,
    yearly: 0,
    features: ["Hasta 300 ventas al mes", "Inventario y fiados", "1 vendedor", "Lumo IA: 10 preguntas al mes"],
    cta: "Empezar gratis",
    featured: false,
    note: "Gratis para siempre",
  },
  {
    name: "Pro",
    desc: "Para negocios que venden todos los días.",
    monthly: 29.9,
    yearly: 299,
    features: [
      "Ventas ilimitadas",
      "Lumo IA ilimitado",
      "Reportes y exportación",
      "Recordatorios de fiados por WhatsApp",
      "Hasta 2 vendedores",
    ],
    cta: "Probar 7 días gratis",
    featured: true,
    note: "7 días gratis, luego S/ 29.90 al mes",
  },
  {
    name: "Negocio",
    desc: "Para varios locales y vendedores.",
    monthly: 59.9,
    yearly: 599,
    features: ["Todo lo de Pro", "Hasta 3 locales", "Hasta 5 vendedores", "Soporte prioritario por WhatsApp"],
    cta: "Empezar con Negocio",
    featured: false,
  },
];

export const faqs = [
  { q: "¿Necesito saber de contabilidad?", a: "No. Registras tus ventas y Lumo hace las cuentas por ti." },
  {
    q: "¿Qué es Lumo IA?",
    a: "Es el asistente que viene dentro de la app. Lee tus ventas, stock y fiados, y te responde en español simple: cómo te fue, qué reponer o quién te debe.",
  },
  {
    q: "¿Funciona sin internet?",
    a: "Sí. Puedes vender, cobrar y anotar fiados sin conexión. Todo se guarda en tu celular y se sincroniza solo cuando vuelve el internet. Lumo IA sí necesita conexión para responder.",
  },
  {
    q: "¿Pueden usarla varios vendedores?",
    a: "Sí. El plan Pro incluye hasta 2 vendedores y el plan Negocio hasta 5, cada uno con su propio acceso.",
  },
  {
    q: "¿Mis datos están seguros?",
    a: "Sí. Tus datos viajan cifrados y se guardan en servidores protegidos. Solo tú y los vendedores que autorices pueden verlos, no los vendemos a nadie y puedes eliminar tu cuenta cuando quieras. Lo detallamos en nuestra política de privacidad.",
  },
  {
    q: "¿Cómo cancelo mi plan?",
    a: "Desde Google Play > Pagos y suscripciones. Sigues usando tu plan hasta el final del periodo pagado y luego pasas al plan Gratis sin perder tus datos.",
  },
];
