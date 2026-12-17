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
import type { Producto } from '@/types';

// Una línea del carrito: el producto y cuántas unidades lleva.
// Ejemplo: { producto: { id: 1, title: 'Mascara', … }, cantidad: 2 }
export type Linea = { producto: Producto; cantidad: number };

// La forma del store: el ESTADO (lineas) y las ACCIONES que lo
// cambian (agregar, quitar, vaciar). En Zustand van juntos.
type Carrito = {
  lineas: Linea[];
  agregar: (producto: Producto) => void;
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
      // Ejemplo: agregar(mascara) dos veces →
      //   [{ producto: mascara, cantidad: 2 }]
      agregar: (producto) =>
        set((s) => {
          // ¿Ya hay una línea con este producto?
          const linea = s.lineas.find(
            (l) => l.producto.id === producto.id,
          );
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
    },
  ),
);
