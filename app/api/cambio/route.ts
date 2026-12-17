import type { NextRequest } from 'next/server';
import { obtenerTasas } from '@/lib/cambio';

// Route Handler: GET /api/cambio?moneda=COP
// El navegador llama a NUESTRA API; ella llama a la API externa de
// tasas desde el servidor (en caché, ver lib/cambio.ts).
// Responde: { moneda, tasa, fecha } → cuántas unidades vale 1 dólar.

// Una respuesta de error con su código HTTP
const error = (mensaje: string, status: number) =>
  Response.json({ error: mensaje }, { status });

export async function GET(req: NextRequest) {
  // ?moneda=cop también sirve: se pasa a mayúsculas
  const moneda =
    req.nextUrl.searchParams.get('moneda')?.toUpperCase() ?? '';

  // 400: el código de moneda son 3 letras (COP, EUR, MXN…)
  if (!/^[A-Z]{3}$/.test(moneda)) {
    return error('Moneda inválida', 400);
  }

  // Si la API externa falla, el catch devuelve null (no una
  // respuesta): así TypeScript sabe que después del if hay tasas
  const datos = await obtenerTasas().catch((e) => {
    console.error(e);
    return null;
  });

  // 502: falló el servicio del que dependemos, no nuestro código
  if (!datos) {
    return error('Tasas no disponibles', 502);
  }

  // rates trae todas las monedas: sacamos solo la pedida
  const tasa = datos.rates[moneda];

  // 404: el código es válido, pero esa moneda no existe en la API
  if (tasa === undefined) {
    return error('Moneda no soportada', 404);
  }

  const fecha = datos.time_last_update_utc;
  return Response.json({ moneda, tasa, fecha });
}
