'use server';
import { updateTag } from 'next/cache';
import { z } from 'zod';
import { agregarSuscriptor } from '@/lib/suscriptores';

const CorreoSchema = z.email('Escribe un correo válido');

// Clase 6: la acción dice si salió bien (ok) además del mensaje,
// para que el formulario marque el campo con aria-invalid
export type Resultado = { ok: boolean; mensaje: string } | null;

// Server Action: corre en el servidor, la llama el formulario
export async function suscribir(
  _anterior: Resultado,
  datos: FormData,
): Promise<Resultado> {
  const correo = CorreoSchema.safeParse(datos.get('correo'));
  if (!correo.success)
    return {
      ok: false,
      mensaje: correo.error.issues[0].message,
    };
  await agregarSuscriptor(correo.data);
  updateTag('suscriptores'); // el contador se actualiza ya
  return {
    ok: true,
    mensaje: `¡Listo! Te escribiremos a ${correo.data}`,
  };
}
