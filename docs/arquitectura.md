# Arquitectura de Mi tienda

Mi tienda es una tienda de ejemplo hecha con Next.js 16.5 para el curso de desarrollo web, en el estado en que queda al final de la clase 7 (pruebas, depuración, rendimiento, seguridad y despliegue). Muestra productos, busca mientras se escribe, guarda una lista de deseos, arma un carrito y suscribe al boletín.

No tiene base de datos propia: los deseos y los suscriptores viven en la memoria del servidor y se pierden al reiniciar (la base de datos llega en la clase 8). Consume dos APIs públicas:

- **dummyjson** (`https://dummyjson.com/products`): el catálogo de productos. La URL sale de la variable privada `API_PRODUCTOS_URL`.
- **open.er-api.com** (ExchangeRate-API): la tasa de cambio para mostrar los precios en pesos colombianos.

Todo el código está en español (archivos, componentes, funciones y comentarios), y los comentarios explican el porqué a los estudiantes.

## Stack y configuración

| Pieza | Para qué | Dónde |
| --- | --- | --- |
| Next.js 16.5 (App Router) | Páginas, Route Handlers, Server Actions | `app/` |
| React 19 + React Compiler | Interfaz; el compilador memoriza solo | `reactCompiler: true` en `next.config.ts` |
| TypeScript + Zod | Tipos derivados de los esquemas (`z.infer`) | `packages/utils/esquemas.ts` |
| TanStack Query | Estado del servidor en el navegador | `app/providers.tsx` |
| Zustand | Estado del cliente (carrito) | `stores/carrito.ts` |
| Tailwind CSS 4 + shadcn/ui | Estilos y componentes base | `app/globals.css`, `components/ui/` |
| Sass | Módulos de estilo y la página estática | `*.module.scss`, `estilos/promo.scss` |
| Jest + Testing Library + MSW | Pruebas unitarias y de componentes | `jest.config.mjs`, `jest.setup.ts` |
| Playwright | Pruebas de punta a punta (E2E) | `e2e/` |
| Storybook | Catálogo de componentes y revisión de accesibilidad | `.storybook/` |

Decisiones de configuración en `next.config.ts`:

- **`cacheComponents: true`**: nada se guarda en caché salvo lo que lleva `'use cache'`. La duración y la etiqueta se ponen con `cacheLife` y `cacheTag`, y se invalida con `updateTag`.
- **`images.remotePatterns`**: `<Image>` solo acepta fotos de `cdn.dummyjson.com`.
- **Alias `@/*`**: apunta a la raíz del proyecto (no hay carpeta `src/`).
- **`proxy.ts`** (antes `middleware.ts`): redirige `/catalogo/*` a `/productos`.

## Estructura de carpetas

```text
mi-tienda-final/
├── app/                  Rutas (App Router)
│   ├── page.tsx          Inicio: portada, atajos, ofertas, boletín
│   ├── layout.tsx        Marco común: encabezado, menú, pie
│   ├── providers.tsx     TanStack Query, tema y carrito (cliente)
│   ├── acciones.ts       Server Action del boletín (suscribir)
│   ├── productos/        Catálogo, detalle [id], loading, error, not-found
│   ├── buscar/           Búsqueda en vivo
│   ├── deseos/           Lista de deseos
│   ├── carrito/          Resumen del carrito
│   └── api/              Route Handlers: productos, cambio, deseos, deseos/[id]
├── components/           Componentes de la tienda (+ sus pruebas e historias)
│   └── ui/               Componentes de shadcn/ui (button, card, dialog…)
├── hooks/                useQuitarDeseo (actualización optimista)
├── lib/                  Acceso a datos: servidor y navegador
├── stores/               Store de Zustand del carrito
├── packages/utils/       Esquemas Zod y funciones puras
├── mocks/                API falsa del buscador con MSW (ver docs/api-falsa-buscador.md)
├── test/                 Ayudas de prueba y servidor falso de MSW
├── e2e/                  Pruebas de Playwright
├── estilos/ + public/    Sass de la página estática promo.html
└── proxy.ts              Redirección de /catalogo/*
```

Cada prueba (`*.test.ts(x)`) y cada historia (`*.stories.tsx`) vive junto al archivo que prueba o muestra.

## Flujo de datos en capas

El navegador nunca llama a una API de terceros: todo pasa por nuestro servidor, y cada respuesta se valida con Zod.

```mermaid
flowchart LR
  subgraph Externo
    DJ[dummyjson]
    ER[open.er-api.com]
  end
  subgraph Servidor
    LIB["lib/productos.ts<br/>lib/cambio.ts<br/>lib/deseos.ts<br/>lib/suscriptores.ts"]
    RH["app/api/**/route.ts<br/>Route Handlers"]
    SA["app/acciones.ts<br/>Server Action"]
    PAG["Páginas<br/>(Server Components)"]
  end
  subgraph Navegador
    API["lib/api.ts<br/>lib/apiDeseos.ts"]
    TQ["Client Components<br/>con TanStack Query"]
    FORM["Boletin<br/>useActionState"]
  end
  DJ --> LIB
  ER --> LIB
  LIB --> PAG
  LIB --> RH
  LIB --> SA
  RH --> API
  API --> TQ
  FORM --> SA
```

