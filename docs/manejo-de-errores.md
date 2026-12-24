# Manejo de errores

Cómo responde Mi tienda cuando algo falla. Se implementó con las convenciones de Next.js 16.5; la guía instalada está en `node_modules/next/dist/docs/app/getting-started/error-handling.md`.

## Dos tipos de error

| Tipo | Ejemplo | Cómo se maneja |
| --- | --- | --- |
| **Esperado** | Una URL que no existe, un correo inválido en el boletín, una API que responde 500 a una petición del navegador | Se devuelve y se muestra como dato: `notFound()` + `not-found.tsx`, el estado de `useActionState` en el boletín, `isError` de TanStack Query en el buscador y en los deseos |
| **Inesperado** | Un fallo al pintar una página: la API de productos no responde en el servidor, un dato con una forma que nadie previó | Se lanza (`throw`) y lo atrapa el **error boundary** más cercano |

## Los error boundaries de la tienda

Un error boundary atrapa los errores que ocurren **al pintar** lo que envuelve y muestra otra cosa en su lugar, en vez de dejar la pantalla en blanco. El error "sube" hasta el boundary más cercano.

```
app/global-error.tsx        ← falla app/layout.tsx (encabezado, menú, proveedores)
└── app/layout.tsx
    ├── app/error.tsx       ← falla cualquier página sin uno propio
    ├── app/productos/error.tsx   ← falla /productos o /productos/[id]
    └── <LimiteError>       ← falla una parte de /buscar, /carrito o /deseos
```

| Archivo | Atrapa | Qué muestra |
| --- | --- | --- |
| `app/global-error.tsx` | Errores del layout raíz | «La tienda no pudo cargar». Reemplaza todo el documento: trae su propio `<html>` y `<body>`, sin encabezado ni tema oscuro |
| `app/error.tsx` | Cualquier página que no tenga su propio `error.tsx` (`/`, `/buscar`, `/carrito`, `/deseos`) | «Algo salió mal». El encabezado, el menú y el pie siguen en pie |
| `app/productos/error.tsx` | `/productos` y `/productos/[id]` | «No pudimos cargar los productos» |
| `components/LimiteError.tsx` | Solo lo que envuelve (`ResumenCarrito`, `BuscadorEnVivo`, `ListaDeseos`) | «No pudimos mostrar el buscador» (o lo que corresponda). El título de la página sigue |

Todos usan `components/MensajeError.tsx`: `role="alert"` (el lector lo anuncia), botón «Reintentar», enlace «Volver al inicio» cuando ocupa la página entera, y `console.error` del error (ahí se conectaría un servicio como Sentry).

### Props en Next.js 16.5

Los `error.tsx` reciben `error: unknown` y `retry: () => void` (antes eran `error: Error` y `reset`):

- `error` es `unknown` porque en JavaScript se puede lanzar cualquier cosa (`throw 'texto'`). Hay que comprobar `error instanceof Error` antes de leer `error.message`.
- `retry()` vuelve a pedir los datos al servidor y a pintar el segmento. Es lo que hace «Reintentar».

### `catchError`: un límite para una parte de la página

`error.tsx` reemplaza la página entera. Para proteger solo una parte, Next.js 16.5 trae `catchError` (de `next/error`), que convierte un componente de "plan B" en un error boundary:

```tsx
<LimiteError seccion="el buscador">
  <BuscadorEnVivo />
</LimiteError>
```

### Lo que en producción no se muestra

En `pnpm dev`, `MensajeError` muestra el mensaje real del error, para depurar. En producción, Next.js **no** manda al navegador el mensaje de un error del servidor (podría tener datos privados): manda uno genérico y un `digest`, un código que también aparece en los registros del servidor. La tienda muestra ese código como «Código del error: 3669222975» para poder buscarlo.

### Lo que un error boundary no atrapa

Solo atrapa errores **al pintar**. No atrapa los de un `onClick`, un `setTimeout` o un `fetch` dentro de un efecto: esos se manejan en su lugar (try/catch con estado, o `isError` de TanStack Query). Tampoco atrapa los del layout de su misma carpeta: para `app/layout.tsx` está `global-error.tsx`.

## 404: `not-found.tsx`

Una URL que no existe no es un fallo del código: es un error esperado. Lo maneja `app/not-found.tsx` (Server Component, responde con código 404). Antes de este cambio, Next.js mostraba su página 404 en inglés. `/productos/[id]` tiene su propio `not-found.tsx` («Ese producto no existe»), que se muestra cuando la página llama a `notFound()`.

## Cómo probarlo

**Pruebas automáticas**:

```bash
pnpm test:run components/MensajeError components/LimiteError app/error app/global-error app/not-found app/productos/error
pnpm test:e2e   # incluye «una dirección que no existe muestra la 404 en español»
```

`components/LimiteError.test.tsx` usa un componente que lanza un error a propósito (`Roto`) y comprueba que el aviso aparece y que lo que está fuera del límite sigue visible.

**A mano, con un error real**: arranca el build con una API de productos que no responde y abre un producto que no se precompiló (los 12 primeros sí):

```bash
pnpm build
API_PRODUCTOS_URL=http://127.0.0.1:9/no-responde pnpm start -p 3100
# abre http://localhost:3100/productos/50
```

Se ve «No pudimos cargar los productos» con el código del error, y el encabezado y el menú siguen funcionando. Para la 404, abre cualquier dirección inventada, por ejemplo http://localhost:3100/hola.
