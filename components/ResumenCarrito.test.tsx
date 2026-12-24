import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test } from '@jest/globals';
import { useCarrito } from '@/stores/carrito';
import { crearProducto } from '@/test/ayudas';
import { ResumenCarrito } from './ResumenCarrito';

const mascara = crearProducto({ id: 1, title: 'Mascara', price: 10 });
const perfume = crearProducto({ id: 2, title: 'Perfume', price: 2.5 });

beforeEach(() => {
  // El componente lee el mismo store: lo llenamos antes de pintar
  useCarrito.setState({
    lineas: [
      { producto: mascara, cantidad: 2 },
      { producto: perfume, cantidad: 1 },
    ],
  });
  localStorage.clear();
});

describe('ResumenCarrito', () => {
  test('con el carrito vacío lo dice', () => {
    useCarrito.setState({ lineas: [] });
    render(<ResumenCarrito />);
    expect(screen.getByText('Tu carrito está vacío.')).toBeInTheDocument();
  });

  test('muestra el total (precio × cantidad) con dos decimales', () => {
    render(<ResumenCarrito />);
    // 10 × 2 + 2.5 × 1 = 22.50
    expect(screen.getByText('Total: $22.50')).toBeInTheDocument();
  });

  test('muestra cada línea con su cantidad', () => {
    render(<ResumenCarrito />);
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent(/Mascara × 2/);
    expect(items[1]).toHaveTextContent(/Perfume × 1/);
  });

  test('«Quitar» dice qué producto quita y lo saca del carrito', async () => {
    const usuario = userEvent.setup();
    render(<ResumenCarrito />);

    await usuario.click(screen.getByRole('button', { name: /^quitar\s*mascara$/i }));

    expect(screen.queryByText(/Mascara × 2/)).not.toBeInTheDocument();
    expect(screen.getByText('Total: $2.50')).toBeInTheDocument();
  });

  test('«Vaciar carrito» pide confirmación antes de vaciar', async () => {
    const usuario = userEvent.setup();
    render(<ResumenCarrito />);

    await usuario.click(screen.getByRole('button', { name: 'Vaciar carrito' }));
    await usuario.click(screen.getByRole('button', { name: 'Sí, vaciar' }));

    expect(useCarrito.getState().lineas).toEqual([]);
    expect(screen.getByText('Tu carrito está vacío.')).toBeInTheDocument();
  });
});
