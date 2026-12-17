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
      <h1 className="mb-3 text-2xl font-bold">Buscar productos</h1>
      <BuscadorEnVivo />
    </>
  );
}
