import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource-variable/inter/opsz.css";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/manrope";
import "./globals.css";

import { siteUrl } from "@/lib/site";

const description = "Ventas, inventario y fiados en tu celular, con una IA que te dice cómo va tu negocio.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Lumo — Control de ventas con IA", template: "%s · Lumo" },
  description,
  applicationName: "Lumo",
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48" },
    ],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "Lumo",
    title: "Lumo — Control de ventas con IA",
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: "Lumo — Control de ventas con IA", description },
};

export const viewport: Viewport = {
  themeColor: "#f8f4ef",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <noscript>
          <style>{`.reveal,.reveal-words .word,.reveal .rise-child{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
