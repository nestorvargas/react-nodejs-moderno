import { ResumenCarrito } from '@/components/ResumenCarrito';

export const metadata = { title: 'Carrito · Mi tienda' };

// Página del servidor con un Client Component adentro
export default function PaginaCarrito() {
  return (
    <>
      <h2>Tu carrito</h2>
      <ResumenCarrito />
    </>
  );
}
