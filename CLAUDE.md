# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Contexto

Tienda de ejemplo de un curso (estado al final de la clase 6: estilos, interfaz y accesibilidad). Consume la API pública de dummyjson. Todo está en español: nombres de archivos, componentes, funciones, variables y comentarios. Los comentarios son didácticos (explican el porqué a estudiantes); al editar, mantener ese estilo y ese idioma.

Next.js 16.5 con APIs que pueden no coincidir con lo que conoces (ver AGENTS.md): por ejemplo `proxy.ts` en lugar de `middleware.ts`, `'use cache'` + `cacheLife`/`cacheTag`/`updateTag`, `LayoutProps<'/'>` global. Consultar `node_modules/next/dist/docs/` antes de usar una API.

## Comandos

Gestor de paquetes: **pnpm**.

- `pnpm dev` — servidor de desarrollo (http://localhost:3000)
- `pnpm build` — revisa tipos y compila (no hay un `tsc` aparte)
- `pnpm lint` — ESLint (reglas de Next.js core-web-vitals + TypeScript + Storybook)
- `pnpm storybook` — Storybook en http://localhost:6006; `pnpm build-storybook` genera `storybook-static/`
- `pnpm css` / `pnpm css:watch` — compila `estilos/promo.scss` → `public/promo.css` con el CLI de Sass (solo para la página estática `public/promo.html`, que no pasa por Next.js)
- `pnpm dlx tsx normalizar.ts` — ejemplo suelto de normalización; no forma parte de la app

Pruebas: `pnpm test` (Vitest + Testing Library, en modo watch) y `pnpm test:run` (una vez). Cada archivo `*.test.ts(x)` vive junto a lo que prueba; las ayudas comunes están en `test/ayudas.tsx`. La revisión de accesibilidad se hace en Storybook: `.storybook/preview.tsx` usa `a11y: { test: 'error' }`, así que una historia con problemas de axe queda en rojo.

## Arquitectura

**Configuración** (`next.config.ts`): `cacheComponents: true` (nada se guarda en caché salvo con `'use cache'`), `reactCompiler: true`, `<Image>` permitido para `cdn.dummyjson.com`. Alias `@/*` → raíz del proyecto (no hay `src/`).

**Tipos y validación**: `packages/utils/esquemas.ts` define los esquemas Zod (`ProductoSchema`, etc.) y de ahí se derivan los tipos con `z.infer`; `types.tsx` solo reexporta `Producto`. `packages/utils/index.ts` tiene funciones puras (`filtrarProductos`, `categoriasDe`, `TODAS`). Toda respuesta de API externa o propia se valida con Zod.

**Flujo de datos en capas**:
- `lib/productos.ts`, `lib/cambio.ts`, `lib/suscriptores.ts`, `lib/deseos.ts` — código de servidor. Llaman a dummyjson / open.er-api.com con `'use cache'`, o guardan datos **en memoria** sobre `globalThis` (deseos y suscriptores se pierden al reiniciar `pnpm dev`; la base de datos llega en la clase 8). Simulan latencia de 1 s a propósito.
- `app/api/**/route.ts` — Route Handlers (`/api/productos`, `/api/cambio`, `/api/deseos`, `/api/deseos/[id]`) que envuelven esas funciones.
- `lib/api.ts`, `lib/apiDeseos.ts` — funciones de navegador que llaman **solo** a nuestros Route Handlers (nunca a APIs de terceros) y validan con Zod; las consumen los Client Components con TanStack Query.
- `app/acciones.ts` — Server Action del boletín (`suscribir`), usada con `useActionState`; invalida con `updateTag('suscriptores')`.
- Las páginas son Server Components que leen de `lib/` directamente y usan `<Suspense>` con esqueletos.

**Estado**:
- Estado del servidor (productos, tasa de cambio, deseos): TanStack Query. Query key compartida `['deseos']`; `hooks/useQuitarDeseo.ts` hace actualización optimista (onMutate/onError/onSettled).
- Estado del cliente (carrito): Zustand en `stores/carrito.ts` con `persist` y `skipHydration: true`; `app/providers.tsx` llama a `useCarrito.persist.rehydrate()` en un `useEffect` para evitar errores de hidratación.
- `app/providers.tsx` (Client Component) monta `QueryClientProvider`, `ThemeProvider` de next-themes (`attribute="class"`) y las devtools; `app/layout.tsx` (Server Component) lo envuelve todo.
- Redux Toolkit está instalado pero la app usa Zustand; las referencias a Redux son solo comparativas en los comentarios.

**Estilos**:
- Tailwind CSS 4 vía PostCSS (`postcss.config.mjs`, lo leen Next.js y Storybook). Tema y tokens en `app/globals.css` (`@theme`, p. ej. `--color-marca` → `bg-marca`; variante `dark` por clase).
- shadcn/ui (estilo `radix-nova`, ver `components.json`): componentes en `components/ui/`; `cn` en `lib/utils.ts`.
- Sass: módulos `*.module.scss` junto al componente (p. ej. `EtiquetaOferta`), y `estilos/promo.scss` para la página estática.
- Accesibilidad es parte del objetivo de la clase: enlace «Saltar al contenido», `sr-only` para textos de lector de pantalla, `aria-invalid`/`aria-describedby`/`role="status"` en formularios.

**Storybook** (`@storybook/nextjs-vite`, CSF Factories): solo carga `components/**/*.stories.tsx` y las historias usan `preview.meta(...)` / `meta.story(...)`. La carpeta `stories/` es el ejemplo generado por Storybook y no se carga.

`proxy.ts` redirige `/catalogo/*` a `/productos`.
