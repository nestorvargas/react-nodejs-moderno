'use client';

import { useEffect, useRef } from 'react';
import { TODAS } from '../packages/utils/index.ts';

type Props = {
  busqueda: string;
  onBuscar: (texto: string) => void;
  categoria: string;
  categorias: string[];
  onCategoria: (categoria: string) => void;
};

// Formulario controlado: los valores vienen del estado de App
export function Filtros({
  busqueda,
  onBuscar,
  categoria,
  categorias,
  onCategoria,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  // foco en el buscador al aparecer
  useEffect(() => inputRef.current?.focus(), []);

  return (
    <div className="filtros">
      <input
        ref={inputRef}
        value={busqueda}
        onChange={(e) => onBuscar(e.target.value)}
        placeholder="Buscar producto"
        aria-label="Buscar producto"
      />
      <select
        value={categoria}
        onChange={(e) => onCategoria(e.target.value)}
        aria-label="Categoría"
      >
        <option value={TODAS}>Todas las categorías</option>
        {categorias.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}