| Capa | Archivos | Qué hace |
| --- | --- | --- |
| Datos del servidor | `lib/productos.ts`, `lib/cambio.ts` | Llaman a dummyjson y a open.er-api.com con `'use cache'`. Simulan 1 s de latencia a propósito. |
| Datos en memoria | `lib/deseos.ts`, `lib/suscriptores.ts` | Guardan deseos y suscriptores sobre `globalThis`. Se pierden al reiniciar `pnpm dev`. |
| Route Handlers | `app/api/productos`, `app/api/cambio`, `app/api/deseos`, `app/api/deseos/[id]` | Envuelven las funciones de `lib/` para que el navegador las use. Validan la entrada y responden 400, 404 o 502 cuando corresponde. |
| Funciones del navegador | `lib/api.ts`, `lib/apiDeseos.ts` | Llaman solo a nuestros Route Handlers y validan la respuesta con Zod. |
| Server Action | `app/acciones.ts` | `suscribir` valida el correo, lo guarda e invalida el contador con `updateTag('suscriptores')`. |
| Páginas | `app/**/page.tsx` | Server Components que leen de `lib/` directamente, con `<Suspense>` y esqueletos mientras llegan los datos. |

## Estado

El estado se divide según de dónde viene el dato.

| Tipo | Herramienta | Qué guarda | Detalle |
| --- | --- | --- | --- |
| Estado del servidor | TanStack Query | Productos, tasa de cambio, deseos | Query keys compartidas: `['deseos']`, `['cambio', 'COP']`. Todas las tarjetas comparten una sola petición. |
| Estado del cliente | Zustand + `persist` | Carrito (`lineas`, `agregar`, `restar`, `quitar`, `vaciar`) | Se guarda en `localStorage` con la clave `mi-tienda-carrito`. `agregar` no pasa del `stock` del producto. Al rehidratar, `merge` valida lo guardado con `lineasValidas` (Zod): descarta las líneas inválidas y aplica el tope de stock. Los cálculos (`totalDe`, `unidadesDe`, `cantidadDe`) son funciones puras de `packages/utils/carrito.ts`. |

Dos detalles importantes:

- **Accesibilidad del carrito**: el total de `/carrito` está en una zona `role="status"` que siempre existe (también con el carrito vacío), así el lector anuncia cada cambio. Al quitar una línea, el foco pasa a la lista; si el carrito queda vacío, pasa al mensaje. Los botones «+» y «Agregar» usan `aria-disabled` al llegar al stock, para no perder el foco.
- **Hidratación del carrito**: el store usa `skipHydration: true`. El servidor no tiene `localStorage`, así que `app/providers.tsx` llama a `useCarrito.persist.rehydrate()` en un `useEffect`, ya en el navegador. Así el servidor y el navegador pintan lo mismo y React no marca error de hidratación.
- **Actualización optimista**: `hooks/useQuitarDeseo.ts` quita el deseo de la caché al instante (`onMutate`), lo devuelve si el servidor falla (`onError`) y al final vuelve a pedir la lista real (`onSettled`).

`app/providers.tsx` (Client Component) monta `QueryClientProvider`, el `ThemeProvider` de next-themes y las devtools; `app/layout.tsx` (Server Component) lo envuelve todo. Redux Toolkit está instalado, pero la app usa Zustand: Redux solo aparece en comentarios comparativos.

## Estilos e interfaz

- **Tailwind CSS 4** vía PostCSS (`postcss.config.mjs`, que leen Next.js y Storybook). El tema y los tokens están en `app/globals.css`: `@theme` define `--color-marca` (que crea `bg-marca`, `text-marca`…) y las fuentes de títulos y texto. El modo oscuro usa la variante `dark` por clase, que pone next-themes en `<html>`.
- **shadcn/ui** (estilo `radix-nova`): los componentes base están en `components/ui/` y `cn` en `lib/utils.ts`.
- **Sass**: módulos `*.module.scss` junto al componente (por ejemplo, `EtiquetaOferta`), y `estilos/promo.scss` para la página estática `public/promo.html`, que no pasa por Next.js (`pnpm css`).
- **Fuentes**: Geist (con `next/font`) para la interfaz; Poppins para los títulos y Roboto para los párrafos, definidas en `@theme`.
- **Accesibilidad**: enlace «Saltar al contenido», textos `sr-only` para el lector de pantalla, `aria-current="page"` en el menú, y `aria-invalid`, `aria-describedby` y `role="status"` en los formularios.
- **Storybook** (`@storybook/nextjs-vite`, CSF Factories): carga solo `components/**/*.stories.tsx`. `.storybook/preview.tsx` usa `a11y: { test: 'error' }`, así que una historia con problemas de axe queda en rojo.

## Pruebas y calidad

