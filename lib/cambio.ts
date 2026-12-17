import { cacheLife } from 'next/cache';
import { z } from 'zod';

// API abierta de tasas de cambio (sin clave). Base: el dólar.
const URL_TASAS = 'https://open.er-api.com/v6/latest/USD';

// Solo los campos que usamos de la respuesta
const TasasSchema = z.object({
  result: z.literal('success'),
  time_last_update_utc: z.string(),
  // rates: { COP: 3510.14, EUR: 0.92, … } (unas 160 monedas)
  rates: z.record(z.string(), z.number()),
});

// Corre en el servidor (la llama app/api/cambio/route.ts).
// 'use cache': Next.js guarda el resultado. La API se actualiza una
// vez al día y pide no llamarla en cada visita.
// cacheLife('hours'): se vuelve a pedir cada hora (en segundo plano).
export async function obtenerTasas() {
  'use cache';
  cacheLife('hours');

  const res = await fetch(URL_TASAS);
  if (!res.ok) {
    throw new Error(`La API de tasas respondió ${res.status}`);
  }

  return TasasSchema.parse(await res.json());
}
