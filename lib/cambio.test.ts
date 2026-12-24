/** @jest-environment node */
import { afterEach, beforeEach, describe, expect, test } from '@jest/globals';
import { respuestaJson } from '@/test/ayudas';
import { obtenerTasas } from './cambio';

jest.mock('next/cache', () => ({ cacheLife: jest.fn() }));

// open.er-api.com NO se llama: fetch falso
const fetchFalso = jest.fn<typeof fetch>();

beforeEach(() => {
  jest.spyOn(globalThis, 'fetch').mockImplementation(fetchFalso);
});

afterEach(() => {
  fetchFalso.mockReset();
  jest.restoreAllMocks();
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
