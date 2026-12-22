import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { pedirTasa } from '@/lib/api';
import { renderConQuery } from '@/test/ayudas';
import { PrecioCop } from './PrecioCop';

vi.mock('@/lib/api', () => ({ pedirTasa: vi.fn() }));

const tasa = { moneda: 'COP', tasa: 4000, fecha: 'Mon, 21 Dec 2026' };

beforeEach(() => {
  vi.mocked(pedirTasa).mockReset();
});

describe('PrecioCop', () => {
  test('muestra el precio en pesos, redondeado y con separador de miles', async () => {
    vi.mocked(pedirTasa).mockResolvedValue(tasa);
    renderConQuery(<PrecioCop usd={9.99} />);
    // 9.99 × 4000 = 39 960. El separador de es-CO es un punto
    expect(
      await screen.findByText(/Precio Colombia ≈ \$39\.960 COP/),
    ).toBeInTheDocument();
    expect(pedirTasa).toHaveBeenCalledWith('COP');
  });

  test('mientras carga no muestra nada', () => {
    vi.mocked(pedirTasa).mockReturnValue(new Promise(() => {}));
    const { container } = renderConQuery(<PrecioCop usd={10} />);
    expect(container).toBeEmptyDOMElement();
  });

  test('varias tarjetas comparten UNA sola petición', async () => {
    vi.mocked(pedirTasa).mockResolvedValue(tasa);
    renderConQuery(
      <>
        <PrecioCop usd={1} />
        <PrecioCop usd={2} />
        <PrecioCop usd={3} />
      </>,
    );
    expect(await screen.findAllByText(/Precio Colombia/)).toHaveLength(3);
    expect(pedirTasa).toHaveBeenCalledTimes(1);
  });

  test('si falla, reintenta una vez y no muestra nada', async () => {
    vi.mocked(pedirTasa).mockRejectedValue(new Error('sin red'));
    const { container } = renderConQuery(<PrecioCop usd={10} />);
    // retry: 1 en el componente (gana a retry: false del cliente).
    // El reintento espera ~1 s: por eso el timeout más largo
    await vi.waitFor(() => expect(pedirTasa).toHaveBeenCalledTimes(2), {
      timeout: 3000,
    });
    expect(container).toBeEmptyDOMElement();
  });
});
