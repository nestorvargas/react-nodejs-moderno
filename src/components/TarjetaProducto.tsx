import type { Producto } from '../types';

/**
 * Tarjeta de un producto: imagen, título, precio, stock, oferta y botón Agregar.
 *
 * - Si no hay stock muestra «Agotado» y deshabilita el botón.
 * - Si el descuento es mayor a 10 % muestra la etiqueta de oferta.
 *
 * @param props.producto - Producto validado por Zod.
 */
export function TarjetaProducto({ producto }: { producto: Producto }) {
  return (
    <article className="tarjeta">
      <img src={producto.thumbnail} alt={producto.title} width={160} height={160} loading="lazy" />
      <h3>{producto.title}</h3>
      <p className="precio">${producto.price}</p>
      {producto.stock === 0 ? <p>Agotado</p> : <p>Disponibles: {producto.stock}</p>}
      {producto.discountPercentage > 10 && (
        <span className="oferta">Oferta -{Math.round(producto.discountPercentage)}%</span>
      )}
      <button
        disabled={producto.stock === 0}
        onClick={() => alert(`Agregaste ${producto.title}`)}
      >
        Agregar
      </button>
    </article>
  );
}
