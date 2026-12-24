import { ApiFalsa } from '@/components/ApiFalsa';
import { LimiteError } from '@/components/LimiteError';
import { BuscadorEnVivo } from '@/components/BuscadorEnVivo';
import { TituloPagina } from '@/components/TituloPagina';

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
      <TituloPagina>Buscar productos</TituloPagina>
      {/* Clase 7: con NEXT_PUBLIC_API_FALSA=1 (solo en pnpm dev)
          el buscador usa la API falsa de mocks/. Sin la variable,
          ApiFalsa no hace nada. Ver docs/api-falsa-buscador.md */}
      <ApiFalsa>
        <LimiteError seccion="el buscador">
          <BuscadorEnVivo />
        </LimiteError>
      </ApiFalsa>
    </>
  );
}
