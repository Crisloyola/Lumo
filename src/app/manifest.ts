import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lumo — Control de ventas con IA",
    short_name: "Lumo",
    description: "Ventas, inventario y fiados en tu celular, con una IA que te dice cómo va tu negocio.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f4ef",
    theme_color: "#17120f",
    lang: "es-PE",
    icons: [
      { src: "/icon.png", sizes: "32x32", type: "image/png" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
