import { connection } from 'next/server';
import type { Producto } from '@/types';

// En memoria hasta que llegue la base de datos (clase 8).
// globalThis: un solo arreglo para todas las rutas
const g = globalThis as unknown as { deseos?: Producto[] };
const deseos = (g.deseos ??= []);

// Simula una base de datos lenta (1 segundo)
const esperar = () => new Promise((r) => setTimeout(r, 1000));

export async function listarDeseos(): Promise<Producto[]> {
  await connection(); // se lee en cada petición, no al compilar
  return deseos;
}

export async function guardarDeseo(producto: Producto) {
  await esperar();
  if (!deseos.some((d) => d.id === producto.id))
    deseos.push(producto);
  return producto;
}
