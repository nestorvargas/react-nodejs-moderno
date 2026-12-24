import { act, render, screen } from '@testing-library/react';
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

  test('incluye el botón del tema', () => {
    render(<Encabezado nombre="Mi tienda" />);
    expect(
      screen.getByRole('button', { name: /tema claro y oscuro/i }),
    ).toBeInTheDocument();
  });
});
