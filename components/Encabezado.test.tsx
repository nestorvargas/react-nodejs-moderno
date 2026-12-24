import { act, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, test } from '@jest/globals';
import { useCarrito } from '@/stores/carrito';
import { crearProducto } from '@/test/ayudas';
import { Encabezado } from './Encabezado';

// BotonTema (adentro) usa next-themes: lo simulamos
jest.mock('next-themes', () => ({
  useTheme: () => ({ resolvedTheme: 'light', setTheme: jest.fn() }),
}));

beforeEach(() => {
  useCarrito.setState({ lineas: [] });
  localStorage.clear();
});

describe('Encabezado', () => {
  test('muestra el nombre de la tienda como título principal', () => {
    render(<Encabezado nombre="Mi tienda" />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Mi tienda' }),
    ).toBeInTheDocument();
  });

  test('el contador es un role="status" con texto para el lector', () => {
    render(<Encabezado nombre="Mi tienda" />);
    // El emoji es aria-hidden; el texto sr-only explica el número
    expect(screen.getByRole('status')).toHaveTextContent(
      /Productos en el carrito:\s*0/,
    );
  });

  test('suma las unidades de todas las líneas y se actualiza al agregar', () => {
    useCarrito.setState({
      lineas: [{ producto: crearProducto({ id: 1 }), cantidad: 2 }],
    });
    render(<Encabezado nombre="Mi tienda" />);
    expect(screen.getByRole('status')).toHaveTextContent(/:\s*2$/);

    // Un cambio en el store vuelve a pintar el encabezado
    act(() => useCarrito.getState().agregar(crearProducto({ id: 2 })));
    expect(screen.getByRole('status')).toHaveTextContent(/:\s*3$/);
  });

  test('sincroniza el título de la pestaña con el carrito', () => {
    render(<Encabezado nombre="Mi tienda" />);
    expect(document.title).toBe('Mi tienda (0)');

    act(() => useCarrito.getState().agregar(crearProducto()));
    expect(document.title).toBe('Mi tienda (1)');
  });

  test('el título también es el enlace al inicio', () => {
    render(<Encabezado nombre="Mi tienda" />);
    const titulo = screen.getByRole('heading', { level: 1 });
    // El ícono del logo es decorativo: el nombre del enlace es solo
    // el texto
    expect(
      within(titulo).getByRole('link', { name: 'Mi tienda' }),
    ).toHaveAttribute('href', '/');
  });

  test('el carrito es un enlace a /carrito que dice cuántos productos hay', () => {
    useCarrito.setState({
      lineas: [{ producto: crearProducto({ id: 1 }), cantidad: 2 }],
    });
    render(<Encabezado nombre="Mi tienda" />);
    expect(
      screen.getByRole('link', {
        name: 'Ver el carrito. Productos en el carrito: 2',
      }),
    ).toHaveAttribute('href', '/carrito');
  });

  test('la zona role="status" es la misma después de agregar', () => {
    // Un lector de pantalla solo anuncia cambios en una zona que
    // ya existía: si React la cambiara por otra, no diría nada
    render(<Encabezado nombre="Mi tienda" />);
    const antes = screen.getByRole('status');
    act(() => useCarrito.getState().agregar(crearProducto()));
    expect(screen.getByRole('status')).toBe(antes);
  });

  test('incluye el botón del tema', () => {
    render(<Encabezado nombre="Mi tienda" />);
    expect(
      screen.getByRole('button', { name: /tema claro y oscuro/i }),
    ).toBeInTheDocument();
  });
});
