'use server';
import { updateTag } from 'next/cache';
import { z } from 'zod';
import { agregarSuscriptor } from '@/lib/suscriptores';

const CorreoSchema = z.email('Escribe un correo válido');

// Server Action: corre en el servidor, la llama el formulario
export async function suscribir(
  _anterior: string,
  datos: FormData,
): Promise<string> {
  const correo = CorreoSchema.safeParse(datos.get('correo'));
  if (!correo.success) return correo.error.issues[0].message;
  await agregarSuscriptor(correo.data);
  updateTag('suscriptores'); // el contador se actualiza ya
  return `¡Listo! Te escribiremos a ${correo.data}`;
}
