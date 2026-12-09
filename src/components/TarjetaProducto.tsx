
import type { Producto } from '../packages/utils/index.ts';

/**
 * Tarjeta que muestra el nombre, la descripción, el precio y el stock de un producto.
 *
 * @param props.producto - Producto ya validado (créalo con `crearProducto`).
 */
export function TarjetaProducto({ producto }: { producto: Producto }) {
  return (
    <div className="tarjeta-producto">
      <h2>{producto.nombre}</h2>
      <p>{producto.descripcion}</p>
      <p>Precio: ${producto.precio}</p>
      <p>Stock: {producto.stock}</p>
    </div>
  );
}
