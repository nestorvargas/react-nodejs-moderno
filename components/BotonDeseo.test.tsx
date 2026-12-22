import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { agregarDeseo, pedirDeseos } from '@/lib/apiDeseos';
import { crearProducto, renderConQuery } from '@/test/ayudas';
import { BotonDeseo } from './BotonDeseo';

// Se simula lib/apiDeseos: así controlamos qué "responde el
// servidor" sin tocar fetch ni la red
vi.mock('@/lib/apiDeseos', () => ({
  pedirDeseos: vi.fn(),
  agregarDeseo: vi.fn(),
}));

const mascara = crearProducto({ id: 1, title: 'Mascara' });

beforeEach(() => {
  vi.mocked(pedirDeseos).mockReset();
  vi.mocked(agregarDeseo).mockReset();
});

describe('BotonDeseo', () => {
  test('si no está en la lista dice «A deseos» y el nombre del producto', async () => {
    vi.mocked(pedirDeseos).mockResolvedValue([]);
    renderConQuery(<BotonDeseo id={1} nombre="Mascara" />);

    // El corazón tiene aria-hidden: no forma parte del nombre
    const boton = await screen.findByRole('button', {
      name: /^a deseos\s*:\s*mascara$/i,
    });
    expect(boton).toBeEnabled();
  });

  test('si ya está en la lista dice «En deseos» y queda desactivado', async () => {
    vi.mocked(pedirDeseos).mockResolvedValue([mascara]);
    renderConQuery(<BotonDeseo id={1} nombre="Mascara" />);

    expect(
      await screen.findByRole('button', { name: /en deseos/i }),
    ).toBeDisabled();
  });

  test('al hacer clic muestra «Guardando…» y luego «En deseos»', async () => {
    const usuario = userEvent.setup();
    // Primera vez: lista vacía. Después de guardar: con el producto
    vi.mocked(pedirDeseos)
      .mockResolvedValueOnce([])
      .mockResolvedValue([mascara]);

    // Una promesa que resolvemos a mano: así alcanzamos a ver el
    // estado intermedio «Guardando…»
    let terminarGuardado!: (p: typeof mascara) => void;
    vi.mocked(agregarDeseo).mockImplementation(
      () => new Promise((r) => (terminarGuardado = r)),
    );

    renderConQuery(<BotonDeseo id={1} nombre="Mascara" />);
    await usuario.click(await screen.findByRole('button', { name: /a deseos/i }));

    expect(screen.getByRole('button', { name: /guardando/i })).toBeDisabled();
    expect(agregarDeseo).toHaveBeenCalledWith(1, expect.anything());

    terminarGuardado(mascara);
    expect(
      await screen.findByRole('button', { name: /en deseos/i }),
    ).toBeDisabled();
    // onSuccess invalidó ['deseos']: la lista se pidió otra vez
    expect(pedirDeseos).toHaveBeenCalledTimes(2);
  });
});
