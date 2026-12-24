# Mi tienda

Tienda de ejemplo del curso **Desarrollo Web Moderno con TypeScript: React, Next.js y Node.js** (Módulo 1). Muestra productos reales de la API pública [dummyjson](https://dummyjson.com/products).

Este es el estado del proyecto al terminar la **clase 7 (Calidad, rendimiento, seguridad y despliegue)**: pruebas unitarias y de componentes con Jest, Testing Library y MSW; pruebas de punta a punta con Playwright; Web Vitals; encabezados de seguridad (CSP); `error.tsx`; variables de entorno; CI con GitHub Actions y despliegue en Vercel.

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
| `pnpm test` | Pruebas con Jest y Testing Library (se repiten al guardar) |
| `pnpm test:run` | Las pruebas una sola vez (200 pruebas en 32 archivos) |
| `pnpm test:cobertura` | Las pruebas con el reporte de cobertura (carpeta `coverage/`) |
| `pnpm test:e2e` | Pruebas de punta a punta con Playwright (compila y enciende la tienda en el puerto 3000) |
| `pnpm test:e2e:ui` | Lo mismo, en el modo visual de Playwright |
| `pnpm css` | Compila `estilos/promo.scss` → `public/promo.css` minificado (CLI de Sass) |
| `pnpm css:watch` | Lo mismo, cada vez que cambias el `.scss` |
| `pnpm storybook` | Abre Storybook en http://localhost:6006 |
| `pnpm build-storybook` | Genera `storybook-static/` |

## Qué hay

- Next.js 16.5 con `app/` en la raíz (sin `src/`), React 19.3, Zod 4, Tailwind CSS 4 (PostCSS), Sass 2, shadcn/ui (Radix, estilo Nova), next-themes, TanStack Query 5, Zustand 5, Storybook 11 y pnpm.
- Rutas: `/`, `/productos`, `/productos/[id]`, `/buscar`, `/deseos` y `/carrito`; `/catalogo` redirige. Página estática `/promo.html`.
- Componentes de shadcn/ui en `components/ui/`; historias en `components/*.stories.tsx`.
- Pruebas: cada `*.test.ts(x)` vive junto a lo que prueba; las ayudas están en `test/` (`ayudas.tsx` y la API falsa de MSW en `servidor.ts`). Las pruebas E2E están en `e2e/`. La primera vez: `pnpm exec playwright install chromium`.
- Variables de entorno: copia `.env.example` como `.env.local` (no se sube a git).
- CI: `.github/workflows/ci.yml` corre lint, Jest y Playwright en cada pull request.

## Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. En vercel.com: **New Project** → elige el repositorio → Vercel detecta Next.js y pnpm → **Deploy**.
3. Variables (opcional): **Settings → Environment Variables** (por ejemplo `API_PRODUCTOS_URL`); al cambiarlas, vuelve a desplegar.
4. Cada pull request recibe una URL de vista previa (Preview); al fusionar en `main` sale a producción.
