// Clase 7: una API falsa para las pruebas, con MSW.
// MSW atrapa los fetch y responde con estos datos: tu código
// hace la petición de verdad, pero nunca sale a internet.
import { HttpResponse, http } from 'msw';
import { setupServer } from 'msw/node';
import { crearBuscadorFalso } from '@/mocks/manejadores';

// La tasa que devolvería GET /api/cambio
export const tasaFalsa = {
  moneda: 'COP',
  tasa: 4000,
  fecha: 'Mon, 21 Dec 2026',
};

// Los "manejadores": qué responder a cada ruta.
// '/api/cambio' es relativa: MSW la compara con la URL de la
// página de prueba (jsdom: http://localhost:3000)
export const servidor = setupServer(
  http.get('/api/cambio', () => HttpResponse.json(tasaFalsa)),
  // Clase 7: el buscador falso (mocks/manejadores.ts), sin espera
  // para que las pruebas vayan rápido
  crearBuscadorFalso({ demora: 0 }),
);
