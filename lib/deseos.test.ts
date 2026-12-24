/** @jest-environment node */
// Código de servidor: corre en Node, no necesita DOM.
import { afterEach, beforeEach, describe, expect, test } from '@jest/globals';
import { crearProducto } from '@/test/ayudas';
import { borrarDeseo, guardarDeseo, listarDeseos } from './deseos';

// connection() solo funciona dentro de una petición de Next.js:
// aquí la cambiamos por una función que no hace nada
jest.mock('next/server', () => ({ connection: jest.fn() }));

// La lista vive en globalThis.deseos. splice(0) la vacía sin
// cambiar la referencia (el módulo guardó esa misma lista)
const g = globalThis as unknown as { deseos?: unknown[] };

beforeEach(() => {
  g.deseos?.splice(0);
  // Relojes falsos: la "base de datos lenta" espera 1 s con
  // setTimeout; así no esperamos de verdad
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

// Llama la función y adelanta el reloj 1 s para que termine
async function sinEspera<T>(promesa: Promise<T>) {
  await jest.advanceTimersByTimeAsync(1000);
  return promesa;
}

const mascara = crearProducto({ id: 1 });
const perfume = crearProducto({ id: 2, title: 'Perfume' });

describe('lib/deseos', () => {
  test('al principio la lista está vacía', async () => {
    await expect(listarDeseos()).resolves.toEqual([]);
  });

  test('guardarDeseo agrega el producto y lo devuelve', async () => {
    await expect(sinEspera(guardarDeseo(mascara))).resolves.toEqual(mascara);
    await expect(listarDeseos()).resolves.toEqual([mascara]);
  });

  test('guardarDeseo espera 1 segundo (base de datos lenta)', async () => {
    let listo = false;
    void guardarDeseo(mascara).then(() => (listo = true));
    await jest.advanceTimersByTimeAsync(999);
    expect(listo).toBe(false);
    await jest.advanceTimersByTimeAsync(1);
    expect(listo).toBe(true);
  });

  test('guardarDeseo no repite un producto que ya estaba', async () => {
    await sinEspera(guardarDeseo(mascara));
    await sinEspera(guardarDeseo(mascara));
    await expect(listarDeseos()).resolves.toEqual([mascara]);
  });

  test('borrarDeseo quita el producto y devuelve true', async () => {
    await sinEspera(guardarDeseo(mascara));
    await sinEspera(guardarDeseo(perfume));
    await expect(sinEspera(borrarDeseo(mascara.id))).resolves.toBe(true);
    await expect(listarDeseos()).resolves.toEqual([perfume]);
  });

  test('borrarDeseo devuelve false si el producto no estaba', async () => {
    await expect(sinEspera(borrarDeseo(999))).resolves.toBe(false);
  });
});
