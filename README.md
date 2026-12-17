# Mi tienda

Tienda de ejemplo del curso **Desarrollo Web Moderno con TypeScript: React, Next.js y Node.js** (Módulo 1). Muestra productos reales de la API pública [dummyjson](https://dummyjson.com/products).

Este es el estado del proyecto al terminar la **clase 5 (Estado y consumo de datos)**: Next.js con Tailwind CSS (clase 4), más TanStack Query, Zustand y una lista de deseos en el servidor.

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

## Qué hay

- Next.js 16.5 con `app/` en la raíz (sin carpeta `src/`), React 19.3, Zod 4, Tailwind CSS 4, TanStack Query 5, Zustand 5 y pnpm.
- Rutas: `/`, `/productos`, `/productos/[id]`, `/buscar`, `/deseos` y `/carrito`; `/catalogo` redirige.
- APIs propias: `GET /api/productos`, `GET /api/cambio`, `GET` y `POST /api/deseos`, `DELETE /api/deseos/[id]`.
- Carrito en Zustand con `persist` (`stores/carrito.ts`); tema con Context (`context/`).
