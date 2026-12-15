// Clase 3 · React a profundidad (tarjeta con memo y onAgregar).
// Clase 4: pasa a Server Component; el botón es BotonAgregar.
/**
 * Tarjeta de un producto del catálogo.
 *
 * Server Component (sin 'use client'): se arma en el servidor.
 * Solo BotonAgregar, que necesita el clic y el carrito, corre en
 * el navegador. Así llega menos JavaScript al navegador.
 */
import Image from 'next/image';
import type { Producto } from '@/types';
import { BotonAgregar } from './BotonAgregar';

/** Props de TarjetaProducto. */
type Props = {
  producto: Producto;
};

// Server Component: solo muestra datos.
// BotonAgregar es la única parte que corre en el navegador.
/**
 * @param props.producto - El producto que se muestra (ya
 *   validado con Zod en lib/productos.ts).
 */
export function TarjetaProducto({ producto }: Props) {
  const agotado = producto.stock === 0;

  return (
    <article className="tarjeta">
      {/* Image de Next.js y no <img>: entrega la imagen con el tamaño y
          el formato adecuados, la carga solo cuando se acerca a la
          pantalla y evita saltos porque conoce width y height. El
          dominio está permitido en next.config.ts. */}
      <Image
        src={producto.thumbnail}
        alt={producto.title}
        width={160}
        height={160}
      />
      <h3>{producto.title}</h3>
      <p className="precio">${producto.price}</p>
      <p>
        {agotado ? 'Agotado' : `Disponibles: ${producto.stock}`}
      </p>
      {/* && pinta la oferta solo si el descuento es mayor a 10 %. */}
      {producto.discountPercentage > 10 && (
        <span className="oferta">
          Oferta -{Math.round(producto.discountPercentage)}%
        </span>
      )}
      {/* Se le pasa el producto (datos), no una función: un Server
          Component no puede pasarle funciones a un Client Component. */}
      <BotonAgregar producto={producto} />
    </article>
  );
}
