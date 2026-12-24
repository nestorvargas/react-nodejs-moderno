/** @jest-environment node */
import { afterEach, beforeEach, describe, expect, test } from '@jest/globals';
import { agregarSuscriptor, contarSuscriptores } from './suscriptores';

// cacheLife y cacheTag solo existen dentro de Next.js. Fuera de él
// 'use cache' es un texto sin efecto, así que basta con funciones
// vacías para poder llamar a contarSuscriptores.
jest.mock('next/cache', () => ({ cacheLife: jest.fn(), cacheTag: jest.fn() }));

const g = globalThis as unknown as { suscriptores?: string[] };

beforeEach(() => {
  g.suscriptores?.splice(0);
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

async function suscribirSinEspera(correo: string) {
  const promesa = agregarSuscriptor(correo);
  await jest.advanceTimersByTimeAsync(1000);
  await promesa;
}

describe('lib/suscriptores', () => {
  test('al principio hay 0 suscriptores', async () => {
    await expect(contarSuscriptores()).resolves.toBe(0);
  });

  test('agregarSuscriptor suma uno al contador', async () => {
    await suscribirSinEspera('ana@correo.com');
    await suscribirSinEspera('luis@correo.com');
    await expect(contarSuscriptores()).resolves.toBe(2);
  });

  test('el mismo correo no se cuenta dos veces', async () => {
    await suscribirSinEspera('ana@correo.com');
    await suscribirSinEspera('ana@correo.com');
    await expect(contarSuscriptores()).resolves.toBe(1);
  });
});
