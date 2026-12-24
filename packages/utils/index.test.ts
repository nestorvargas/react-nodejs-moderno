import { describe, expect, test } from '@jest/globals';
import { crearProducto } from '@/test/ayudas';
import {
  ProductoSchema,
  RespuestaProductosSchema,
  TODAS,
  categoriasDe,
  filtrarProductos,
} from './index.ts';

// Funciones puras: misma entrada → misma salida. Son las pruebas
// más fáciles y rápidas: no hay red, ni DOM, ni tiempos.

const mascara = crearProducto({ id: 1, title: 'Essence Mascara', category: 'beauty' });
const perfume = crearProducto({ id: 2, title: 'Chanel Perfume', category: 'fragrances' });
const polvo = crearProducto({ id: 3, title: 'Powder Canister', category: 'beauty' });
const productos = [mascara, perfume, polvo];

describe('TODAS', () => {
  test('es el texto "todas"', () => {
    expect(TODAS).toBe('todas');
  });
});

describe('filtrarProductos', () => {
  test('con texto vacío y TODAS devuelve todos, en el mismo orden', () => {
    expect(filtrarProductos(productos, '', TODAS)).toEqual(productos);
  });

  test('busca en el título sin importar mayúsculas', () => {
    expect(filtrarProductos(productos, 'MASCARA', TODAS)).toEqual([mascara]);
    expect(filtrarProductos(productos, 'per', TODAS)).toEqual([perfume]);
  });

  test('ignora los espacios al inicio y al final del texto', () => {
    expect(filtrarProductos(productos, '  mascara  ', TODAS)).toEqual([mascara]);
  });

  test('solo espacios cuenta como texto vacío', () => {
    expect(filtrarProductos(productos, '   ', TODAS)).toEqual(productos);
  });

  test('filtra por categoría exacta', () => {
    expect(filtrarProductos(productos, '', 'beauty')).toEqual([mascara, polvo]);
  });

  test('combina texto y categoría (deben cumplirse los dos)', () => {
    expect(filtrarProductos(productos, 'powder', 'beauty')).toEqual([polvo]);
    expect(filtrarProductos(productos, 'perfume', 'beauty')).toEqual([]);
  });

  test('la categoría distingue mayúsculas (es exacta)', () => {
    expect(filtrarProductos(productos, '', 'Beauty')).toEqual([]);
  });

  test('sin coincidencias devuelve una lista vacía', () => {
    expect(filtrarProductos(productos, 'zapato', TODAS)).toEqual([]);
  });

  test('no modifica la lista original', () => {
    const copia = [...productos];
    filtrarProductos(productos, 'mascara', 'beauty');
    expect(productos).toEqual(copia);
  });
});

describe('categoriasDe', () => {
  test('devuelve las categorías sin repetir, en el orden en que aparecen', () => {
    expect(categoriasDe(productos)).toEqual(['beauty', 'fragrances']);
  });

  test('con una lista vacía devuelve una lista vacía', () => {
    expect(categoriasDe([])).toEqual([]);
  });
});

describe('ProductoSchema', () => {
  test('acepta un producto válido', () => {
    expect(ProductoSchema.safeParse(mascara).success).toBe(true);
  });

  test('descarta los campos que la tienda no usa', () => {
    const conExtra = { ...mascara, description: 'Larga', rating: 4.5 };
    expect(ProductoSchema.parse(conExtra)).toEqual(mascara);
  });

  test('quita los espacios del título y de la categoría', () => {
    const resultado = ProductoSchema.parse({
      ...mascara,
      title: '  Mascara  ',
      category: ' beauty ',
    });
    expect(resultado.title).toBe('Mascara');
    expect(resultado.category).toBe('beauty');
  });

  // test.each: la misma prueba con varios datos inválidos
  test.each([
    ['id cero', { id: 0 }],
    ['id negativo', { id: -1 }],
    ['id decimal', { id: 1.5 }],
    ['título vacío', { title: '' }],
    ['título con solo espacios', { title: '   ' }],
    ['precio negativo', { price: -1 }],
    ['stock decimal', { stock: 2.5 }],
    ['stock negativo', { stock: -3 }],
    ['descuento negativo', { discountPercentage: -5 }],
    ['categoría vacía', { category: '' }],
    ['thumbnail que no es URL', { thumbnail: 'no-es-url' }],
    ['precio como texto', { price: '9.99' }],
  ])('rechaza un producto con %s', (_nombre, cambios) => {
    expect(ProductoSchema.safeParse({ ...mascara, ...cambios }).success).toBe(false);
  });

  test('rechaza un producto al que le falta un campo', () => {
    const incompleto: Partial<typeof mascara> = { ...mascara };
    delete incompleto.thumbnail;
    expect(ProductoSchema.safeParse(incompleto).success).toBe(false);
  });
});

describe('RespuestaProductosSchema', () => {
  test('acepta { products: [...] } e ignora el resto (total, skip, limit)', () => {
    const respuesta = { products: [mascara, perfume], total: 194, skip: 0, limit: 2 };
    expect(RespuestaProductosSchema.parse(respuesta)).toEqual({
      products: [mascara, perfume],
    });
  });

  test('acepta una lista vacía', () => {
    expect(RespuestaProductosSchema.safeParse({ products: [] }).success).toBe(true);
  });

  test('rechaza la respuesta si un producto es inválido', () => {
    const respuesta = { products: [mascara, { ...perfume, price: -1 }] };
    expect(RespuestaProductosSchema.safeParse(respuesta).success).toBe(false);
  });

  test('rechaza la respuesta sin products', () => {
    expect(RespuestaProductosSchema.safeParse([mascara]).success).toBe(false);
  });
});
