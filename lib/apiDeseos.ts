import { ProductoSchema } from '@/packages/utils';

// Funciones del navegador para /api/deseos.
// Las usan BotonDeseo, ListaDeseos y useQuitarDeseo con TanStack
// Query: pedirDeseos con useQuery; agregarDeseo y quitarDeseo con
// useMutation.

// GET /api/deseos → la lista
export async function pedirDeseos() {
  const res = await fetch('/api/deseos');
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return ProductoSchema.array().parse(await res.json());
}

// POST /api/deseos con el id del producto → el producto guardado
export async function agregarDeseo(id: number) {
  const res = await fetch('/api/deseos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id }),
  });
  if (!res.ok) throw new Error('No se pudo guardar el deseo');
  return ProductoSchema.parse(await res.json());
}

// DELETE /api/deseos/1 → no devuelve nada (204)
export async function quitarDeseo(id: number) {
  const res = await fetch(`/api/deseos/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('No se pudo quitar el deseo');
}
