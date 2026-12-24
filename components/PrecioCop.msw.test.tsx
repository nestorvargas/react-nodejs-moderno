import { screen, waitFor } from '@testing-library/react';
import { HttpResponse, http } from 'msw';
import { describe, expect, test } from '@jest/globals';
import { renderConQuery } from '@/test/ayudas';
import { servidor } from '@/test/servidor';
import { PrecioCop } from './PrecioCop';

// PrecioCop.test.tsx simula el módulo @/lib/api con jest.mock.
// Aquí no se simula nada de la app: corren PrecioCop, pedirTasa
// y la validación con Zod. Solo la red es falsa (MSW).
describe('PrecioCop con la red simulada (MSW)', () => {
  test('pide /api/cambio y muestra los pesos', async () => {
    renderConQuery(<PrecioCop usd={9.99} />);
    // findBy espera a que llegue la respuesta (hasta 1 s)
    expect(
      await screen.findByText('Precio Colombia ≈ $39.960 COP'),
    ).toBeInTheDocument();
  });

  test('con una respuesta inválida no pinta nada', async () => {
    // Solo en esta prueba: la tasa llega como texto.
    // Zod la rechaza en pedirTasa y PrecioCop no pinta nada
    let pedidos = 0;
    servidor.use(
      http.get('/api/cambio', () => {
        pedidos++;
        return HttpResponse.json({
          moneda: 'COP',
          tasa: '4000',
        });
      }),
    );
    const { container } = renderConQuery(
      <PrecioCop usd={10} />,
    );
    // retry: 1 → dos pedidos; el reintento espera ~1 s.
    // waitFor repite la comprobación hasta que pasa (o hasta 3 s)
    await waitFor(() => expect(pedidos).toBe(2), { timeout: 3000 });
    expect(container).toBeEmptyDOMElement();
  });
});
