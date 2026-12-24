# API falsa del buscador

El buscador de `/buscar` (`components/BuscadorEnVivo.tsx`) pide `GET /api/productos?q=…` cada vez que escribes. La API falsa responde esa petición **sin el servidor de Next.js y sin internet**, y se comporta como la de verdad: filtra el mismo catálogo con la misma función (`filtrarProductos`).

Está hecha con [MSW](https://mswjs.io) (Mock Service Worker), que ya estaba instalado para las pruebas. El código de la tienda no cambia: hace su `fetch` de siempre y MSW contesta en lugar del servidor.

## Para qué sirve

- **Probar el buscador completo** en Jest (componente, `pedirProductos`, validación con Zod y tarjetas) sin simular módulos con `jest.mock`.
- **Ver y usar el buscador en Storybook**, escribiendo de verdad, con estados que son difíciles de provocar a mano: lento, con error o sin resultados.
- **Trabajar en `/buscar` sin depender de dummyjson** (sin conexión, o si la API cambió o se cayó).

## Archivos

| Archivo | Qué tiene |
| --- | --- |
| `mocks/catalogo.ts` | `catalogoFalso`: los 12 productos que da dummyjson con `limit=12`, copiados como datos fijos |
| `mocks/manejadores.ts` | Los manejadores de MSW: `crearBuscadorFalso`, `cambioFalso`, `crearDeseosFalsos` y `crearApiFalsaCompleta` |
| `mocks/navegador.ts` | MSW en el navegador: `trabajador` (el Service Worker) y `encenderApiFalsa()` |
| `public/mockServiceWorker.js` | El script del Service Worker. Lo genera MSW: **no se edita a mano** |
| `components/ApiFalsa.tsx` | Enciende la API falsa en `pnpm dev` cuando `NEXT_PUBLIC_API_FALSA=1` |
| `test/servidor.ts` | El servidor de MSW de Jest; ya incluye el buscador falso |
| `mocks/manejadores.test.ts` | Pruebas de la API falsa: que responda como la real |
| `components/BuscadorEnVivo.msw.test.tsx` | El buscador completo contra la API falsa |
| `components/BuscadorEnVivo.stories.tsx` | Historias de Storybook: Normal, Lento, ConError y SinResultados |

## Cómo responde

`crearBuscadorFalso(opciones)` imita `app/api/productos/route.ts`:

- `GET /api/productos` → los 12 productos.
- `GET /api/productos?q=red` → los que tienen «red» en el título, sin importar mayúsculas (`Red Lipstick`, `Red Nail Polish`).
- `GET /api/productos?categoria=furniture` → solo esa categoría.

| Opción | Por defecto | Para qué |
| --- | --- | --- |
| `productos` | `catalogoFalso` | Buscar en otra lista (por ejemplo `[]` para ver «0 resultados») |
| `demora` | `400` ms | Esperar antes de responder, como una API real. En Jest se usa `0` |
| `fallar` | `false` | Responder `500` para ver el mensaje de error |

Algunas búsquedas para probar: `red` (2), `annibale` (2), `eau` (3), `zzz` (0).

Las tarjetas de los resultados también piden `/api/cambio` (precio en pesos) y `/api/deseos` (botón «A deseos»). Para eso están `cambioFalso` (tasa fija de 4000) y `crearDeseosFalsos()` (guarda en memoria, como `lib/deseos.ts`). `crearApiFalsaCompleta()` junta las tres.

## Uso 1: en las pruebas de Jest

No hay que hacer nada: `jest.setup.ts` enciende `test/servidor.ts`, que ya responde `/api/productos` con el buscador falso (con `demora: 0`). Cualquier prueba que llame a `pedirProductos` o pinte `BuscadorEnVivo` usa la API falsa.

Para cambiar la respuesta en **una** prueba, usa `servidor.use(...)`. `jest.setup.ts` lo deshace después de cada prueba (`resetHandlers`):

```tsx
import { crearBuscadorFalso, crearDeseosFalsos } from '@/mocks/manejadores';
import { servidor } from '@/test/servidor';

test('si la API falla, lo dice', async () => {
  servidor.use(crearBuscadorFalso({ fallar: true, demora: 0 }));
  renderConQuery(<BuscadorEnVivo />);
  expect(await screen.findByRole('alert')).toHaveTextContent('Error');
});
```

Si pintas tarjetas (el buscador las pinta), agrega también `servidor.use(...crearDeseosFalsos())` en un `beforeEach`: `onUnhandledFrame: 'error'` hace fallar la prueba si una petición no tiene manejador.

Para correrlas:

```bash
pnpm test:run mocks components/BuscadorEnVivo
```

## Uso 2: en Storybook

```bash
pnpm storybook
```

Abre **Tienda → BuscadorEnVivo** en http://localhost:6006 y escribe en el campo. Cada historia es un estado:

| Historia | Qué muestra |
| --- | --- |
| Normal | Los 12 productos; escribe para filtrar |
| Lento | 3 s por respuesta: «Cargando...» y luego «· Actualizando…» al escribir |
| ConError | La API responde 500: mensaje con `role="alert"` |
| SinResultados | Catálogo vacío: «Resultados de la búsqueda: 0» |

En la consola del navegador, MSW escribe cada petición que responde (`[MSW] GET /api/productos (200 OK)`). Storybook sirve `public/` (`staticDirs` en `.storybook/main.ts`), por eso encuentra `mockServiceWorker.js`.

Para agregar un estado nuevo, crea una historia con sus opciones:

```tsx
import { catalogoFalso } from '@/mocks/catalogo';

export const SoloMuebles = meta.story({
  beforeEach: conApiFalsa({
    productos: catalogoFalso.filter((p) => p.category === 'furniture'),
  }),
});
```

## Uso 3: en la app con `pnpm dev`

1. En `.env.local`, cambia la variable a `1`:

   ```bash
   NEXT_PUBLIC_API_FALSA=1
   ```

2. Reinicia `pnpm dev` (Next.js lee las variables al arrancar).
3. Abre http://localhost:3000/buscar. Arriba del buscador aparece el aviso «Usando la API falsa del buscador (mocks/)».

Solo `/api/productos` es falsa: los deseos y la tasa de cambio siguen yendo a los Route Handlers de verdad (`onUnhandledFrame: 'bypass'`). Para volver a la API real, deja la variable en `0` y reinicia.

**Nunca se activa en producción**: `components/ApiFalsa.tsx` exige `NODE_ENV === 'development'` además de la variable. En `pnpm build && pnpm start`, la variable se ignora.

Si cambias la variable y no ves el aviso, el navegador puede tener la página vieja en caché: recarga con Cmd+Shift+R. Para quitar el Service Worker: DevTools → Application → Service Workers → Unregister.

## Mantenimiento

- **Si cambia `app/api/productos/route.ts`** (por ejemplo, un parámetro nuevo), cambia también `crearBuscadorFalso`. Si no, la API falsa deja de parecerse a la real y las pruebas pasan sin probar lo que hace la tienda.
- **Si cambia `ProductoSchema`**, actualiza `mocks/catalogo.ts`. Lo avisa `mocks/manejadores.test.ts`: la prueba «el catálogo pasa la validación de Zod» falla.
- **Si actualizas MSW**, regenera el script del Service Worker:

  ```bash
  pnpm exec msw init public
  ```

  `package.json` guarda la carpeta en `msw.workerDirectory` (por eso basta con `msw init`).
- `public/mockServiceWorker.js` también se publica en producción, pero no hace nada si nadie lo registra. ESLint lo ignora porque lo genera MSW.
