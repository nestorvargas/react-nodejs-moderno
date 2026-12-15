import { cacheLife, cacheTag } from 'next/cache';

// En memoria hasta que llegue la base de datos (clase 8):
// se pierden al reiniciar el servidor.
// globalThis: un solo arreglo para páginas y acciones
const g = globalThis as unknown as { suscriptores?: string[] };
const suscriptores = (g.suscriptores ??= []);

// Cuántos suscriptores hay. Queda en caché con la etiqueta
// 'suscriptores': updateTag('suscriptores') la renueva.
export async function contarSuscriptores(): Promise<number> {
  'use cache';
  cacheLife('hours');
  cacheTag('suscriptores');
  return suscriptores.length;
}

// Guarda un correo (sin repetir). Tarda 1 s, como una BD lenta
export async function agregarSuscriptor(correo: string) {
  await new Promise((r) => setTimeout(r, 1000));
  if (!suscriptores.includes(correo)) suscriptores.push(correo);
}
