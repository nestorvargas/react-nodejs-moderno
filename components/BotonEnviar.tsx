'use client';
// Clase 3 · React a profundidad (useFormStatus).
// Clase 4: se le agregó 'use client' para usarlo en Next.js.

/**
 * Botón de envío que sabe si su formulario se está enviando.
 * Es Client Component porque usa useFormStatus (un hook).
 */

import { useFormStatus } from 'react-dom';

// Va DENTRO de un <form>: sabe si se está enviando
/**
 * Botón «Suscribirme» / «Enviando…».
 *
 * Por qué un componente aparte: useFormStatus solo lee el estado
 * del <form> que lo contiene. Llamado en Boletin (que es quien
 * pinta el form) no encontraría ningún form padre. Mientras se
 * envía, `pending` es true y el botón se deshabilita para evitar
 * envíos dobles.
 */
export function BotonEnviar() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Enviando…' : 'Suscribirme'}
    </button>
  );
}
