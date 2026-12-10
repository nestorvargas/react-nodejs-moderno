# Mi tienda

Tienda de ejemplo del curso **Desarrollo Frontend Moderno con React y Next.js**. Muestra productos reales de la API pública [dummyjson](https://dummyjson.com/products), con buscador, filtro por categoría y validación de datos con Zod.

Este es el estado del proyecto al terminar la **clase 2 (Fundamentos de React)**: componentes, props tipadas, eventos, renderizado condicional, listas con `key`, inputs controlados y `use()` con `Suspense` de React 19.

## Requisitos

- Node.js 20.19 o superior
- pnpm (`npm install -g pnpm`)

## Cómo ejecutarlo

```bash
pnpm install
pnpm dev          # abre http://localhost:5173
```

Otros comandos:

| Comando | Qué hace |
|---|---|
| `pnpm build` | Revisa los tipos con TypeScript y compila a `dist/` |
| `pnpm preview` | Sirve la versión compilada |
| `pnpm lint` | Revisa el código con ESLint |

## Qué hace la app

- Carga 12 productos de `https://dummyjson.com/products?limit=12` y muestra «Cargando productos…» mientras llegan.
- Valida la respuesta con Zod: si la API cambia el formato, el error lo dice en lugar de romper la pantalla en silencio.
- Buscador por título (sin importar mayúsculas) y select de categoría; los dos filtros se combinan.
- Cada tarjeta muestra imagen, título, precio, stock («Agotado» si no hay), etiqueta de oferta si el descuento supera el 10 % y el botón Agregar (deshabilitado sin stock).
- Si ningún producto coincide, muestra «No hay productos».

## Estructura

```text
src/
├─ main.tsx                    # monta <App /> en el div #root de index.html
├─ App.tsx                     # estado de los filtros (búsqueda y categoría) y Suspense
├─ index.css                   # estilos: .filtros, .grilla, .tarjeta, .oferta
├─ types.tsx                   # reexporta el tipo Producto
├─ api/
│  └─ productos.ts             # promesaProductos: fetch + validación con Zod, creada una sola vez
├─ components/
│  ├─ Encabezado.tsx           # título de la tienda por props
│  ├─ FiltroCategoria.tsx      # select controlado; las opciones salen de la API
│  ├─ ListaProductos.tsx       # lee la promesa con use(), filtra y pinta la grilla
│  └─ TarjetaProducto.tsx      # tarjeta de un producto
└─ packages/
   └─ utils/
      ├─ esquemas.ts           # ProductoSchema, RespuestaProductosSchema y tipos con z.infer
      └─ index.ts              # filtrarProductos, categoriasDe y TODAS
```

## Cómo fluyen los datos

1. `api/productos.ts` hace la petición **al cargar el módulo**, no dentro de un componente. Si se creara en un componente, cada render haría una petición nueva y volvería a aparecer «Cargando…».
2. `ListaProductos` y `FiltroCategoria` leen esa misma promesa con `use()`. Mientras no termina, el `<Suspense>` de `App` muestra el mensaje de carga.
3. `App` guarda `busqueda` y `categoria` con `useState` y los pasa por props.
4. `ListaProductos` calcula la lista filtrada en cada render con `filtrarProductos`; la lista filtrada no se guarda en el estado.

## El paquete `packages/utils`

Los tipos no se escriben a mano: salen de los esquemas Zod con `z.infer`. Así lo que se valida en tiempo de ejecución y lo que revisa TypeScript siempre coinciden.

```ts
import { filtrarProductos, categoriasDe, TODAS, type Producto } from "./packages/utils/index.ts";

filtrarProductos(productos, "red", TODAS);      // por título
filtrarProductos(productos, "", "fragrances");  // por categoría
categoriasDe(productos);                        // ["beauty", "fragrances", "furniture"]
```

Para agregar un campo de la API (por ejemplo `rating`), agrégalo a `ProductoSchema` en `esquemas.ts`: el tipo `Producto` se actualiza solo.

## Próxima clase

Clase 3 · Hooks y contexto: `useEffect`, `useContext`, `useReducer` para un carrito de verdad, `useMemo`, `useCallback`, `useRef` y hooks propios.
