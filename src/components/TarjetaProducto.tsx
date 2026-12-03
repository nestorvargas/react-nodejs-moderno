
import type { producto } from '../types';

export function TarjetaProducto({ producto }: { producto: producto }) {
  return (
    <div className="tarjeta-producto">
      <h2>{producto.nombre}</h2>
      <p>{producto.descripcion}</p>
      <p>Precio: ${producto.precio}</p>
      <p>Stock: {producto.stock}</p>
    </div>
  );
}
