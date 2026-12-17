'use client';
import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { agregarDeseo, pedirDeseos } from '@/lib/apiDeseos';

// Botón "♡ A deseos" de cada tarjeta.
// useQuery: lee la lista para saber si este producto ya está.
// useMutation: lo agrega con POST /api/deseos.
export function BotonDeseo({ id }: { id: number }) {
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
      <button type="button" disabled>
        Guardando…
      </button>
    );

  return (
    <button
      type="button"
      disabled={yaEsta}
      onClick={() => guardar.mutate(id)}
    >
      {yaEsta ? '♥ En deseos' : '♡ A deseos'}
    </button>
  );
}
