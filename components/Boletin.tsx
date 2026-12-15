'use client';
// Clase 3 · React a profundidad (useActionState con una acción local).
// Clase 4: 'use client' y usa la Server Action de app/acciones.ts.

/**
 * Formulario del boletín.
 *
 * Corre en el navegador ('use client') porque usa
 * useActionState: los hooks solo funcionan en Client Components.
 */

import { useActionState } from 'react';
import { suscribir } from '@/app/acciones';
import { BotonEnviar } from './BotonEnviar';

// suscribir es una Server Action ('use server'): el
// formulario la llama y corre en el servidor (valida con
// Zod y guarda el correo en lib/suscriptores.ts)

/**
 * Campo de correo, botón y mensaje de respuesta.
 *
 * Paso a paso al enviar:
 * 1. El <form> llama `accion` con los datos (FormData).
 * 2. `accion` ejecuta la Server Action `suscribir` en el
 *    servidor (Next.js arma la petición POST por ti).
 * 3. Lo que devuelve `suscribir` llega a `mensaje` y se muestra.
 *
 * Por qué <form action> y no onSubmit + fetch: no hay que escribir
 * la petición ni el estado de «enviando», y el formulario puede
 * enviarse aunque JavaScript todavía no haya cargado (Next.js
 * agrega campos ocultos para eso).
 */
export function Boletin() {
  // mensaje = lo que devolvió; accion = va en <form>
  const [mensaje, accion] = useActionState(suscribir, '');
  
  return (
    <form action={accion} className="boletin">
      <input
        name="correo"
        placeholder="tu@correo.com"
        aria-label="Correo"
      />
      {/* BotonEnviar va DENTRO del form: así useFormStatus sabe si
          este formulario se está enviando. */}
      <BotonEnviar />
      {/* && muestra el <p> solo si hay mensaje. role="status": los
          lectores de pantalla anuncian el mensaje cuando aparece. */}
      {mensaje && <p role="status">{mensaje}</p>}
    </form>
  );
}
