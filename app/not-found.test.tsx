import { render, screen } from '@testing-library/react';
import { describe, expect, test } from '@jest/globals';
import NoEncontrada, { metadata } from './not-found';

describe('app/not-found.tsx (404 de toda la tienda)', () => {
  test('lo dice en español y lleva al catálogo', () => {
    render(<NoEncontrada />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Esta página no existe' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver los productos' })).toHaveAttribute(
      'href',
      '/productos',
    );
    expect(metadata.title).toBe('Página no encontrada · Mi tienda');
  });
});
