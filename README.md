# Mi tienda

Tienda de ejemplo del curso **Desarrollo Web Moderno con TypeScript: React, Next.js y Node.js** (Módulo 1). Muestra productos reales de la API pública [dummyjson](https://dummyjson.com/products).

Este es el estado del proyecto al terminar la **clase 4 (Next.js y arquitectura híbrida)**: la misma mi-tienda de las clases 2 y 3, pasada de Vite a Next.js y con estilos de Tailwind CSS.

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

- Next.js 16.5 con `app/` en la raíz (sin carpeta `src/`), React 19.3, Zod 4, Tailwind CSS 4 y pnpm.
- `/` inicio con el boletín (Server Action), `/productos` (Server Component con `"use cache"` y streaming),
  `/productos/[id]` (detalle con 404), `/carrito`, `GET /api/productos` y `proxy.ts` (`/catalogo` → `/productos`).
- Tema y carrito con Context (`context/`), en memoria del navegador.
