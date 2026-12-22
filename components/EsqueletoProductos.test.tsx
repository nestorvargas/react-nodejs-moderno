import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { EsqueletoProductos } from './EsqueletoProductos';

describe('EsqueletoProductos', () => {
  test('anuncia «Cargando productos…» con role="status"', () => {
    render(<EsqueletoProductos />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando productos…');
  });
});
