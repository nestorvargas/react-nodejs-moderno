import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from '@jest/globals';
import { LimiteError } from './LimiteError';

// Un componente que falla al pintarse, a propósito
function Roto(): never {
  throw new Error('Falló al pintar');
}

// React y MensajeError escriben el error en la consola: se calla
beforeEach(() => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  jest.restoreAllMocks();
});

describe('LimiteError (catchError de next/error)', () => {
  test('sin errores pinta a sus hijos tal cual', () => {
    render(
      <LimiteError seccion="el buscador">
        <p>Todo bien</p>
      </LimiteError>,
    );
    expect(screen.getByText('Todo bien')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  test('si un hijo falla, muestra el aviso y el resto de la página sigue', () => {
    render(
      <>
        <h2>Buscar productos</h2>
        <LimiteError seccion="el buscador">
          <Roto />
        </LimiteError>
      </>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent(
      'No pudimos mostrar el buscador',
    );
    // Lo que está fuera del límite no se pierde
    expect(screen.getByRole('heading', { name: 'Buscar productos' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Reintentar' })).toBeInTheDocument();
  });

  test('un límite solo atrapa lo que envuelve: el hermano sigue visible', () => {
    render(
      <>
        <LimiteError seccion="tu carrito">
          <Roto />
        </LimiteError>
        <LimiteError seccion="tu lista de deseos">
          <p>Deseos en orden</p>
        </LimiteError>
      </>,
    );
    expect(screen.getAllByRole('alert')).toHaveLength(1);
    expect(screen.getByText('Deseos en orden')).toBeInTheDocument();
  });
});
