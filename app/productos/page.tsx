import { Suspense } from 'react';
import { ListaProductos } from '@/components/ListaProductos';

export const metadata = { title: 'Productos · Mi tienda' };

export default function PaginaProductos() {
  return (
    <>
      <h2>Productos</h2> {/* llega al instante */}
      <Suspense fallback={<p>Cargando productos…</p>}>
        <ListaProductos /> {/* llega cuando termina */}
      </Suspense>
    </>
  );
}
