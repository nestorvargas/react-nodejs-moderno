# Rendimiento: memo, lazy y code splitting

Revisión del 23 de diciembre de 2026. Objetivo: que cada página descargue menos JavaScript sin cambiar lo que hace la tienda.

## Resultado

JavaScript que descarga Chromium al abrir cada página (build de producción, `pnpm build && pnpm start`):

| Página | Antes | Después | Ahorro |
| --- | --- | --- | --- |
| `/` | 843,5 KB (gzip 270,1 KB) | 742,5 KB (gzip 235,4 KB) | −101 KB (gzip −34,7 KB) |
| `/productos` | 858,9 KB (gzip 276,1 KB) | 757,8 KB (gzip 241,4 KB) | −101 KB (gzip −34,7 KB) |
| `/productos/1` | 858,9 KB (gzip 276,1 KB) | 757,8 KB (gzip 241,4 KB) | −101 KB (gzip −34,7 KB) |
| `/buscar` | 858,9 KB (gzip 276,1 KB) | 757,8 KB (gzip 241,4 KB) | −101 KB (gzip −34,7 KB) |
| `/carrito` (vacío) | 843,5 KB (gzip 270,1 KB) | 742,5 KB (gzip 235,4 KB) | −101 KB (gzip −34,7 KB) |
| `/deseos` | 843,5 KB (gzip 270,1 KB) | 742,5 KB (gzip 235,4 KB) | −101 KB (gzip −34,7 KB) |

El diálogo de «Vaciar carrito» ahora se descarga aparte (2 archivos, 50,1 KB, gzip 16,9 KB) solo cuando alguien pasa el mouse o lleva el foco al botón.

**¿Por qué bajaron todas las páginas y no solo `/carrito`?** El encabezado y el menú tienen enlaces a `/carrito`, y Next.js precarga en segundo plano el código de las páginas enlazadas para que la navegación sea instantánea. Por eso el código del diálogo se descargaba en todas las páginas, aunque nadie fuera al carrito.

## 1. memo: no hace falta (React Compiler)

`next.config.ts` tiene `reactCompiler: true`. El React Compiler analiza cada componente al compilar y le agrega la memorización que antes se escribía a mano con `React.memo`, `useMemo` y `useCallback`: un componente no se vuelve a pintar si sus props no cambiaron, y un cálculo no se repite si sus datos no cambiaron.

Se comprobó en el JavaScript compilado: el chunk de `ResumenCarrito` tiene 10 usos de `react.memo_cache_sentinel`, la caché que agrega el compilador.

Por eso **no se agregó** `React.memo`, `useMemo` ni `useCallback`: repetirían lo que el compilador ya hace, y harían el código más largo y más fácil de romper (una dependencia olvidada en `useMemo` es un error clásico). En este proyecto:

- No escribas `useMemo` para datos derivados: `const total = totalDe(lineas)` ya se memoriza.
- No envuelvas componentes en `memo()`.
- Lo que sí ayuda a que nadie se vuelva a pintar de más son los **selectores** de Zustand: `useCarrito((s) => cantidadDe(s.lineas, id))` solo repinta si cambia ese número.

Sin React Compiler (en otro proyecto), `memo` conviene en componentes caros que reciben las mismas props muchas veces, por ejemplo una lista larga que se repinta al escribir en un buscador.

## 2. code splitting: lo que hace Next.js solo y lo que hicimos nosotros

**Automático, por ruta**: Next.js separa el código de cada página. `/buscar` no descarga el código de `ResumenCarrito`, y los Server Components (las páginas, `TarjetaProducto`) no mandan JavaScript al navegador.

**A mano, con `import()`**: dentro de una página, todo lo que se importa con `import x from '…'` llega junto. Un `import('./archivo')` (con paréntesis, que devuelve una promesa) le dice al compilador que ese archivo va en un chunk aparte, que se pide solo cuando se ejecuta esa línea. Ya se usaba en `components/ApiFalsa.tsx` para MSW; ahora también en el diálogo.

