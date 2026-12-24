import { render, screen } from '@testing-library/react';
import { describe, expect, test } from '@jest/globals';
import { Pagina } from './Pagina';

describe('Pagina', () => {
  test('pinta su contenido', () => {
    render(<Pagina><p>Hola</p></Pagina>);
    expect(screen.getByText('Hola')).toBeInTheDocument();
  });

  test('ya no es <main> (el <main> lo pone el layout)', () => {
    render(<Pagina><p>Hola</p></Pagina>);
    expect(screen.queryByRole('main')).not.toBeInTheDocument();
  });
});
