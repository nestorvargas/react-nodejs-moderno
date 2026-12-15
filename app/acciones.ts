"use server";

import { updateTag } from "next/cache";

import { z } from "zod";

import { agregarSuscriptor } from "@/lib/suscriptores";

//validacion con zod de email
const CorreoSchema = z.object({
  correo: z.email("Escribe un correo válido"),
});

// Server Action: corre en el servidor, la llama el formulario
export async function suscribir(
  _anterior: string,
  datos: FormData,
): Promise<string> {

  // El esquema es un objeto: se le pasa { correo: … }
  const resultado = CorreoSchema.safeParse({
    correo: datos.get("correo"),
  });

  // Se devuelve el mensaje (no throw): useActionState lo muestra
  if (!resultado.success) return "Correo no valido";

  // resultado.data es { correo: '…' }: se guarda el texto
  const { correo } = resultado.data;

  await agregarSuscriptor(correo);

  updateTag("suscriptores"); // el contador se actualiza ya

  return `¡Listo! Nos estaremos comunicando al correo ${correo}`;
}
