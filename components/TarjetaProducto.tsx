import Image from 'next/image';
import type { Producto } from '@/types';
import { BotonAgregar } from './BotonAgregar';

type Props = {
  producto: Producto;
};

// Server Component: solo muestra datos.
// BotonAgregar es la única parte que corre en el navegador.
export function TarjetaProducto({ producto }: Props) {
  const agotado = producto.stock === 0;

  return (
    <article className="tarjeta">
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
      {producto.discountPercentage > 10 && (
        <span className="oferta">
          Oferta -{Math.round(producto.discountPercentage)}%
        </span>
      )}
      <BotonAgregar producto={producto} />
    </article>
  );
}
