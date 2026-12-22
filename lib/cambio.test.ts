// @vitest-environment node
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { respuestaJson } from '@/test/ayudas';
import { obtenerTasas } from './cambio';

vi.mock('next/cache', () => ({ cacheLife: vi.fn() }));

// open.er-api.com NO se llama: fetch falso
const fetchFalso = vi.fn<typeof fetch>();

beforeEach(() => {
  vi.stubGlobal('fetch', fetchFalso);
});

afterEach(() => {
  fetchFalso.mockReset();
  vi.unstubAllGlobals();
});

const respuestaApi = {
  result: 'success',
  time_last_update_utc: 'Mon, 21 Dec 2026 00:00:01 +0000',
  rates: { USD: 1, COP: 4000, EUR: 0.9 },
  base_code: 'USD',
};

describe('obtenerTasas', () => {
  test('pide las tasas con base en el dólar', async () => {
    fetchFalso.mockResolvedValue(respuestaJson(respuestaApi));
    await obtenerTasas();
    expect(fetchFalso).toHaveBeenCalledWith(
      'https://open.er-api.com/v6/latest/USD',
    );
  });

  test('devuelve solo los campos que usamos', async () => {
    fetchFalso.mockResolvedValue(respuestaJson(respuestaApi));
    // base_code no está en el esquema: Zod lo descarta
    await expect(obtenerTasas()).resolves.toEqual({
      result: 'success',
      time_last_update_utc: respuestaApi.time_last_update_utc,
      rates: respuestaApi.rates,
    });
  });

  test('lanza un error con el código si la API falla', async () => {
    fetchFalso.mockResolvedValue(respuestaJson({}, 503));
    await expect(obtenerTasas()).rejects.toThrow(
      'La API de tasas respondió 503',
    );
  });

  test('Zod rechaza una respuesta sin result "success"', async () => {
    fetchFalso.mockResolvedValue(
      respuestaJson({ ...respuestaApi, result: 'error' }),
    );
    await expect(obtenerTasas()).rejects.toThrow();
  });
});
