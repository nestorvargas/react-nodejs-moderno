'use client';
import { useEffect } from 'react';
import { useCarrito } from '@/stores/carrito';
import { BotonTema } from './BotonTema';

type Props = { nombre: string };

// Encabezado de todas las páginas: nombre, contador del carrito
// y botón del tema (clase 6: BotonTema con next-themes).
export function Encabezado({ nombre }: Props) {
  // Zustand con selector: suma las unidades de todas las líneas
  const unidades = useCarrito((s) =>
    s.lineas.reduce((n, l) => n + l.cantidad, 0),
  );

  // Efecto: sincroniza el título de la pestaña con el carrito
  useEffect(() => {
    document.title = `${nombre} (${unidades})`;
  }, [nombre, unidades]);

  return (
    <header className="flex items-center gap-4 py-2">
      {/* font-titulos y decoration-marca salen del @theme */}
      <h1 className="mr-auto font-titulos text-3xl font-bold underline decoration-marca decoration-4">
        {nombre}
      </h1>
      {/* role="status": el lector anuncia el nuevo número al
          agregar. El emoji es decorativo (aria-hidden) */}
      <span role="status">
        <span aria-hidden="true">🛒</span>
        <span className="sr-only">
          Productos en el carrito:
        </span>{' '}
        {unidades}
      </span>
      <BotonTema />
    </header>
  );
}
