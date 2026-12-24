import { render, screen } from '@testing-library/react';
import { describe, expect, test } from '@jest/globals';
import { EtiquetaOferta } from './EtiquetaOferta';

// Solo el contenido: los estilos (Sass) se revisan en Storybook
describe('EtiquetaOferta', () => {
  test.each([5, 15, 12.5])('muestra «%s% OFF»', (porcentaje) => {
    render(<EtiquetaOferta porcentaje={porcentaje} />);
    expect(screen.getByText(`${porcentaje}% OFF`)).toBeInTheDocument();
  });
});
