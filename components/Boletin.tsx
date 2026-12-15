'use client';

import { useActionState } from 'react';
import { suscribir } from '@/app/acciones';
import { BotonEnviar } from './BotonEnviar';

// suscribir es una Server Action ('use server'): el
// formulario la llama y corre en el servidor (valida con
// Zod y guarda el correo en lib/suscriptores.ts)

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
      <BotonEnviar />
      {mensaje && <p role="status">{mensaje}</p>}
    </form>
  );
}
