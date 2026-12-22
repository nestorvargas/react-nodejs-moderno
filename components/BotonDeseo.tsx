'use client';
import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { agregarDeseo, pedirDeseos } from '@/lib/apiDeseos';

// Botón "♡ A deseos" de cada tarjeta.
// useQuery: lee la lista para saber si este producto ya está.
// useMutation: lo agrega con POST /api/deseos.
// nombre: solo para el lector de pantalla (clase 6)
type Props = { id: number; nombre: string };

export function BotonDeseo({ id, nombre }: Props) {
  const queryClient = useQueryClient();

  // Misma queryKey en todas las tarjetas: una sola petición,
  // compartida por las 12
  const { data: deseos } = useQuery({
    queryKey: ['deseos'],
    queryFn: pedirDeseos,
  });

  const guardar = useMutation({
    mutationFn: agregarDeseo, // POST /api/deseos
    // Al terminar, la lista en caché quedó vieja: invalidarla hace
    // que se vuelva a pedir. Devolver la promesa (sin llaves) deja
    // isPending hasta que llegue la lista nueva: no hay parpadeo.
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['deseos'] }),
  });

  // ¿Este producto ya está en la lista?
  const yaEsta = deseos?.some((d) => d.id === id) ?? false;

  // Mientras se guarda (1 segundo en lib/deseos.ts)
  if (guardar.isPending)
    return (
      <Button variant="outline" disabled>
        Guardando…
      </Button>
    );

  return (
    <Button
      variant="outline"
      disabled={yaEsta}
      onClick={() => guardar.mutate(id)}
    >
      {/* El corazón es decorativo: el lector no lo lee */}
      <span aria-hidden="true">{yaEsta ? '♥' : '♡'}</span>
      {yaEsta ? 'En deseos' : 'A deseos'}
      <span className="sr-only">: {nombre}</span>
    </Button>
  );
}
