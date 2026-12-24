import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test } from '@jest/globals';
import { useCarrito } from '@/stores/carrito';
import { crearProducto, renderConQuery } from '@/test/ayudas';
import { ResumenCarrito } from './ResumenCarrito';

const mascara = crearProducto({ id: 1, title: 'Mascara', price: 10 });
const perfume = crearProducto({ id: 2, title: 'Perfume', price: 2.5, stock: 2 });

// La tarjeta (listitem) de un producto, buscada por su nombre
function lineaDe(nombre: string) {
  return screen
    .getAllByRole('listitem')
    .find((li) => within(li).queryByRole('heading', { name: nombre }))!;
}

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
    renderConQuery(<ResumenCarrito />);
    expect(screen.getByText('Tu carrito está vacío.')).toBeInTheDocument();
  });

  test('muestra el total (precio × cantidad) con dos decimales', () => {
    renderConQuery(<ResumenCarrito />);
    // 10 × 2 + 2.5 × 1 = 22.50
    expect(screen.getByRole('status')).toHaveTextContent('Total: $22.50');
  });

  test('muestra cada línea con su cantidad', () => {
    renderConQuery(<ResumenCarrito />);
    const items = screen.getAllByRole('listitem');
    // En orden, con su cantidad (el lector oye «Cantidad: 2»)
    expect(items[0]).toHaveTextContent(/Mascara.*Cantidad: 2/);
    expect(items[1]).toHaveTextContent(/Perfume.*Cantidad: 1/);
  });

  test('«Quitar» dice qué producto quita y lo saca del carrito', async () => {
    const usuario = userEvent.setup();
    renderConQuery(<ResumenCarrito />);

    await usuario.click(screen.getByRole('button', { name: /^quitar\s*mascara$/i }));

    expect(screen.queryByRole('heading', { name: 'Mascara' })).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Total: $2.50');
  });

  test('«Vaciar carrito» pide confirmación antes de vaciar', async () => {
    const usuario = userEvent.setup();
    renderConQuery(<ResumenCarrito />);

    await usuario.click(screen.getByRole('button', { name: 'Vaciar carrito' }));
    await usuario.click(await screen.findByRole('button', { name: 'Sí, vaciar' }));

    expect(useCarrito.getState().lineas).toEqual([]);
    expect(screen.getByText('Tu carrito está vacío.')).toBeInTheDocument();
  });

  // Clase 7: el diseño nuevo (tarjetas y panel de resumen)
  describe('diseño', () => {
    test('vacío: invita a ver los productos', () => {
      useCarrito.setState({ lineas: [] });
      renderConQuery(<ResumenCarrito />);
      expect(screen.getByRole('link', { name: 'Ver los productos' })).toHaveAttribute(
        'href',
        '/productos',
      );
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    test('cada línea muestra foto, enlace al detalle, precio y subtotal', () => {
      renderConQuery(<ResumenCarrito />);
      const linea = lineaDe('Mascara');
      expect(within(linea).getByRole('img', { name: 'Mascara' })).toBeInTheDocument();
      expect(within(linea).getByRole('link', { name: 'Mascara' })).toHaveAttribute(
        'href',
        '/productos/1',
      );
      expect(linea).toHaveTextContent('$10.00 c/u');
      expect(linea).toHaveTextContent('Subtotal: $20.00');
    });

    test('el resumen cuenta unidades (no líneas)', () => {
      renderConQuery(<ResumenCarrito />);
      const resumen = screen.getByRole('region', { name: 'Resumen' });
      expect(resumen).toHaveTextContent('3 unidades');
    });

    test('el total también se muestra en pesos (tasa falsa de MSW: 4000)', async () => {
      renderConQuery(<ResumenCarrito />);
      // 22.5 × 4000 = 90.000
      expect(await screen.findByText(/≈ \$90\.000 COP/)).toBeInTheDocument();
    });

    test('al llegar al stock lo dice con texto, no solo con el botón gris', async () => {
      const usuario = userEvent.setup();
      renderConQuery(<ResumenCarrito />);
      expect(screen.queryByText('No hay más en stock')).not.toBeInTheDocument();

      await usuario.click(screen.getByRole('button', { name: 'Una unidad más de Perfume' }));

      expect(within(lineaDe('Perfume')).getByText('No hay más en stock')).toBeInTheDocument();
    });
  });

  // Clase 7: cambiar de a una unidad
  describe('botones − y +', () => {
    test('+ suma una unidad y el total cambia', async () => {
      const usuario = userEvent.setup();
      renderConQuery(<ResumenCarrito />);

      await usuario.click(screen.getByRole('button', { name: 'Una unidad más de Perfume' }));

      expect(lineaDe('Perfume')).toHaveTextContent('Cantidad: 2');
      expect(screen.getByRole('status')).toHaveTextContent('Total: $25.00');
    });

    test('+ queda aria-disabled al llegar al stock y no suma más', async () => {
      const usuario = userEvent.setup();
      renderConQuery(<ResumenCarrito />);
      const mas = screen.getByRole('button', { name: 'Una unidad más de Perfume' });

      await usuario.click(mas); // 2 de 2
      expect(mas).toHaveAttribute('aria-disabled', 'true');
      // aria-disabled (no disabled): el foco sigue en el botón
      expect(mas).toHaveFocus();

      await usuario.click(mas);
      expect(lineaDe('Perfume')).toHaveTextContent('Cantidad: 2');
    });

    test('− resta una unidad', async () => {
      const usuario = userEvent.setup();
      renderConQuery(<ResumenCarrito />);

      await usuario.click(screen.getByRole('button', { name: 'Una unidad menos de Mascara' }));

      expect(lineaDe('Mascara')).toHaveTextContent('Cantidad: 1');
      expect(screen.getByRole('status')).toHaveTextContent('Total: $12.50');
    });
  });

  // Clase 7: accesibilidad del resumen
  describe('anuncios y foco', () => {
    test('el total está en una zona role="status" (el lector lo anuncia)', () => {
      renderConQuery(<ResumenCarrito />);
      expect(screen.getByRole('status')).toHaveTextContent('Total: $22.50');
    });

    test('la zona role="status" es la misma al vaciarse el carrito', async () => {
      const usuario = userEvent.setup();
      renderConQuery(<ResumenCarrito />);
      const estado = screen.getByRole('status');

      await usuario.click(screen.getByRole('button', { name: /^quitar\s*mascara$/i }));
      await usuario.click(screen.getByRole('button', { name: /^quitar\s*perfume$/i }));

      // Si apareciera una zona nueva, el lector no la anunciaría
      expect(screen.getByRole('status')).toBe(estado);
      expect(estado).toHaveTextContent('Tu carrito está vacío.');
    });

    test('al quitar una línea, el foco va a la lista', async () => {
      const usuario = userEvent.setup();
      renderConQuery(<ResumenCarrito />);

      await usuario.click(screen.getByRole('button', { name: /^quitar\s*mascara$/i }));

      expect(screen.getByRole('list', { name: 'Productos del carrito' })).toHaveFocus();
    });

    test('al quitar la última línea con −, el foco va al mensaje de vacío', async () => {
      const usuario = userEvent.setup();
      useCarrito.setState({ lineas: [{ producto: perfume, cantidad: 1 }] });
      renderConQuery(<ResumenCarrito />);

      await usuario.click(screen.getByRole('button', { name: 'Una unidad menos de Perfume' }));

      expect(screen.getByRole('status')).toHaveTextContent('Tu carrito está vacío.');
      expect(screen.getByRole('status')).toHaveFocus();
    });

    test('al vaciar, el foco queda en el mensaje (el diálogo no lo manda a <body>)', async () => {
      const usuario = userEvent.setup();
      renderConQuery(<ResumenCarrito />);

      await usuario.click(screen.getByRole('button', { name: 'Vaciar carrito' }));
      await usuario.click(await screen.findByRole('button', { name: 'Sí, vaciar' }));

      // Radix intenta devolver el foco al botón que abrió el
      // diálogo (en un setTimeout). Ese botón ya no está en la
      // página, así que no puede: esperamos y comprobamos que el
      // foco sigue en el mensaje
      await waitFor(() => expect(screen.getByRole('status')).toHaveFocus());
      await new Promise((r) => setTimeout(r, 10));
      expect(screen.getByRole('status')).toHaveFocus();
    });

    test('al cancelar, el foco vuelve al botón «Vaciar carrito»', async () => {
      const usuario = userEvent.setup();
      renderConQuery(<ResumenCarrito />);
      const vaciar = screen.getByRole('button', { name: 'Vaciar carrito' });

      await usuario.click(vaciar);
      await usuario.click(await screen.findByRole('button', { name: 'Cancelar' }));

      await waitFor(() => expect(vaciar).toHaveFocus());
    });
  });
});
