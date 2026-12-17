import { cacheLife, cacheTag } from 'next/cache';

// En memoria hasta que llegue la base de datos (clase 8).
// globalThis: un solo arreglo para páginas y acciones
const g = globalThis as unknown as { suscriptores?: string[] };
const suscriptores = (g.suscriptores ??= []);

export async function contarSuscriptores(): Promise<number> {
  'use cache';
  cacheLife('hours');
  cacheTag('suscriptores');
  return suscriptores.length;
}

export async function agregarSuscriptor(correo: string) {
  await new Promise((r) => setTimeout(r, 1000)); // BD lenta
  if (!suscriptores.includes(correo)) suscriptores.push(correo);
}
