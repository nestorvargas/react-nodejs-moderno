# Mi tienda

Tienda de ejemplo del curso **Desarrollo Web Moderno con TypeScript: React, Next.js y Node.js** (Módulo 1). Muestra productos reales de la API pública [dummyjson](https://dummyjson.com/products).

Este es el estado del proyecto al terminar la **clase 6 (Estilos, interfaz y accesibilidad)**: Next.js con Tailwind CSS (ahora por PostCSS), Sass, shadcn/ui, tema oscuro con next-themes, Storybook y una revisión de accesibilidad.

## Cómo ejecutarlo

```bash
pnpm install
pnpm dev          # abre http://localhost:3000
```

| Comando | Qué hace |
|---|---|
| `pnpm build` | Revisa los tipos y compila (muestra la leyenda de rutas) |
| `pnpm start` | Sirve la versión compilada |
| `pnpm lint` | Revisa el código con ESLint (reglas de Next.js) |
| `pnpm test` | Pruebas con Vitest y Testing Library (se repiten al guardar) |
| `pnpm test:run` | Las pruebas una sola vez (187 pruebas en 28 archivos) |
| `pnpm css` | Compila `estilos/promo.scss` → `public/promo.css` minificado (CLI de Sass) |
| `pnpm css:watch` | Lo mismo, cada vez que cambias el `.scss` |
| `pnpm storybook` | Abre Storybook en http://localhost:6006 |
| `pnpm build-storybook` | Genera `storybook-static/` |

## Qué hay

- Next.js 16.5 con `app/` en la raíz (sin `src/`), React 19.3, Zod 4, Tailwind CSS 4 (PostCSS), Sass 2, shadcn/ui (Radix, estilo Nova), next-themes, TanStack Query 5, Zustand 5, Storybook 11 y pnpm.
- Rutas: `/`, `/productos`, `/productos/[id]`, `/buscar`, `/deseos` y `/carrito`; `/catalogo` redirige. Página estática `/promo.html`.
- Componentes de shadcn/ui en `components/ui/`; historias en `components/*.stories.tsx`.
