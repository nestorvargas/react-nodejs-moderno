/** @jest-environment node */
import { beforeEach, describe, expect, test } from '@jest/globals';
import { NextRequest } from 'next/server';
import { obtenerProductos } from '@/lib/productos';
import { crearProducto } from '@/test/ayudas';
import { GET } from './route';

// Un Route Handler es una función que recibe un Request y devuelve
// un Response: se prueba llamándola directo, sin levantar Next.js.
// lib/productos se simula: no queremos llamar a dummyjson.
jest.mock('@/lib/productos', () => ({ obtenerProductos: jest.fn() }));

const mascara = crearProducto({ id: 1, title: 'Essence Mascara', category: 'beauty' });
const perfume = crearProducto({ id: 2, title: 'Chanel Perfume', category: 'fragrances' });
const polvo = crearProducto({ id: 3, title: 'Powder Canister', category: 'beauty' });

beforeEach(() => {
  jest.mocked(obtenerProductos).mockResolvedValue([mascara, perfume, polvo]);
});

// NextRequest (y no Request) porque el handler lee req.nextUrl
const pedir = (ruta: string) =>
  GET(new NextRequest(`http://localhost${ruta}`));

describe('GET /api/productos', () => {
  test('sin parámetros devuelve todos los productos', async () => {
    const res = await pedir('/api/productos');
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual([mascara, perfume, polvo]);
  });

  test('?q= filtra por título sin importar mayúsculas', async () => {
    const res = await pedir('/api/productos?q=MASCARA');
    expect(await res.json()).toEqual([mascara]);
  });

  test('?categoria= filtra por categoría', async () => {
    const res = await pedir('/api/productos?categoria=beauty');
    expect(await res.json()).toEqual([mascara, polvo]);
  });

  test('combina q y categoria', async () => {
    const res = await pedir('/api/productos?q=powder&categoria=beauty');
    expect(await res.json()).toEqual([polvo]);
  });

  test('sin coincidencias devuelve una lista vacía', async () => {
    const res = await pedir('/api/productos?q=zapato');
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual([]);
  });
});
