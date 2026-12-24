import { describe, expect, test } from '@jest/globals';
import { esGranOferta, formatearCop } from './precios';

// describe agrupa; test es una prueba; expect compara lo que
// salió con lo que esperabas
describe('formatearCop', () => {
  test('multiplica por la tasa y redondea', () => {
    expect(formatearCop(9.99, 4000)).toBe('39.960');
  });

  test('usa punto como separador de miles (es-CO)', () => {
    expect(formatearCop(1000, 4000)).toBe('4.000.000');
  });

  test('cero dólares son cero pesos', () => {
    expect(formatearCop(0, 4000)).toBe('0');
  });
});

describe('esGranOferta', () => {
  // test.each: la misma prueba con varios datos
  test.each([
    [5, false],
    [10, false], // el límite: 10 % todavía no es oferta
    [10.5, true],
    [50, true],
  // «por ciento» en vez de %%: con Vitest 5 el %% se comía uno de
  // los datos y el nombre salía corrido («… devuelve undefined»)
  ])('con %s por ciento de descuento devuelve %s', (d, esperado) => {
    expect(esGranOferta(d)).toBe(esperado);
  });
});
