// Se ejecuta antes de cada archivo de pruebas (setupFilesAfterEnv
// en jest.config.mjs).
// jest-dom agrega comparaciones legibles para el DOM:
// toBeInTheDocument, toBeDisabled, toHaveAttribute…
// (/jest-globals: para las pruebas que importan expect de
// '@jest/globals', como todas las de este proyecto)
import '@testing-library/jest-dom/jest-globals';
import { afterAll, afterEach, beforeAll } from '@jest/globals';
import { cleanup } from '@testing-library/react';
import { servidor } from './test/servidor';

// Clase 7: la API falsa de MSW se enciende una vez por archivo.
// onUnhandledFrame: 'error' hace fallar la prueba si algo
// intenta llamar a una ruta sin manejador (o a internet)
beforeAll(() => servidor.listen({ onUnhandledFrame: 'error' }));

// Desmonta lo que pintó cada prueba: la siguiente empieza
// con el documento vacío y no ve botones de la anterior.
// resetHandlers quita los servidor.use(...) de esa prueba
afterEach(() => {
  cleanup();
  servidor.resetHandlers();
});

afterAll(() => servidor.close());
