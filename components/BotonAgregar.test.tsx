import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test } from '@jest/globals';
import { useCarrito } from '@/stores/carrito';
import { crearProducto } from '@/test/ayudas';
import { BotonAgregar } from './BotonAgregar';

beforeEach(() => {
  useCarrito.setState({ lineas: [] });
  localStorage.clear();
});

describe('BotonAgregar', () => {
  test('su nombre accesible dice qué producto agrega (texto sr-only)', () => {
    render(<BotonAgregar producto={crearProducto({ title: 'Mascara' })} />);
    // Se ve «Agregar», pero el lector oye «Agregar Mascara al carrito».
    // \s*: jsdom recorta el espacio inicial del <span> sr-only (un
    // navegador real sí lo conserva), así aceptamos ambos casos
    expect(
      screen.getByRole('button', { name: /^agregar\s*mascara al carrito$/i }),
    ).toBeInTheDocument();
  });

  test('al hacer clic agrega el producto al carrito', async () => {
    const usuario = userEvent.setup();
    const producto = crearProducto();
    render(<BotonAgregar producto={producto} />);

    await usuario.click(screen.getByRole('button', { name: /agregar/i }));
    await usuario.click(screen.getByRole('button', { name: /agregar/i }));

    expect(useCarrito.getState().lineas).toEqual([{ producto, cantidad: 2 }]);
  });

  test('con todo el stock en el carrito dice «Sin más stock» y no agrega', async () => {
    const usuario = userEvent.setup();
    const producto = crearProducto({ title: 'Mascara', stock: 1 });
    render(<BotonAgregar producto={producto} />);

    const boton = screen.getByRole('button', { name: /agregar/i });
    await usuario.click(boton);

    // Es el mismo botón: aria-disabled (no disabled) para que
    // conserve el foco; el lector oye «Sin más stock de Mascara»
    expect(boton).toHaveAttribute('aria-disabled', 'true');
    expect(boton).toHaveAccessibleName(/^sin más stock\s*de mascara$/i);
    expect(boton).toHaveFocus();

    await usuario.click(boton);
    expect(useCarrito.getState().lineas).toEqual([{ producto, cantidad: 1 }]);
  });

  test('sin stock queda desactivado y no agrega nada', async () => {
    const usuario = userEvent.setup();
    render(<BotonAgregar producto={crearProducto({ stock: 0 })} />);

    const boton = screen.getByRole('button', { name: /agregar/i });
    expect(boton).toBeDisabled();
    await usuario.click(boton);
    expect(useCarrito.getState().lineas).toEqual([]);
  });
});
