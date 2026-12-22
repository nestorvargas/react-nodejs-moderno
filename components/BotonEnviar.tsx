'use client';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';

// Va DENTRO de un <form>: sabe si se está enviando
export function BotonEnviar() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Enviando…' : 'Suscribirme'}
    </Button>
  );
}
