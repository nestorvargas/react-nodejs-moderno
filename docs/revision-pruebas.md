# Revisión de las pruebas

Revisión del 23 de diciembre de 2026, hecha con el agente `revisor-tests` (solo lectura: no cambió ningún archivo). Sirve como registro de qué se probó, qué resultado dio y qué falta.

## Qué se ejecutó

- `pnpm test:cobertura` (Jest + Testing Library): **37 suites y 222 pruebas, todas en verde**. Incluye lo mismo que `pnpm test:run`.
- `pnpm test:e2e` (Playwright) **no se ejecutó**: compila la app, arranca el servidor y llama a dummyjson de verdad.

## Cobertura

Cobertura total: **83,66 % de líneas**. Lo que falta está en tres archivos:

| Archivo | Cobertura | Qué falta |
| --- | --- | --- |
| `app/page.tsx` | 0 % | Toda la portada (solo la cubre `e2e/inicio.spec.ts`) |
| `app/layout.tsx` | 0 % | Todo el layout |
| `app/productos/[id]/page.tsx` | 38 % | Líneas 21-55: `PaginaProducto` y `Detalle` |

El resto está al 100 %, salvo una rama en `app/providers.tsx:35` (el caso del servidor, `typeof window === 'undefined'`). Tener el 100 % de las líneas no significa que estén bien probadas: ver los casos que faltan, más abajo.

## Pruebas débiles

No hay pruebas sin `expect`, ni `.skip` ni `.todo`. Estas pruebas pueden seguir en verde aunque el código se rompa:

| Archivo | Problema | Arreglo sugerido |
| --- | --- | --- |
| `app/paginas.test.tsx:61-67, 75-82` | `/productos` simula `ListaProductos`: la prueba pasa aunque la página deje de usar `<Suspense>`, aunque su nombre dice que lo comprueba | Probar el fallback con una lista que no termina de cargar, o cambiar el nombre de la prueba |
| `app/paginas.test.tsx:42-67` | `/carrito` y `/buscar` solo comprueban el título y textos fijos | Es aceptable, porque los componentes tienen sus propias pruebas; basta con que el nombre de la prueba lo diga |
| `app/productos/[id]/page.test.ts:19-33` | Solo prueba `generateStaticParams`; `notFound()` y `await params` solo los cubre Playwright | Renderizar `Detalle` con `obtenerProducto` simulado (caso `null` y caso con datos) |
| `lib/productos.test.ts:40-45`, `lib/suscriptores.test.ts:5-9` | Comprueban que se llama a `cacheLife` y `cacheTag`, no que la caché funcione: si se quita `'use cache'`, siguen en verde | Hay que saberlo; la caché real solo la cubre E2E |
| `components/PrecioCop.msw.test.tsx:34-40`, `components/PrecioCop.test.tsx:49-51` | Esperan el reintento real de TanStack Query (unos 1 s) con un `waitFor` de 3 s: pueden fallar de forma intermitente en CI | `retryDelay: 0` o temporizadores falsos |
| `e2e/carrito.spec.ts:22-29` | Depende de que dummyjson devuelva el producto 1 con el título «Essence Mascara Lash Princess» | Ver la sección sobre la red real |

## Uso de la red real

- **Jest no sale a internet.** Las pruebas de `lib/` reemplazan `fetch` con `jest.spyOn`, y `jest.setup.ts` enciende MSW con `onUnhandledFrame: 'error'`: una petición sin manejador hace fallar la prueba.
- **El E2E sí usa la red real.** `e2e/inicio.spec.ts` y `e2e/carrito.spec.ts` consumen dummyjson. Además, el `pnpm build` del `webServer` llama a dummyjson (`generateStaticParams`) y a open.er-api.com. Si alguno de esos servicios falla o cambia sus datos, el E2E falla aunque el código esté bien.
- **Arreglo sugerido**: `page.route` para las peticiones del navegador, y `API_PRODUCTOS_URL` apuntando a un servidor falso local para las del servidor. Si no se hace, hay que documentar el E2E como prueba de humo.

## Casos que faltan

