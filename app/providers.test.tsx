import { useQueryClient } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, test } from '@jest/globals';
import { useTheme } from 'next-themes';
import { useCarrito } from '@/stores/carrito';
import { Providers } from './providers';

// Providers envuelve toda la app (lo usa app/layout.tsx). Se
// prueba que de verdad entregue lo que prometen sus proveedores:
// el QueryClient, el tema y el carrito leído de localStorage.

// Un hijo de prueba que usa los dos contextos. Si faltara un
// proveedor, useQueryClient lanzaría un error
function Sonda() {
  const queryClient = useQueryClient();
  const { setTheme } = useTheme();
  return (
    <p>
      {queryClient ? 'con QueryClient' : 'sin QueryClient'} ·{' '}
      {typeof setTheme === 'function' ? 'con tema' : 'sin tema'}
    </p>
  );
}

// next-themes (enableSystem) pregunta al navegador si el sistema
// está en modo oscuro con window.matchMedia. jsdom no lo trae:
// se lo damos falso, siempre «modo claro»
beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: (consulta: string) => ({
      matches: false,
      media: consulta,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }),
  });
});

afterEach(() => {
  jest.restoreAllMocks();
  localStorage.clear();
  useCarrito.setState({ lineas: [] });
});

describe('Providers', () => {
  test('pinta los hijos', () => {
    render(
      <Providers>
        <p>Hola</p>
      </Providers>,
    );
    expect(screen.getByText('Hola')).toBeInTheDocument();
  });

  test('los hijos tienen QueryClient (TanStack Query) y tema (next-themes)', () => {
    render(
      <Providers>
        <Sonda />
      </Providers>,
    );
    expect(screen.getByText('con QueryClient · con tema')).toBeInTheDocument();
  });

  test('en el navegador comparte el mismo QueryClient entre renders', () => {
    const vistos: unknown[] = [];
    function Guardar() {
      vistos.push(useQueryClient());
      return null;
    }
    // Dos montajes distintos: si creara un cliente nuevo cada vez,
    // se perdería la caché al navegar
    render(<Providers><Guardar /></Providers>).unmount();
    render(<Providers><Guardar /></Providers>);
    expect(vistos[0]).toBe(vistos.at(-1));
  });

  test('al montar lee el carrito guardado (rehydrate)', () => {
    const leer = jest.spyOn(useCarrito.persist, 'rehydrate');
    render(
      <Providers>
        <p>Hola</p>
      </Providers>,
    );
    // El useEffect corre después de pintar: por eso skipHydration
    // no da errores de hidratación
    expect(leer).toHaveBeenCalledTimes(1);
  });
});
