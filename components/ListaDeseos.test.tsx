import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { pedirDeseos, quitarDeseo } from '@/lib/apiDeseos';
import { crearProducto, renderConQuery } from '@/test/ayudas';
import { ListaDeseos } from './ListaDeseos';

vi.mock('@/lib/apiDeseos', () => ({
  pedirDeseos: vi.fn(),
  quitarDeseo: vi.fn(),
}));

const mascara = crearProducto({ id: 1, title: 'Mascara', price: 9.99 });
const perfume = crearProducto({ id: 2, title: 'Perfume', price: 50 });

beforeEach(() => {
  vi.mocked(pedirDeseos).mockReset();
  vi.mocked(quitarDeseo).mockReset();
});

describe('ListaDeseos', () => {
  test('mientras carga muestra «Cargando deseos…»', () => {
    // Una promesa que nunca termina: se queda cargando
    vi.mocked(pedirDeseos).mockReturnValue(new Promise(() => {}));
    renderConQuery(<ListaDeseos />);
    expect(screen.getByText('Cargando deseos…')).toBeInTheDocument();
  });

  test('si falla la petición muestra el error con role="alert"', async () => {
    vi.mocked(pedirDeseos).mockRejectedValue(new Error('Error 500'));
    renderConQuery(<ListaDeseos />);
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Error: Error 500',
    );
  });

  test('con la lista vacía lo dice', async () => {
    vi.mocked(pedirDeseos).mockResolvedValue([]);
    renderConQuery(<ListaDeseos />);
    expect(
      await screen.findByText('Todavía no tienes deseos.'),
    ).toBeInTheDocument();
  });

  test('muestra cada deseo con enlace al detalle y su precio', async () => {
    vi.mocked(pedirDeseos).mockResolvedValue([mascara, perfume]);
    renderConQuery(<ListaDeseos />);

    expect(
      await screen.findByRole('link', { name: 'Mascara' }),
    ).toHaveAttribute('href', '/productos/1');
    expect(screen.getByRole('link', { name: 'Perfume' })).toHaveAttribute(
      'href',
      '/productos/2',
    );
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(within(items[0]).getByText('$9.99')).toBeInTheDocument();
  });

  // \s* en los nombres: jsdom recorta el espacio inicial del texto
  // sr-only; en el navegador se lee «Quitar Mascara»
  test('cada «Quitar» dice qué producto quita (texto sr-only)', async () => {
    vi.mocked(pedirDeseos).mockResolvedValue([mascara, perfume]);
    renderConQuery(<ListaDeseos />);
    expect(
      await screen.findByRole('button', { name: /^quitar\s*mascara$/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /^quitar\s*perfume$/i }),
    ).toBeInTheDocument();
  });

  test('al quitar, el producto desaparece al instante (optimista)', async () => {
    const usuario = userEvent.setup();
    vi.mocked(pedirDeseos).mockResolvedValueOnce([mascara, perfume]);
    // El servidor tarda: nunca responde durante esta prueba
    vi.mocked(quitarDeseo).mockReturnValue(new Promise(() => {}));
    renderConQuery(<ListaDeseos />);

    await usuario.click(
      await screen.findByRole('button', { name: /^quitar\s*mascara$/i }),
    );

    // Sin esperar al servidor, ya no está
    expect(screen.queryByRole('link', { name: 'Mascara' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Perfume' })).toBeInTheDocument();
    expect(quitarDeseo).toHaveBeenCalledWith(1, expect.anything());
  });

  test('si el servidor falla, el producto vuelve y se avisa', async () => {
    const usuario = userEvent.setup();
    vi.mocked(pedirDeseos).mockResolvedValue([mascara, perfume]);
    vi.mocked(quitarDeseo).mockRejectedValue(new Error('No se pudo'));
    renderConQuery(<ListaDeseos />);

    await usuario.click(
      await screen.findByRole('button', { name: /^quitar\s*mascara$/i }),
    );

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudo quitar: volvió a la lista.',
    );
    expect(
      await screen.findByRole('link', { name: 'Mascara' }),
    ).toBeInTheDocument();
  });

  test('al terminar vuelve a pedir la lista real (onSettled)', async () => {
    const usuario = userEvent.setup();
    vi.mocked(pedirDeseos)
      .mockResolvedValueOnce([mascara, perfume])
      .mockResolvedValue([perfume]);
    vi.mocked(quitarDeseo).mockResolvedValue(undefined);
    renderConQuery(<ListaDeseos />);

    await usuario.click(
      await screen.findByRole('button', { name: /^quitar\s*mascara$/i }),
    );

    await vi.waitFor(() => expect(pedirDeseos).toHaveBeenCalledTimes(2));
    expect(screen.queryByRole('link', { name: 'Mascara' })).not.toBeInTheDocument();
  });
});