| Prioridad | Archivo | Falta |
| --- | --- | --- |
| Alta | `app/page.tsx` | Ninguna prueba de Jest. La lógica de «los 4 con más descuento» podría pasar a `packages/utils`, con sus casos de borde (menos de 4 productos, lista vacía) |
| Alta | `app/api/deseos/route.ts` | El 400 del POST: cuerpo que no es JSON, `{}`, `id` negativo, `id` decimal, `id` como texto |
| Alta | `app/api/cambio/route.ts` | Monedas inválidas: sin `?moneda`, `EU`, `EURO`, `1234`, vacía (con `test.each`), y que no se llame a `obtenerTasas` |
| Alta | `app/api/deseos/[id]/route.ts:12` | `Number('abc')` da `NaN` y nadie prueba la respuesta. Además de faltar la prueba, puede ser un bug (lo coherente sería un 400) |
| Alta | `lib/productos.ts:12-14` | Nunca se prueba con `API_PRODUCTOS_URL` definida |
| Media | `lib/productos.ts`, `lib/cambio.ts`, `lib/api.ts`, `lib/apiDeseos.ts` | Que `fetch` rechace con un error de red (`mockRejectedValue(new TypeError('fetch failed'))`) |
| Media | `app/acciones.ts` | Correo `null`, con espacios o ya suscrito; `agregarSuscriptor` rechazando |
| Media | `lib/suscriptores.ts`, `lib/deseos.ts` | Dos peticiones simultáneas con el mismo dato (`Promise.all`): debe quedar uno solo |
| ~~Media~~ | `stores/carrito.ts` | ~~Rehidratar con un `localStorage` corrupto o con una forma antigua~~. **Hecho**: pruebas en `stores/carrito.test.ts` y `packages/utils/carrito.test.ts` |
| Media | `app/providers.tsx:35` | La rama del servidor (`@jest-environment node` + `renderToString`) |
| Media | `components/Boletin.test.tsx` | Enviar con Enter, doble clic y error del servidor |
| Baja | `app/layout.tsx` | El enlace «Saltar al contenido» y `lang="es"` |
| Baja | `proxy.ts` | Prueba unitaria de la redirección y del matcher (`/catalogo`, `/catalogo/x`, `/catalogox`) |
| Baja | `next.config.ts` | Las cabeceras de seguridad (CSP, `X-Content-Type-Options`, `Referrer-Policy`) no se prueban en ningún nivel |
| Baja | `e2e/` | Deseos, búsqueda, error boundary de `/productos` y vaciar el carrito. La persistencia del carrito al recargar ya está cubierta en `e2e/carrito.spec.ts` |
| Baja | `TarjetaProducto`, `BuscadorEnVivo` | Datos de borde: precio 0, descuento 0 o 100, título muy largo, búsqueda solo con espacios o con `%` y `&` |

## Orden sugerido

1. Cubrir el 400 de `POST /api/deseos` y las monedas inválidas de `/api/cambio`.
2. Decidir y probar qué hace `DELETE /api/deseos/[id]` con un id que no es un número.
3. Probar `API_PRODUCTOS_URL` definida y los errores de red de `fetch` en `lib/`.
4. Pruebas de Jest para `app/page.tsx` y para `Detalle` en `app/productos/[id]/page.tsx`.
5. Quitar la espera del reintento real en `PrecioCop` (`retryDelay: 0`).
6. Aislar el E2E de dummyjson (`page.route` o `API_PRODUCTOS_URL`).
7. Ampliar el E2E: deseos, búsqueda, error boundary y persistencia del carrito.
8. Pruebas de `proxy.ts` y de las cabeceras de seguridad.
9. Corregir el nombre de la prueba de `/productos` en `app/paginas.test.tsx`, o probar de verdad el `Suspense`.

Los números de línea salen de la revisión del agente; hay que confirmarlos antes de editar.

## Después de la revisión

Mejora del carrito (23 de diciembre de 2026): tope de stock, botones «−» y «+», validación de `localStorage` y foco accesible. Jest pasó de 222 a 256 pruebas (38 suites, todas en verde) y Playwright tiene 9 pruebas, todas en verde.
