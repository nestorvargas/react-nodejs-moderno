'use client';
// Client Component: los proveedores usan estado y efectos, por eso
// viven aquí y no en layout.tsx (que es Server Component).

import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { type ReactNode, useEffect } from 'react';
import { TemaProvider } from '@/context/TemaProvider';
import { useCarrito } from '@/stores/carrito';

// Crea el cliente de TanStack Query: guarda la caché de todas las
// peticiones (productos, tasa de cambio, deseos).
const crearCliente = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        // No volver a pedir los datos al regresar a la pestaña
        refetchOnWindowFocus: false,
        // No reintentar si falla (cada query puede cambiarlo:
        // PrecioCop usa retry: 1)
        retry: false,
      },
    },
  });

// En el servidor: un cliente nuevo por petición (no mezclar los
// datos de dos usuarios). En el navegador: siempre el mismo
// (no perder la caché cuando React vuelve a pintar).
let enNavegador: QueryClient | undefined;

function obtenerCliente() {
  if (typeof window === 'undefined') return crearCliente();
  return (enNavegador ??= crearCliente());
}

// Envuelve toda la app (lo usa app/layout.tsx):
// - QueryClientProvider: estado del servidor (TanStack Query)
// - TemaProvider: el tema claro/oscuro (Context)
// - ReactQueryDevtools: el panel para ver la caché (solo en desarrollo)
export function Providers({ children }: { children: ReactNode }) {
  const queryClient = obtenerCliente();

  // El carrito (Zustand + persist) se creó con skipHydration: aquí,
  // ya en el navegador, se lee lo guardado en localStorage.
  // Así el servidor y el navegador pintan lo mismo al principio
  // (carrito vacío) y no hay error de hidratación.
  // useEffect solo corre en el navegador, después del primer pintado.
  // [] : corre una sola vez, al montar.
  // Zustand no necesita <Provider>: por eso aquí no hay
  // CarritoProvider (en la versión con Redux sí hace falta
  // <StoreProvider>).
  useEffect(() => {
    void useCarrito.persist.rehydrate();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TemaProvider>{children}</TemaProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
