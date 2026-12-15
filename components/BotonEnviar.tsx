'use client';

import { useFormStatus } from 'react-dom';

// Va DENTRO de un <form>: sabe si se está enviando
export function BotonEnviar() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Enviando…' : 'Suscribirme'}
    </button>
  );
}
