import { LimiteError } from '@/components/LimiteError';
import { ResumenCarrito } from '@/components/ResumenCarrito';
import { TituloPagina } from '@/components/TituloPagina';

export const metadata = { title: 'Carrito · Mi tienda' };

// Página del servidor con un Client Component adentro
export default function PaginaCarrito() {
  return (
    <>
      <TituloPagina>Tu carrito</TituloPagina>
      {/* Clase 7: si el resumen falla al pintarse, el título sigue */}
      <LimiteError seccion="tu carrito">
        <ResumenCarrito />
      </LimiteError>
    </>
  );
}
