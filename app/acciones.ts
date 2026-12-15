"use server";
// Clase 4 · Next.js y arquitectura híbrida: nuevo en esta clase.

/**
 * Server Actions de la tienda.
 *
 * Corre SOLO en el servidor. La directiva "use server" de la
 * primera línea convierte cada función exportada en una Server
 * Action: el navegador no recibe su código, solo un identificador
 * para pedirle al servidor que la ejecute. Por eso aquí se puede
 * validar y guardar datos con seguridad: el usuario no puede ver
 * ni cambiar esta lógica.
 */

import { updateTag } from "next/cache";

import { z } from "zod";

import { agregarSuscriptor } from "@/lib/suscriptores";

//validacion con zod de email
/**
 * Esquema Zod del formulario del boletín.
 *
 * Por qué Zod aquí: los datos del formulario llegan del navegador
 * y cualquiera puede enviar lo que quiera (incluso sin usar el
 * formulario). TypeScript no revisa nada mientras la app corre;
 * Zod sí. Es un objeto con el campo `correo` para que coincida
 * con el `name="correo"` del <input> de Boletin.
 */
const CorreoSchema = z.object({
  correo: z.email("Escribe un correo válido"),
});

// Server Action: corre en el servidor, la llama el formulario
/**
 * Suscribe un correo al boletín.
 *
 * La llama el formulario de Boletin a través de useActionState;
 * por eso recibe dos argumentos y devuelve un texto.
 *
 * @param _anterior - El mensaje que devolvió la llamada anterior
 *   (lo pasa useActionState). Aquí no se usa: el guion bajo del
 *   nombre indica justamente eso.
 * @param datos - Los campos del <form> como FormData.
 * @returns El mensaje que el formulario muestra debajo del campo.
 */
export async function suscribir(
  _anterior: string,
  datos: FormData,
): Promise<string> {

  // Paso 1 · Validar. Por qué safeParse y no parse: parse lanza
  // un error si el correo es inválido y la página mostraría una
  // pantalla de error; safeParse devuelve { success, data } o
  // { success, error } y nos deja responder con un mensaje amable.
  // El esquema es un objeto: se le pasa { correo: … }
  const resultado = CorreoSchema.safeParse({
    correo: datos.get("correo"),
  });

  // Paso 2 · Si no pasó la validación, se corta aquí.
  // Se devuelve el mensaje (no throw): useActionState lo muestra
  if (!resultado.success) return "Correo no valido";

  // resultado.data es { correo: '…' }: se guarda el texto
  const { correo } = resultado.data;

  // Paso 3 · Guardar. Con await se espera a que termine antes de
  // responder, para no decir «¡Listo!» si algo falló.
  await agregarSuscriptor(correo);

  // Paso 4 · Avisar a la caché. El contador de la página de inicio
  // está guardado con cacheTag('suscriptores'); updateTag lo marca
  // como viejo y Next.js lo vuelve a calcular en esta misma
  // respuesta, así el número sube sin recargar la página.
  updateTag("suscriptores"); // el contador se actualiza ya

  // Paso 5 · Este texto llega a `mensaje` en Boletin.
  return `¡Listo! Nos estaremos comunicando al correo ${correo}`;
}