| Nivel | Herramienta | Comando | Qué cubre |
| --- | --- | --- | --- |
| Unitarias y de componentes | Jest + Testing Library | `pnpm test:run` (`pnpm test` en modo watch) | Funciones puras, esquemas, `lib/`, Route Handlers, Server Action, store del carrito y componentes |
| Cobertura | Jest | `pnpm test:cobertura` | Qué líneas corrieron las pruebas (carpeta `coverage/`) |
| Punta a punta | Playwright | `pnpm test:e2e` | Flujos reales en Chromium: agregar al carrito, del detalle al carrito, cambiar cantidades y recargar |
| Accesibilidad | Storybook + axe | `pnpm storybook` | Cada historia de componente |
| Estilo de código | ESLint | `pnpm lint` | Reglas de Next.js core-web-vitals, TypeScript y Storybook |

- **Configuración de Jest**: `jest.config.mjs` usa `next/jest`, que compila con el compilador de Next.js y simula los estilos. También deja compilar los paquetes de MSW, que solo vienen como ESM (`transformIgnorePatterns`).
- **Entorno**: el entorno por defecto es `test/entorno-jsdom.mjs`, un jsdom con `fetch`, `Response` y `setImmediate` de Node que conserva el `FormData` de jsdom (lo usa React al enviar formularios). Las pruebas de servidor lo cambian con `/** @jest-environment node */` al inicio del archivo.
- **`jest` global**: las pruebas importan `describe`, `test` y `expect` de `@jest/globals`, pero usan el `jest` global (declarado en `test/jest-global.d.ts`). El compilador de Next.js solo sube los `jest.mock(...)` arriba de los import cuando `jest` es el global.
- **API falsa con MSW**: `jest.setup.ts` enciende `test/servidor.ts` con `onUnhandledFrame: 'error'`. Una petición sin manejador hace fallar la prueba, así que ninguna prueba sale a internet.
- **Ayudas comunes**: `test/ayudas.tsx` trae `crearProducto`, `respuestaJson` y `renderConQuery` (un `QueryClient` nuevo por prueba).
- **Componentes `async`**: Jest no pinta Server Components `async`; esas páginas se prueban con Playwright.
- **CI**: `.github/workflows/ci.yml` corre en cada pull request y push a `main`: instalación con `--frozen-lockfile`, lint, pruebas unitarias y pruebas E2E (que compilan con `pnpm build`).

## Seguridad y errores

- **Cabeceras de seguridad** (`next.config.ts`, en todas las rutas):
    - `Content-Security-Policy` sin nonce: scripts y estilos solo del propio dominio, imágenes por `/_next/image`, `frame-ancestors 'none'`. `'unsafe-eval'` solo en desarrollo.
    - `X-Content-Type-Options: nosniff`.
    - `Referrer-Policy: strict-origin-when-cross-origin`.
- **Variables de entorno**: `API_PRODUCTOS_URL` es privada (sin `NEXT_PUBLIC_`), así que solo existe en el servidor. `.env.example` la documenta; `.env.local` no se sube a git.
- **Validación**: toda respuesta de API, externa o propia, y toda entrada de los Route Handlers pasa por Zod.
- **Errores**: error boundaries en capas (props `error: unknown` y `retry`): `app/global-error.tsx` para el layout raíz, `app/error.tsx` para cualquier página, `app/productos/error.tsx` para el catálogo y `components/LimiteError.tsx` (`catchError` de `next/error`) para una parte de la página. Todos muestran `components/MensajeError.tsx`. `app/not-found.tsx` es la 404 de la tienda y `app/productos/[id]/not-found.tsx` la de un producto. Detalle en `docs/manejo-de-errores.md`.
- **XSS**: React escapa el texto; `TarjetaProducto.xss.test.tsx` comprueba que un título con HTML se muestra como texto.
- **Rendimiento**: `components/WebVitals.tsx` registra LCP, INP y CLS en la consola. Las fotos de las tarjetas que se ven sin hacer scroll se cargan con `loading="eager"` y prioridad alta.
- **Dependencias** (`pnpm audit`, 23 de diciembre de 2026): había 5 vulnerabilidades (1 alta, 4 moderadas) en `glob`, `minimatch` y `parse5`, que traen por dentro Jest y jsdom; ninguna llegaba al código publicado. Jest ya estaba en su última versión, así que se corrigieron con `overrides` en `pnpm-workspace.yaml`, solo para los rangos vulnerables. `parse5` 8 es solo módulo ES y jsdom lo carga con `require()`: necesita Node 22.12 o más nuevo (el CI usa Node 24). Cuando Jest actualice esas dependencias, los `overrides` se pueden quitar.

## Rendimiento

- **Memorización**: la hace el React Compiler (`reactCompiler: true`); el proyecto no usa `React.memo`, `useMemo` ni `useCallback`.
- **Code splitting**: Next.js separa el código por ruta. Dentro de una ruta, lo que casi nadie usa se carga con `import()` / `next/dynamic`: el diálogo de «Vaciar carrito» (`components/DialogoVaciar.tsx`, cargado por `VaciarCarrito.tsx` al pasar el mouse o enfocar el botón) y MSW (`components/ApiFalsa.tsx`).
- **Medir**: `pnpm next analyze`. Resultados, mediciones y pendientes en `docs/rendimiento.md`.
