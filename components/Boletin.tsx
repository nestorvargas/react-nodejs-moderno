'use client';
import { useActionState } from 'react';
import { suscribir } from '@/app/acciones';
import { BotonEnviar } from './BotonEnviar';

// Igual que en la clase 3, pero la acción vive en el servidor
export function Boletin() {
  const [mensaje, accion] = useActionState(suscribir, '');
  return (
    <form action={accion} className="flex flex-wrap gap-2">
      <input
        name="correo"
        placeholder="tu@correo.com"
        aria-label="Correo"
      />
      <BotonEnviar />
      {mensaje && (
        <p role="status" className="w-full">
          {mensaje}
        </p>
      )}
    </form>
  );
}
