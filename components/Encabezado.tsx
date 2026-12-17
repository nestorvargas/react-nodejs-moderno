'use client';
import { useEffect } from 'react';
import { useCarrito } from '@/context/carrito';
import { useTema } from '@/context/tema';

type Props = { nombre: string };

export function Encabezado({ nombre }: Props) {
  const { items } = useCarrito(); // el carrito, sin props
  const { tema, cambiarTema } = useTema(); // el tema, sin props

  // efecto: sincroniza el título de la pestaña con el carrito
  useEffect(() => {
    document.title = `${nombre} (${items.length})`;
  }, [nombre, items.length]);

  return (
    <header className="flex items-center gap-4 py-2">
      <h1 className="mr-auto text-3xl font-bold">{nombre}</h1>
      <span>🛒 {items.length}</span>
      <button type="button" onClick={cambiarTema}>
        {tema === 'claro' ? '🌙 Oscuro' : '☀️ Claro'}
      </button>
    </header>
  );
}
