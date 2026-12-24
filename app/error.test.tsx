import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test } from '@jest/globals';
import ErrorPagina from './error';

afterEach(() => {
  jest.restoreAllMocks();
});

describe('app/error.tsx (todas las páginas sin uno propio)', () => {
  test('muestra un mensaje general con role="alert" y «Reintentar»', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    render(<ErrorPagina error={new Error('x')} retry={jest.fn()} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Algo salió mal');
    expect(screen.getByRole('button', { name: 'Reintentar' })).toBeInTheDocument();
  });
});
