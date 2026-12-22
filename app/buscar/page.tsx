import { BuscadorEnVivo } from '@/components/BuscadorEnVivo';

export const metadata = {
  title: 'Buscar productos',
  description: 'Página de búsqueda de productos',
};

// /buscar: página del servidor (sin 'use client').
// La búsqueda la hace el navegador, dentro de BuscadorEnVivo.
export default function BuscarPage() {
  return (
    <>
      {/* h2 como las demás páginas: el h1 es «Mi tienda» */}
      <h2>Buscar productos</h2>
      <BuscadorEnVivo />
    </>
  );
}