## 3. lazy: el diálogo de «Vaciar carrito»

El diálogo usa Radix (diálogo, foco atrapado, bloqueo del scroll): unos 35 KB de código propio más lo que arrastra, y casi nadie lo abre. Es el caso que la guía de Next.js (`node_modules/next/dist/docs/app/guides/lazy-loading.md`) recomienda cargar al interactuar.

| Archivo | Qué tiene |
| --- | --- |
| `components/VaciarCarrito.tsx` | Solo el botón. Carga el diálogo con `next/dynamic` (React.lazy + Suspense) y lo precarga con `onPointerEnter` y `onFocus` |
| `components/DialogoVaciar.tsx` | El diálogo de Radix (todo lo pesado), en su propio archivo |

Cómo funciona:

1. Con la página llega solo el botón.
2. Al pasar el mouse o llevar el foco al botón (el usuario muestra intención) se descarga `DialogoVaciar`.
3. Al hacer clic, el diálogo se abre dentro de `startTransition`: si el código todavía no llegó, React deja la página como está hasta que llegue.

Lo que hubo que cuidar al sacar el diálogo de su `DialogTrigger`:

- `aria-haspopup="dialog"` y `aria-expanded` en el botón, para que el lector siga anunciando que abre un diálogo.
- `onCloseAutoFocus` en `DialogContent`: sin `DialogTrigger`, Radix no sabe a qué botón devolver el foco al cerrar y lo dejaría en `<body>`.
- En las pruebas, el diálogo aparece cuando llega su código: se espera con `findByRole` en lugar de `getByRole`.

## Cómo medir

**Qué módulos hay en cada página** (Next.js 16.1 o más nuevo, con Turbopack):

```bash
pnpm next analyze            # vista interactiva en el navegador
pnpm next analyze --output   # guarda el análisis en .next/diagnostics/analyze
```

Filtra por ruta y por «client» para ver qué pesa. Ojo: el análisis también cuenta los chunks que se cargan después (los de `import()`), así que no muestra el ahorro de lazy.

**Qué descarga de verdad el navegador**: `pnpm build && pnpm start`, abre DevTools → Network, filtra por «JS» y recarga con la caché desactivada («Disable cache»). La suma de abajo es lo que bajó la página. Para ver la carga diferida, pasa el mouse por «Vaciar carrito» y mira los archivos nuevos que aparecen.

## Pendiente: Zod en todas las páginas

Lo más grande que depende de nosotros es **Zod: 102 KB (gzip 33 KB) en todas las páginas**. Lo usan las funciones del navegador (`lib/api.ts`, `lib/apiDeseos.ts`) y el carrito (`lineasValidas`) para validar lo que llega, y eso es una regla del proyecto.

Lazy no lo arregla, porque casi todas las páginas validan algo al cargar. La opción es `zod/mini`, que viene en el mismo paquete `zod` (no hay que instalar nada). Tiene la misma idea con funciones sueltas en lugar de métodos (`z.string().check(z.minLength(1))` en lugar de `z.string().min(1)`), así que el compilador deja afuera lo que no se usa. Habría que reescribir `packages/utils/esquemas.ts` con esa sintaxis: es un cambio de estilo en material del curso, por eso queda para decidir.

Lo demás que pesa es de Next.js y React (unos 580 KB, gzip 218 KB) y no se puede reducir desde la tienda.

## Lighthouse (23 de diciembre de 2026)

Corrido después de los cambios de arriba, sobre el build de producción (`pnpm build && pnpm start`) en localhost, con Lighthouse 13.9.1 desde la terminal y Chrome sin ventana. Son 3 corridas por página y la tabla muestra la del medio según el puntaje de rendimiento. Para repetirlo:

```bash
pnpm build && pnpm start -p 3100
pnpm dlx lighthouse http://localhost:3100/ --view                    # móvil
pnpm dlx lighthouse http://localhost:3100/ --preset=desktop --view   # escritorio
```

