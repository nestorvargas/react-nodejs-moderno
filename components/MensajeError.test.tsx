import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, test } from '@jest/globals';
import { MensajeError } from './MensajeError';

// console.error se espía en todas: el componente lo llama a propósito
beforeEach(() => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  jest.restoreAllMocks();
});

const base = {
  titulo: 'Algo salió mal',
  descripcion: 'Inténtalo de nuevo.',
  retry: () => {},
};

describe('MensajeError', () => {
  test('avisa con role="alert" y registra el error en la consola', () => {
    const error = new Error('La API respondió 500');
    render(<MensajeError {...base} error={error} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Algo salió mal');
    expect(console.error).toHaveBeenCalledWith(error);
  });

  test('«Reintentar» llama a retry', async () => {
    const retry = jest.fn();
    render(<MensajeError {...base} error={new Error('x')} retry={retry} />);

    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(retry).toHaveBeenCalledTimes(1);
  });

  test('nivel página: título h2 y enlace para volver al inicio', () => {
    render(<MensajeError {...base} error={new Error('x')} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Algo salió mal' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/');
  });

  test('nivel sección: título h3 y sin enlace al inicio', () => {
    render(<MensajeError {...base} nivel="seccion" error={new Error('x')} />);
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  test('muestra el digest de un error del servidor', () => {
    // Así llegan los errores de Server Components en producción
    const error = Object.assign(new Error('An error occurred'), { digest: '1234567' });
    render(<MensajeError {...base} error={error} />);
    expect(screen.getByText('1234567')).toBeInTheDocument();
  });

  test('fuera de desarrollo NO muestra el mensaje real del error', () => {
    // Jest corre con NODE_ENV=test: igual que en producción, el
    // mensaje (que podría tener datos privados) no se pinta
    render(<MensajeError {...base} error={new Error('clave=secreta')} />);
    expect(screen.queryByText(/clave=secreta/)).not.toBeInTheDocument();
  });

  test('acepta algo que no es un Error (throw de un texto)', () => {
    render(<MensajeError {...base} error="algo raro" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });
});
