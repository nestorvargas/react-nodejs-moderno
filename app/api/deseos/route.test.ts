/** @jest-environment node */
import { beforeEach, describe, expect, test } from '@jest/globals';
import { guardarDeseo, listarDeseos } from '@/lib/deseos';
import { obtenerProducto } from '@/lib/productos';
import { crearProducto } from '@/test/ayudas';
import { GET, POST } from './route';

// Se simulan las capas de abajo: aquí solo importa lo que hace el
// handler (validar, elegir el código HTTP, armar la respuesta).
// lib/deseos y lib/productos ya tienen sus propias pruebas.
jest.mock('@/lib/deseos', () => ({
  listarDeseos: jest.fn(),
  guardarDeseo: jest.fn(),
}));
jest.mock('@/lib/productos', () => ({ obtenerProducto: jest.fn() }));

const mascara = crearProducto({ id: 1 });
const detalle = { ...mascara, description: 'Una máscara' };

beforeEach(() => {
  jest.clearAllMocks();
});

// Un POST con el cuerpo tal cual (texto), para poder mandar
// también JSON inválido
const post = (cuerpo: string) =>
  POST(
    new Request('http://localhost/api/deseos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: cuerpo,
    }),
  );

describe('GET /api/deseos', () => {
  test('devuelve la lista de deseos', async () => {
    jest.mocked(listarDeseos).mockResolvedValue([mascara]);
    const res = await GET();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual([mascara]);
  });
});

describe('POST /api/deseos', () => {
  test('201 con el producto guardado', async () => {
    jest.mocked(obtenerProducto).mockResolvedValue(detalle);
    jest.mocked(guardarDeseo).mockImplementation(async (p) => p);

    const res = await post(JSON.stringify({ id: 1 }));
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual(detalle);
    // El id llega como número, pero obtenerProducto pide texto
    expect(obtenerProducto).toHaveBeenCalledWith('1');
    expect(guardarDeseo).toHaveBeenCalledWith(detalle);
  });

  test.each([
    ['un cuerpo que no es JSON', 'esto no es json'],
    ['un cuerpo sin id', JSON.stringify({})],
    ['un id de texto', JSON.stringify({ id: '1' })],
    ['un id decimal', JSON.stringify({ id: 1.5 })],
    ['un id negativo', JSON.stringify({ id: -1 })],
  ])('400 con %s', async (_caso, cuerpo) => {
    const res = await post(cuerpo);
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: 'Falta el id del producto' });
    expect(guardarDeseo).not.toHaveBeenCalled();
  });

  test('404 si el producto no existe en el catálogo', async () => {
    jest.mocked(obtenerProducto).mockResolvedValue(null);
    const res = await post(JSON.stringify({ id: 9999 }));
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: 'Ese producto no existe' });
    expect(guardarDeseo).not.toHaveBeenCalled();
  });
});
