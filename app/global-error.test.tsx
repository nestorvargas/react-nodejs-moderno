/** @jest-environment node */
import { renderToString } from 'react-dom/server';
import { describe, expect, test } from '@jest/globals';
import ErrorGlobal from './global-error';

// global-error.tsx pinta su propio <html>: en jsdom no se puede
// meter dentro del documento de la prueba. Se pinta a texto (HTML)
// en Node, como lo haría el servidor.
describe('app/global-error.tsx', () => {
  test('trae su propio <html lang="es"> y el mensaje de error', () => {
    const html = renderToString(
      <ErrorGlobal error={new Error('x')} retry={() => {}} />,
    );
    expect(html).toContain('<html lang="es">');
    expect(html).toContain('La tienda no pudo cargar');
    expect(html).toContain('role="alert"');
    expect(html).toContain('<title>Error · Mi tienda</title>');
  });
});
