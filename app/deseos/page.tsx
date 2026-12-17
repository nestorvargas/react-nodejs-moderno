import { ListaDeseos } from '@/components/ListaDeseos';

export const metadata = { title: 'Deseos · Mi tienda' };

// /deseos: página del servidor (sin 'use client').
// La lista la pide el navegador, dentro de ListaDeseos.
export default function PaginaDeseos() {
  return (
    <>
      <h2>Tu lista de deseos</h2>
      <ListaDeseos />
    </>
  );
}
