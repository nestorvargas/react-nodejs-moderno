'use client';
import { useQuery } from '@tanstack/react-query';
import { pedirTasa } from '@/lib/api';
import { formatearCop } from '@/packages/utils';

// El precio en pesos colombianos, debajo del precio en dólares.
// Todas las tarjetas usan la misma queryKey: TanStack Query hace
// UNA sola petición y la comparte entre las 12 tarjetas.
export function PrecioCop({ usd }: { usd: number }) {
  const { data } = useQuery({
    queryKey: ['cambio', 'COP'],
    queryFn: () => pedirTasa('COP'),
    staleTime: 1000 * 60 * 60, // fresca 1 hora: no la vuelve a pedir
    retry: 1, // un solo reintento: no insistir a una API ajena
  });

  // Cargando o con error: no muestra nada (el precio en dólares
  // ya está en la tarjeta)
  if (!data) return null;

  return (
    <p className="text-sm opacity-75">
      Precio Colombia ≈ ${formatearCop(usd, data.tasa)} COP
    </p>
  );
}