Lighthouse abrió la tienda en **modo oscuro**, porque sigue el tema del sistema. Algunos avisos de contraste solo existen en ese tema.

### Móvil (celular de gama media simulado, 4G lento, CPU 4× más lenta)

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 100 | 96 | 96 | 100 | 0,9 s | 0,9 s | 20 ms | 0 |
| `/productos` | 98 | 96 | 96 | 100 | 0,9 s | 2,4 s | 0 ms | 0 |
| `/productos/1` | 100 | 96 | 96 | 100 | 0,8 s | 1,1 s | 10 ms | 0 |
| `/buscar` | 95 | 96 | 96 | 100 | 0,9 s | 2,9 s | 10 ms | 0,059 |
| `/carrito` | 100 | 96 | 96 | 100 | 0,8 s | 0,8 s | 10 ms | 0 |
| `/deseos` | 100 | 96 | 96 | 100 | 0,8 s | 0,8 s | 10 ms | 0 |

### Escritorio

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 100 | 96 | 96 | 100 | 0,2 s | 0,2 s | 0 ms | 0 |
| `/productos` | 100 | 96 | 96 | 100 | 0,2 s | 0,5 s | 0 ms | 0,004 |
| `/productos/1` | 100 | 96 | 96 | 100 | 0,2 s | 0,3 s | 0 ms | 0 |
| `/buscar` | **76** | 96 | 96 | 100 | 0,2 s | 0,6 s | 0 ms | **0,771** |
| `/carrito` | 100 | 96 | 96 | 100 | 0,2 s | 0,2 s | 0 ms | 0 |
| `/deseos` | 100 | 96 | 96 | 100 | 0,2 s | 0,2 s | 0 ms | 0 |

FCP: primer contenido visible. LCP: el contenido más grande visible (en `/productos`, la primera foto). TBT: tiempo en que la página no responde. CLS: cuánto se mueve el contenido mientras carga (bueno: menos de 0,1).

### Qué baja los puntajes

| Aviso | Dónde | Causa | Arreglo propuesto |
| --- | --- | --- | --- |
| **CLS de 0,771** (rendimiento 76 en escritorio) | `/buscar` | Primero se pinta «Cargando...» (una línea) y después la rejilla de resultados empuja el pie de página. En escritorio el pie está a la vista, por eso pesa tanto | Mostrar `EsqueletoProductos` (el mismo de `/productos`) mientras llega la primera respuesta, para que el espacio ya esté reservado |
| **Contraste insuficiente** (accesibilidad 96) | Todas | En modo oscuro, los enlaces que heredan `--color-marca` (`#1e40af`) quedan sobre fondo casi negro: contraste 2,05 (mínimo 4,5). Son los nombres de producto en `TarjetaProducto` y los enlaces del pie | Dar a esos enlaces un color con par `dark:` (por ejemplo `text-foreground` o `dark:text-blue-300`) |
| **Contraste insuficiente** | Páginas con ofertas | `EtiquetaOferta`: texto blanco sobre `#ff6600`, contraste 2,93, en los dos temas | Un naranja más oscuro (o texto oscuro) en `EtiquetaOferta.module.scss` |
| Aviso en el panel Issues (buenas prácticas 96) | Todas | Un aviso de Content Security Policy registrado por Chrome | Abrir DevTools → Issues para ver qué recurso bloquea la CSP |
| JavaScript sin usar (≈ 50 KB) | Todas | ≈ 23 KB son de Zod (ver «Pendiente: Zod en todas las páginas»); el resto, de React | `zod/mini` |
| JavaScript antiguo (≈ 14 KB) | Todas | Polyfills que incluye Next.js | Nada desde la tienda |
| bf-cache | Algunas | Chrome descartó la página por memoria en la corrida de prueba; Lighthouse lo marca «Not actionable» | Nada |

El LCP de `/productos` (2,4 s en móvil) y de `/buscar` (2,9 s) depende de las fotos de `cdn.dummyjson.com`, que llegan por internet aunque la tienda corra en localhost.
