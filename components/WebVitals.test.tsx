import { render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from '@jest/globals';
import { useReportWebVitals } from 'next/web-vitals';
import { WebVitals } from './WebVitals';

// useReportWebVitals solo mide en un navegador de verdad. Aquí lo
// simulamos y nos quedamos con la función que le pasa WebVitals,
// para llamarla con métricas inventadas
jest.mock('next/web-vitals', () => ({ useReportWebVitals: jest.fn() }));

type Reportar = (metrica: { name: string; value: number; rating: string }) => void;

// Pinta WebVitals y devuelve la función que registró
function pintarYTomarReporte(): Reportar {
  render(<WebVitals />);
  return jest.mocked(useReportWebVitals).mock.calls[0][0] as unknown as Reportar;
}

let consola: ReturnType<typeof jest.spyOn>;

beforeEach(() => {
  jest.mocked(useReportWebVitals).mockReset();
  // console.log se espía (y se calla en la terminal)
  consola = jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('WebVitals', () => {
  test('no pinta nada en la página', () => {
    const { container } = render(<WebVitals />);
    expect(container).toBeEmptyDOMElement();
  });

  test('se registra una sola vez con useReportWebVitals', () => {
    render(<WebVitals />);
    expect(useReportWebVitals).toHaveBeenCalledTimes(1);
  });

  test('LCP e INP se muestran en milisegundos, redondeados', () => {
    const reportar = pintarYTomarReporte();
    reportar({ name: 'LCP', value: 1234.56, rating: 'good' });
    reportar({ name: 'INP', value: 87.4, rating: 'good' });
    expect(consola).toHaveBeenCalledWith('[Web Vitals] LCP: 1235 ms (good)');
    expect(consola).toHaveBeenCalledWith('[Web Vitals] INP: 87 ms (good)');
  });

  test('CLS no tiene unidad: se muestra con 3 decimales', () => {
    const reportar = pintarYTomarReporte();
    reportar({ name: 'CLS', value: 0.12345, rating: 'needs-improvement' });
    expect(consola).toHaveBeenCalledWith(
      '[Web Vitals] CLS: 0.123 (needs-improvement)',
    );
  });
});
