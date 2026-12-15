'use client';
// Clase 3 · React a profundidad (useRef y useEffect).
// Clase 4: se le agregó 'use client' para usarlo en Next.js. Aún no se usa.

/**
 * Buscador y selector de categoría (de la clase 3). Todavía no
 * se usa en Next.js.
 *
 * Client Component: maneja eventos (onChange) y usa useRef y
 * useEffect.
 */

import { useEffect, useRef } from 'react';
import { TODAS } from '../packages/utils/index.ts';

/**
 * Props de Filtros.
 * - busqueda / onBuscar: el texto del buscador y cómo cambiarlo.
 * - categoria / onCategoria: la categoría elegida y cómo cambiarla.
 * - categorias: las opciones del select.
 */
type Props = {
  busqueda: string;
  onBuscar: (texto: string) => void;
  categoria: string;
  categorias: string[];
  onCategoria: (categoria: string) => void;
};

// Formulario controlado: los valores vienen del estado de App
/**
 * Por qué controlado: el texto y la categoría viven en el estado
 * del padre, así el padre puede filtrar la lista con ellos. Los
 * campos solo muestran esos valores y avisan cada cambio.
 */
export function Filtros({
  busqueda,
  onBuscar,
  categoria,
  categorias,
  onCategoria,
}: Props) {
  // useRef guarda una referencia al <input> real del DOM sin
  // provocar nuevos renders; con ella se le da el foco.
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
