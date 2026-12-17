import Image from 'next/image';
import Link from 'next/link';
import type { Producto } from '@/types';
import { BotonAgregar } from './BotonAgregar';
import { BotonDeseo } from './BotonDeseo';
import { PrecioCop } from './PrecioCop';

type Props = { producto: Producto };

// La tarjeta de un producto. Sin 'use client': en /productos corre
// en el servidor; importada desde BuscadorEnVivo, en el navegador.
// Adentro lleva tres Client Components: PrecioCop, BotonAgregar
// y BotonDeseo.
export function TarjetaProducto({ producto }: Props) {
  const agotado = producto.stock === 0;
  return (
    <article
      className="flex flex-col gap-1.5 rounded-xl border
        p-4"
    >
      <Image
        src={producto.thumbnail}
        alt={producto.title}
        width={160}
        height={160}
        className="aspect-square w-full object-contain"
      />
      <h3 className="font-semibold hover:underline">
        <Link href={`/productos/${producto.id}`}>
          {producto.title}
        </Link>
      </h3>
      <p className="font-semibold">${producto.price}</p>
      {/* El precio convertido a pesos (TanStack Query) */}
      <PrecioCop usd={producto.price} />
      <p>
        {agotado ? 'Agotado' : `Disponibles: ${producto.stock}`}
      </p>
      {producto.discountPercentage > 10 && (
        <span
          className="self-start rounded-md bg-red-600 px-2
            text-sm text-white"
        >
          Oferta -{Math.round(producto.discountPercentage)}%
        </span>
      )}
      {/* Carrito (Zustand) y deseos (TanStack Query) */}
      <BotonAgregar producto={producto} />
      <BotonDeseo id={producto.id} />
    </article>
  );
}
