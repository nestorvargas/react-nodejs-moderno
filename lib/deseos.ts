import { connection } from 'next/server';
import type { Producto } from '@/types';

// Los "datos" de la lista de deseos, en el servidor.
// Por ahora en memoria (hasta que llegue la base de datos, clase 8):
// si reinicias pnpm dev, la lista vuelve a quedar vacía.
// globalThis: un solo arreglo compartido por todas las rutas.
const g = globalThis as unknown as { deseos?: Producto[] };
const deseos = (g.deseos ??= []);

// Simula una base de datos lenta (1 segundo): así se alcanza a ver
// "Guardando…" y la actualización optimista al quitar
const esperar = () => new Promise((r) => setTimeout(r, 1000));

// La lista completa
export async function listarDeseos(): Promise<Producto[]> {
  await connection(); // se lee en cada petición, no al compilar
  return deseos;
}

// Agrega el producto (si ya estaba, no lo repite)
export async function guardarDeseo(producto: Producto) {
  await esperar();
  if (!deseos.some((d) => d.id === producto.id))
    deseos.push(producto);
  return producto;
}

// Quita el producto: true si estaba en la lista y se quitó
export async function borrarDeseo(id: number) {
  await esperar();
  const i = deseos.findIndex((d) => d.id === id);
  if (i === -1) return false;
  deseos.splice(i, 1);
  return true;
}
