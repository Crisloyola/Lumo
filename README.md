# Lumo — Landing (Next.js + shadcn/ui)

Landing de Lumo, control de ventas con IA. Basada en la Opción 3 del diseño.

## Requisitos
- Node.js 20 o superior

## Cómo correrlo
```bash
npm install
npm run dev
```
Abre http://localhost:3000

Para producción:
```bash
npm run build
npm start
```

## Estructura
- `src/app/page.tsx` — arma la página con todas las secciones
- `src/components/landing/` — cada sección (header, hero, funciones, Lumo IA, pasos, precios, FAQ, CTA, footer)
- `src/components/ui/accordion.tsx` — acordeón de shadcn/ui (FAQ)
- `src/lib/site.ts` — datos de la empresa, contacto y enlace de Google Play
- `src/lib/data.ts` — planes y preguntas frecuentes
- `src/app/actions.ts` + `src/lib/supabase.ts` — formularios (acceso anticipado, eliminar cuenta, libro de reclamaciones)
- `supabase/web.sql` — tablas de esos formularios; ejecútalo una vez en Supabase > SQL Editor
- `src/app/globals.css` — tema con los colores de Lumo (`--brand` es el naranja #DD5313)

## Variables de entorno
Copia `.env.example` como `.env.local` (y en tu hosting) y completa los valores.

## Fuentes
Inter (con tamaños ópticos), JetBrains Mono y Manrope se cargan con Fontsource (alojadas en el proyecto, sin depender de Google Fonts).
