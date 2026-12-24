import { LimiteError } from '@/components/LimiteError';
import { ListaDeseos } from '@/components/ListaDeseos';
import { TituloPagina } from '@/components/TituloPagina';

export const metadata = { title: 'Deseos · Mi tienda' };

// /deseos: página del servidor (sin 'use client').
// La lista la pide el navegador, dentro de ListaDeseos.
export default function PaginaDeseos() {
  return (
    <>
      <TituloPagina>Tu lista de deseos</TituloPagina>
      <LimiteError seccion="tu lista de deseos">
        <ListaDeseos />
      </LimiteError>
    </>
  );
}
