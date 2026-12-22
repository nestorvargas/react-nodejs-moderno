'use client';
import { useActionState } from 'react';
import { suscribir } from '@/app/acciones';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BotonEnviar } from './BotonEnviar';

// El formulario del boletín con Label e Input de shadcn/ui
export function Boletin() {
  const [resultado, accion] = useActionState(suscribir, null);
  const conError = resultado?.ok === false;
  return (
    <form
      action={accion}
      className="flex max-w-md flex-col gap-2"
    >
      {/* htmlFor = id del Input: al tocar la etiqueta se enfoca
          el campo y el lector de pantalla la lee con él */}
      <Label htmlFor="correo">Tu correo</Label>
      <div className="flex gap-2">
        <Input
          id="correo"
          name="correo"
          type="email"
          autoComplete="email"
          placeholder="tu@correo.com"
          // aria-invalid: el campo tiene un error (borde rojo)
          aria-invalid={conError}
          // aria-describedby: el lector lee también el mensaje
          aria-describedby="correo-mensaje"
        />
        <BotonEnviar />
      </div>
      {/* role="status": el lector anuncia el mensaje cuando
          cambia. Existe siempre; lo que cambia es el texto */}
      <p
        id="correo-mensaje"
        role="status"
        className={conError ? 'text-destructive' : ''}
      >
        {resultado?.mensaje}
      </p>
    </form>
  );
}
