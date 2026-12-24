import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test } from '@jest/globals';
import { crearBuscadorFalso, crearDeseosFalsos } from '@/mocks/manejadores';
import { renderConQuery } from '@/test/ayudas';
import { servidor } from '@/test/servidor';
import { BuscadorEnVivo } from './BuscadorEnVivo';

// BuscadorEnVivo.test.tsx simula el módulo @/lib/api con jest.mock.
// Aquí no se simula nada de la app: corren BuscadorEnVivo,
// pedirProductos, la validación con Zod y las tarjetas. Solo la
// red es falsa: la API falsa de mocks/ (la misma de Storybook).

beforeEach(() => {
  // Las tarjetas traen el botón «A deseos», que pide /api/deseos.
  // (resetHandlers de jest.setup.ts los quita después de cada prueba)
  servidor.use(...crearDeseosFalsos());
});

describe('BuscadorEnVivo con la API falsa (MSW)', () => {
  test('sin texto muestra los 12 productos del catálogo falso', async () => {
    renderConQuery(<BuscadorEnVivo />);
    expect(await screen.findByRole('status')).toHaveTextContent(
      'Resultados de la búsqueda: 12',
    );
  });

  test('al escribir, la API falsa filtra como la de verdad', async () => {
    const usuario = userEvent.setup();
    renderConQuery(<BuscadorEnVivo />);
    await screen.findByText(/Resultados de la búsqueda: 12/);

    await usuario.type(screen.getByRole('searchbox'), 'annibale');

    expect(await screen.findByText(/Resultados de la búsqueda: 2\b/)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Annibale Colombo Bed' }),
    ).toBeInTheDocument();
  });

  test('si la API falla, lo dice con role="alert"', async () => {
    servidor.use(crearBuscadorFalso({ fallar: true, demora: 0 }));
    renderConQuery(<BuscadorEnVivo />);
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Error: Error al obtener los productos',
    );
  });
});
