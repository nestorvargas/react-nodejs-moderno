import { Skeleton } from '@/components/ui/skeleton';

// Lo que se ve mientras llegan los productos: cuatro tarjetas
// grises con la forma de las de verdad (Skeleton de shadcn/ui).
// Usa la misma cuadrícula que ListaProductos: nada salta al
// llegar los datos.
export function EsqueletoProductos() {
  return (
    <div
      role="status"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2
        lg:grid-cols-3 xl:grid-cols-4"
    >
      {/* sr-only: no se ve, pero el lector de pantalla lo lee */}
      <span className="sr-only">Cargando productos…</span>
      {[1, 2, 3, 4].map((n) => (
        <div key={n} className="flex flex-col gap-3">
          <Skeleton className="aspect-square w-full rounded-xl" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/3" />
        </div>
      ))}
    </div>
  );
}
