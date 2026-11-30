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
- `src/components/landing/` — cada sección (header, hero, app, tabla, calculadora, precios, FAQ, CTA, footer)
- `src/components/ui/` — componentes de shadcn/ui (button, badge, card, tabs, table, slider, accordion, input, label, separator)
- `src/components/logo.tsx` — logo de Lumo (L de esquinas rectas)
- `src/lib/data.ts` — textos, productos de ejemplo, planes y preguntas frecuentes
- `src/app/globals.css` — tema de shadcn con los colores de Lumo (`--brand` es el naranja #DD5313)

## Agregar más componentes de shadcn
El proyecto ya tiene `components.json`, así que puedes usar:
```bash
npx shadcn@latest add dialog
```

## Pendiente de completar
Busca `[PRECIO]`, `[NÚMERO]` y los textos entre corchetes en `src/lib/data.ts` y `src/components/landing/app-preview.tsx`.

## Fuentes
Inter (con tamaños ópticos), JetBrains Mono y Manrope se cargan con Fontsource (alojadas en el proyecto, sin depender de Google Fonts).
# Lumo
