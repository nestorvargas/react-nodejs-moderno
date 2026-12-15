import { memo } from 'react';
import type { Producto } from '../types';

type Props = {
  producto: Producto;
  onAgregar: (producto: Producto) => void;
};

// memo: no se vuelve a pintar si sus props no cambiaron
export const TarjetaProducto = memo(function TarjetaProducto({
  producto,
  onAgregar,
}: Props) {
  const agotado = producto.stock === 0;
  return (
    <article className="tarjeta">
      <img
        src={producto.thumbnail}
        alt={producto.title}
        width={160}
        height={160}
        loading="lazy"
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
      <button
        type="button"
        disabled={agotado}
        onClick={() => onAgregar(producto)}
      >
        Agregar
      </button>
    </article>
  );
});
