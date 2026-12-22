import { Suspense } from 'react';
import { EsqueletoProductos } from '@/components/EsqueletoProductos';
import { ListaProductos } from '@/components/ListaProductos';

export const metadata = { title: 'Productos · Mi tienda' };

export default function PaginaProductos() {
  return (
    <>
      <h2>Productos</h2> {/* llega al instante */}
      {/* Clase 6: el esqueleto mientras llegan los productos */}
      <Suspense fallback={<EsqueletoProductos />}>
        <ListaProductos /> {/* llega cuando termina */}
      </Suspense>
    </>
  );
}
