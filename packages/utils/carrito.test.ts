import { describe, expect, test } from '@jest/globals';
import { crearProducto } from '@/test/ayudas';
import { cantidadDe, lineasValidas, totalDe, unidadesDe } from './carrito.ts';

// Funciones puras del carrito: sin store, sin DOM, sin localStorage.

const mascara = crearProducto({ id: 1, title: 'Mascara', price: 10, stock: 5 });
const perfume = crearProducto({ id: 2, title: 'Perfume', price: 2.5, stock: 3 });
const lineas = [
  { producto: mascara, cantidad: 2 },
  { producto: perfume, cantidad: 1 },
];

describe('totalDe', () => {
  test('suma precio × cantidad de cada línea', () => {
    expect(totalDe(lineas)).toBe(22.5);
  });

  test('un carrito vacío vale 0', () => {
    expect(totalDe([])).toBe(0);
  });
});

describe('unidadesDe', () => {
  test('suma las cantidades, no las líneas', () => {
    expect(unidadesDe(lineas)).toBe(3);
    expect(unidadesDe([])).toBe(0);
  });
});

describe('cantidadDe', () => {
  test('dice cuántas unidades de ese producto hay', () => {
    expect(cantidadDe(lineas, 1)).toBe(2);
  });

  test('un producto que no está tiene 0', () => {
    expect(cantidadDe(lineas, 999)).toBe(0);
  });
});

describe('lineasValidas (lo leído de localStorage)', () => {
  test('deja pasar un carrito válido tal cual', () => {
    expect(lineasValidas(lineas)).toEqual(lineas);
  });

  test.each([
    ['undefined', undefined],
    ['null', null],
    ['un texto', 'carrito'],
    ['un objeto', { lineas: [] }],
  ])('si no es una lista (%s) devuelve el carrito vacío', (_, dato) => {
    expect(lineasValidas(dato)).toEqual([]);
  });

  test('descarta solo las líneas inválidas y conserva las demás', () => {
    const guardado = [
      { producto: mascara, cantidad: 2 },
      { producto: { id: 3 }, cantidad: 1 }, // producto incompleto
      { producto: perfume, cantidad: 0 }, // cantidad no positiva
      { producto: perfume, cantidad: 1.5 }, // cantidad no entera
      { producto: { ...perfume, price: 'gratis' }, cantidad: 1 },
      null,
    ];
    expect(lineasValidas(guardado)).toEqual([{ producto: mascara, cantidad: 2 }]);
  });

  test('ninguna línea pasa del stock del producto', () => {
    expect(lineasValidas([{ producto: perfume, cantidad: 10 }])).toEqual([
      { producto: perfume, cantidad: 3 },
    ]);
  });

  test('un producto que se quedó sin stock sale del carrito', () => {
    const agotado = crearProducto({ id: 4, stock: 0 });
    expect(lineasValidas([{ producto: agotado, cantidad: 2 }])).toEqual([]);
  });
});
