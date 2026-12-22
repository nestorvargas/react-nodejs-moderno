// Se ejecuta antes de cada archivo de pruebas.
// jest-dom agrega comparaciones legibles para el DOM:
// toBeInTheDocument, toBeDisabled, toHaveAttribute…
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Desmonta lo que pintó cada prueba: la siguiente empieza con el
// documento vacío y no encuentra botones de la anterior
afterEach(() => {
  cleanup();
});
