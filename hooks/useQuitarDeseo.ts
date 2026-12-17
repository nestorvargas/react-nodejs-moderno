import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import { quitarDeseo } from '@/lib/apiDeseos';
import type { Producto } from '@/types';

// Hook propio para quitar un deseo con actualización optimista:
// 1. onMutate: lo quita de la caché YA, sin esperar al servidor
// 2. onError: si el servidor falla, lo devuelve a la lista
// 3. onSettled: al final, vuelve a pedir la lista real
export function useQuitarDeseo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: quitarDeseo, // DELETE /api/deseos/:id

    onMutate: async (id: number) => {
      // Cancela peticiones en curso: que una respuesta vieja
      // no pise el cambio que vamos a hacer
      await queryClient.cancelQueries({ queryKey: ['deseos'] });
      // Guarda una copia de la lista actual, por si hay que deshacer
      const anterior = queryClient.getQueryData<Producto[]>([
        'deseos',
      ]);
      // Cambia la caché: la lista sin ese producto
      queryClient.setQueryData<Producto[]>(
        ['deseos'],
        (lista = []) => lista.filter((p) => p.id !== id),
      );
      return { anterior }; // llega a onError como "copia"
    },

    // Falló: vuelve a poner la lista como estaba
    onError: (_error, _id, copia) => {
      queryClient.setQueryData(['deseos'], copia?.anterior);
    },

    // Salga bien o mal, vuelve a pedir la lista real al servidor
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: ['deseos'] }),
  });
}
