import { ProductoSchema } from '@/packages/utils';

// Funciones del navegador para /api/deseos

// GET /api/deseos
export async function pedirDeseos() {
  const res = await fetch('/api/deseos');
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return ProductoSchema.array().parse(await res.json());
}

// POST /api/deseos con el id del producto
export async function agregarDeseo(id: number) {
  const res = await fetch('/api/deseos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id }),
  });
  if (!res.ok) throw new Error('No se pudo guardar el deseo');
  return ProductoSchema.parse(await res.json());
}
