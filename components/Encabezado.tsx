'use client';
import { useEffect } from 'react';
import { useTema } from '@/context/tema';
import { useCarrito } from '@/stores/carrito';

type Props = { nombre: string };

// Encabezado de todas las páginas: nombre, contador del carrito
// y botón del tema.
export function Encabezado({ nombre }: Props) {
  // Zustand con selector: suma las unidades de todas las líneas.
  // Ejemplo: [{ mascara, cantidad: 2 }, { labial, cantidad: 1 }] → 3
  // El selector devuelve un número: el encabezado solo se vuelve
  // a pintar si ese número cambia, no con cada cambio del store.
  const unidades = useCarrito((s) =>
    s.lineas.reduce((n, l) => n + l.cantidad, 0),
  );
  const { tema, cambiarTema } = useTema(); // Context

  // Efecto: sincroniza el título de la pestaña con el carrito
  useEffect(() => {
    document.title = `${nombre} (${unidades})`;
  }, [nombre, unidades]);

  return (
    <header className="flex items-center gap-4 py-2">
      <h1 className="mr-auto text-3xl font-bold">{nombre}</h1>
      <span>🛒 {unidades}</span>
      <button type="button" onClick={cambiarTema}>
        {tema === 'claro' ? '🌙 Oscuro' : '☀️ Claro'}
      </button>
    </header>
  );
}
