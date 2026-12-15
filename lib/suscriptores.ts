// Clase 4 · Next.js y arquitectura híbrida: nuevo en esta clase.
/**
 * Suscriptores del boletín, guardados en la memoria del servidor.
 *
 * Corre solo en el servidor: lo usan la página de inicio y la
 * Server Action suscribir.
 */
import { cacheLife, cacheTag } from 'next/cache';

// En memoria hasta que llegue la base de datos (clase 8):
// se pierden al reiniciar el servidor.
// globalThis: un solo arreglo para páginas y acciones
// Por qué globalThis y no un arreglo normal del módulo: en
// desarrollo, Next.js puede cargar este archivo más de una vez
// (al recargar código, o en distintas partes del servidor) y
// cada carga crearía un arreglo nuevo y vacío. globalThis es el
// objeto global del proceso: guardarlo ahí asegura que todos usen
// el MISMO arreglo. ??= lo crea solo si todavía no existe.
const g = globalThis as unknown as { suscriptores?: string[] };
const suscriptores = (g.suscriptores ??= []);

// Cuántos suscriptores hay. Queda en caché con la etiqueta
// 'suscriptores': updateTag('suscriptores') la renueva.
/**
 * Cuántos suscriptores hay.
 *
 * Está en caché con la etiqueta 'suscriptores' para que la página
 * de inicio pueda ser estática. Cuando alguien se suscribe, la
 * Server Action llama updateTag('suscriptores') y el número se
 * vuelve a calcular.
 *
 * @returns La cantidad de correos guardados.
 */
export async function contarSuscriptores(): Promise<number> {
  'use cache';
  cacheLife('hours');
  cacheTag('suscriptores');
  return suscriptores.length;
}

// Guarda un correo (sin repetir). Tarda 1 s, como una BD lenta
/**
 * Guarda un correo si todavía no está.
 *
 * @param correo - Un correo ya validado: la Server Action lo
 *   revisa con Zod antes de llamar esta función.
 */
export async function agregarSuscriptor(correo: string) {
  await new Promise((r) => setTimeout(r, 1000));
  if (!suscriptores.includes(correo)) suscriptores.push(correo);
}
