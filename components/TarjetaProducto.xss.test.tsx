import { screen } from '@testing-library/react';
import { describe, expect, test } from '@jest/globals';
import { crearProducto, renderConQuery } from '@/test/ayudas';
import { TarjetaProducto } from './TarjetaProducto';

// Clase 7: seguridad. ¿Qué pasa si una API (o un usuario) manda
// HTML con un script escondido en el título de un producto?
jest.mock('@/lib/api', () => ({ pedirTasa: jest.fn() }));
jest.mock('@/lib/apiDeseos', () => ({
  pedirDeseos: jest.fn(),
  agregarDeseo: jest.fn(),
}));

const ataque = '<img src=x onerror="alert(1)">';

describe('TarjetaProducto contra XSS', () => {
  test('muestra el HTML como texto, no lo ejecuta', () => {
    const { container } = renderConQuery(
      <TarjetaProducto
        producto={crearProducto({ title: ataque })}
      />,
    );
    // React escapa lo que va entre llaves: se ve como texto
    expect(
      screen.getByRole('link', { name: ataque }),
    ).toBeInTheDocument();
    // …y no aparece ninguna <img src="x"> en el documento
    expect(container.querySelector('img[src="x"]')).toBeNull();
  });
});
