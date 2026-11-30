// Contenido de la landing. Los productos y montos son de ejemplo.

export const categories = ["Todos", "Bebidas", "Abarrotes", "Limpieza"] as const;
export type Category = (typeof categories)[number];

export const products: {
  name: string;
  category: Exclude<Category, "Todos">;
  sold: number;
  price: string;
  profit: string;
  stock: number;
}[] = [
  { name: "Gaseosa 500 ml", category: "Bebidas", sold: 42, price: "S/ 2.50", profit: "S/ 21.00", stock: 48 },
  { name: "Arroz 1 kg", category: "Abarrotes", sold: 18, price: "S/ 4.20", profit: "S/ 10.80", stock: 4 },
  { name: "Agua 625 ml", category: "Bebidas", sold: 35, price: "S/ 1.50", profit: "S/ 17.50", stock: 60 },
  { name: "Aceite 1 L", category: "Abarrotes", sold: 9, price: "S/ 9.90", profit: "S/ 12.60", stock: 0 },
  { name: "Detergente 500 g", category: "Limpieza", sold: 6, price: "S/ 5.50", profit: "S/ 7.20", stock: 15 },
  { name: "Lejía 1 L", category: "Limpieza", sold: 4, price: "S/ 3.20", profit: "S/ 3.20", stock: 7 },
];

export const reasons = [
  { n: "01", title: "Registro en segundos", text: "Toca los productos y cobra. Sin formularios largos." },
  { n: "02", title: "Stock que se cuida solo", text: "Cada venta descuenta inventario y te avisa antes de agotarse." },
  { n: "03", title: "Fiados sin olvidos", text: "Quién debe y cuánto, con recordatorios amables por WhatsApp." },
  { n: "04", title: "IA que entiende tus números", text: "Pregunta qué reponer o qué se vende más, y recibe una respuesta clara." },
];

export const useCases = [
  { title: "Bodega", rows: [["Registra", "Ventas rápidas"], ["Controla", "Stock y fiados"], ["La IA sugiere", "Qué reponer"]] },
  { title: "Restaurante", rows: [["Registra", "Pedidos y mesas"], ["Controla", "Insumos del día"], ["La IA sugiere", "Platos estrella"]] },
  { title: "Tienda de ropa", rows: [["Registra", "Tallas y colores"], ["Controla", "Stock por talla"], ["La IA sugiere", "Qué liquidar"]] },
];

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
