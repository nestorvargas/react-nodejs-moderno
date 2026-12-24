import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test } from '@jest/globals';
import { agregarDeseo, pedirDeseos } from '@/lib/apiDeseos';
import { crearProducto, renderConQuery } from '@/test/ayudas';
import { BotonDeseo } from './BotonDeseo';

// Se simula lib/apiDeseos: así controlamos qué "responde el
// servidor" sin tocar fetch ni la red
jest.mock('@/lib/apiDeseos', () => ({
  pedirDeseos: jest.fn(),
  agregarDeseo: jest.fn(),
}));

const mascara = crearProducto({ id: 1, title: 'Mascara' });

beforeEach(() => {
  jest.mocked(pedirDeseos).mockReset();
  jest.mocked(agregarDeseo).mockReset();
});

describe('BotonDeseo', () => {
  test('si no está en la lista dice «A deseos» y el nombre del producto', async () => {
    jest.mocked(pedirDeseos).mockResolvedValue([]);
    renderConQuery(<BotonDeseo id={1} nombre="Mascara" />);

    // El corazón tiene aria-hidden: no forma parte del nombre
    const boton = await screen.findByRole('button', {
      name: /^a deseos\s*:\s*mascara$/i,
    });
    expect(boton).toBeEnabled();
  });

  test('si ya está en la lista dice «En deseos» y queda desactivado', async () => {
    jest.mocked(pedirDeseos).mockResolvedValue([mascara]);
    renderConQuery(<BotonDeseo id={1} nombre="Mascara" />);

    expect(
      await screen.findByRole('button', { name: /en deseos/i }),
    ).toBeDisabled();
  });

  test('al hacer clic muestra «Guardando…» y luego «En deseos»', async () => {
    const usuario = userEvent.setup();
    // Primera vez: lista vacía. Después de guardar: con el producto
    jest.mocked(pedirDeseos)
      .mockResolvedValueOnce([])
      .mockResolvedValue([mascara]);

    // Una promesa que resolvemos a mano: así alcanzamos a ver el
    // estado intermedio «Guardando…»
    let terminarGuardado!: (p: typeof mascara) => void;
    jest.mocked(agregarDeseo).mockImplementation(
      () => new Promise((r) => (terminarGuardado = r)),
    );

    renderConQuery(<BotonDeseo id={1} nombre="Mascara" />);
    await usuario.click(await screen.findByRole('button', { name: /a deseos/i }));

    expect(screen.getByRole('button', { name: /guardando/i })).toBeDisabled();
    // La mutación recibe (id, contexto de TanStack Query). Los tipos
    // de Jest solo aceptan en toHaveBeenCalledWith los argumentos que
    // declara la función (uno), así que se mira la llamada completa
    expect(jest.mocked(agregarDeseo).mock.calls[0]).toEqual([1, expect.anything()]);

    terminarGuardado(mascara);
    expect(
      await screen.findByRole('button', { name: /en deseos/i }),
    ).toBeDisabled();
    // onSuccess invalidó ['deseos']: la lista se pidió otra vez
    expect(pedirDeseos).toHaveBeenCalledTimes(2);
  });
});
