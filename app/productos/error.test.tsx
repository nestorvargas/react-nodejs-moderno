import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, test } from '@jest/globals';
import ErrorProductos from './error';

afterEach(() => {
  jest.restoreAllMocks();
});

describe('error.tsx de /productos', () => {
  test('avisa con role="alert" y registra el error', () => {
    // spyOn espía console.error (y lo calla en la terminal)
    const consola = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    const error = new Error('La API respondió 500');
    render(<ErrorProductos error={error} retry={jest.fn()} />);

    expect(screen.getByRole('alert')).toHaveTextContent(
      'No pudimos cargar los productos',
    );
    expect(consola).toHaveBeenCalledWith(error);
  });

  test('«Reintentar» llama a retry', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    const retry = jest.fn();
    render(
      <ErrorProductos error={new Error('x')} retry={retry} />,
    );

    await userEvent.click(
      screen.getByRole('button', { name: 'Reintentar' }),
    );
    expect(retry).toHaveBeenCalledTimes(1);
  });
});
