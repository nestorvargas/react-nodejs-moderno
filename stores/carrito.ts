// ─────────────────────────────────────────────────────────────
// stores/carrito.ts — el carrito con Zustand
// ─────────────────────────────────────────────────────────────
// ¿Qué es esto?
//   Un "store": un lugar fuera de los componentes donde vive un
//   estado que comparten varios componentes. Aquí: el carrito.
//
// ¿Por qué Zustand y no TanStack Query?
//   - TanStack Query es para datos que vienen de una API
//     (productos, tasa de cambio, deseos): estado del SERVIDOR.
//   - El carrito solo vive en el navegador: estado del CLIENTE.
//     Lo usan BotonAgregar, Encabezado y ResumenCarrito.
//
// Clase 7: agregar respeta el stock, restar quita de a una
// unidad y lo que se lee de localStorage se valida con Zod.
//
// ¿Por qué Zustand y no Context (como en la clase 4)?
//   - Con Context, cuando cambia el valor se vuelven a pintar
//     TODOS los componentes que lo leen.
//   - Con Zustand cada componente elige qué parte leer (un
//     "selector") y solo se vuelve a pintar si esa parte cambia.
//   - No necesita <Provider>: se importa el hook y listo.
//
// ¿Cómo se usa en un componente? (solo Client Components)
//   const agregar = useCarrito((s) => s.agregar);   // una acción
//   const lineas  = useCarrito((s) => s.lineas);    // un dato
//   agregar(producto);                              // cambiar
// ─────────────────────────────────────────────────────────────

import { create } from 'zustand';
// persist es un "middleware": una capa que envuelve el store y le
// agrega una habilidad (guardarse en localStorage) sin cambiarlo.
import { persist } from 'zustand/middleware';
import { lineasValidas, type Linea } from '@/packages/utils';
import type { Producto } from '@/types';

// Una línea del carrito: el producto y cuántas unidades lleva.
// Ejemplo: { producto: { id: 1, title: 'Mascara', … }, cantidad: 2 }
// Clase 7: el tipo sale de LineaSchema (packages/utils/esquemas.ts)
// con z.infer; se reexporta para no cambiar los import de siempre.
export type { Linea };

// La forma del store: el ESTADO (lineas) y las ACCIONES que lo
// cambian (agregar, restar, quitar, vaciar). En Zustand van juntos.
type Carrito = {
  lineas: Linea[];
  agregar: (producto: Producto) => void;
  restar: (id: number) => void;
  quitar: (id: number) => void;
  vaciar: () => void;
};

// create crea el store y devuelve un hook: useCarrito.
// create<Carrito>() lleva un () extra cuando hay middlewares:
// así TypeScript deduce bien los tipos.
//
// El orden de las capas:  create → persist → (set) => ({ … })
//   persist envuelve la función que crea el store.
export const useCarrito = create<Carrito>()(
  persist(
    // set es la única forma de cambiar el estado.
    // Recibe el estado anterior (s) y devuelve lo que cambia.
    // Nunca se modifica s directamente: se devuelve una copia
    // nueva (inmutabilidad), así React sabe que algo cambió.
    (set) => ({
      // Estado inicial: carrito vacío
      lineas: [],

      // agregar(producto)
      //   - Si el producto no estaba: nueva línea con cantidad 1
      //   - Si ya estaba: solo suma 1 a su cantidad
      //   - Si ya llegó al stock, no hace nada (no se puede
      //     comprar lo que la tienda no tiene)
      // Ejemplo: agregar(mascara) dos veces →
      //   [{ producto: mascara, cantidad: 2 }]
      agregar: (producto) =>
        set((s) => {
          // ¿Ya hay una línea con este producto?
          const linea = s.lineas.find(
            (l) => l.producto.id === producto.id,
          );
          // Tope de stock: devolver el MISMO estado (s) le dice a
          // Zustand que nada cambió, así nadie se vuelve a pintar
          if ((linea?.cantidad ?? 0) >= producto.stock) return s;
          if (!linea) {
            // [...s.lineas, nueva]: copia la lista y agrega al final
            return {
              lineas: [...s.lineas, { producto, cantidad: 1 }],
            };
          }
          // map devuelve una lista nueva; la línea de este
          // producto se copia ({ ...l }) con la cantidad + 1
          return {
            lineas: s.lineas.map((l) =>
              l.producto.id === producto.id
                ? { ...l, cantidad: l.cantidad + 1 }
                : l,
            ),
          };
        }),

      // restar(id): quita UNA unidad. Si era la última, la línea
      // se va (una línea con 0 unidades no tiene sentido).
      restar: (id) =>
        set((s) => ({
          lineas: s.lineas.flatMap((l) => {
            if (l.producto.id !== id) return [l];
            return l.cantidad > 1
              ? [{ ...l, cantidad: l.cantidad - 1 }]
              : [];
          }),
        })),

      // quitar(id): quita la línea completa de ese producto.
      // filter devuelve una lista nueva con todas menos esa.
      quitar: (id) =>
        set((s) => ({
          lineas: s.lineas.filter((l) => l.producto.id !== id),
        })),

      // vaciar(): deja el carrito vacío.
      // Aquí no hace falta el estado anterior: se pasa el objeto.
      vaciar: () => set({ lineas: [] }),
    }),

    // Opciones de persist (segundo argumento)
    {
      // La clave con la que se guarda en localStorage.
      // Se puede ver en DevTools → Application → Local Storage.
      name: 'mi-tienda-carrito',

      // skipHydration: true → no leer localStorage al crear el store.
      // ¿Por qué? Next.js pinta primero en el servidor, que no tiene
      // localStorage: el servidor pintaría 🛒 0 y el navegador 🛒 3,
      // y React marcaría un error de hidratación.
      // En su lugar, app/providers.tsx llama a
      // useCarrito.persist.rehydrate() en un useEffect, cuando ya
      // estamos en el navegador.
      skipHydration: true,

      // merge: cómo se junta lo guardado con el estado inicial al
      // rehidratar. Por defecto se copia tal cual, sin revisar.
      // Pero localStorage lo puede editar cualquiera (o una versión
      // vieja de la tienda): un dato roto haría fallar la página o
      // mostraría «Total: $NaN». lineasValidas lo valida con Zod,
      // descarta las líneas inválidas y aplica el tope de stock.
      merge: (guardado, actual) => ({
        ...actual,
        lineas: lineasValidas(
          (guardado as { lineas?: unknown } | undefined)?.lineas,
        ),
      }),
    },
  ),
);
