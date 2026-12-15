'use client';
// Clase 3 · React a profundidad (useContext y useEffect).
// Clase 4: se le agregó 'use client' para usarlo en Next.js. Aún no se usa.

/**
 * Encabezado con el nombre, el número de productos del carrito y
 * el botón de tema. Viene de la clase 3 y todavía no se usa en
 * Next.js (falta poner TemaProvider en el layout).
 *
 * Client Component: usa useEffect y lee dos contextos.
 */

import { useEffect } from 'react';
import { useCarrito } from '../context/carrito';
import { useTema } from '../context/tema';

/** Props de Encabezado. */
type Props = { nombre: string };

/**
 * @param props.nombre - Nombre de la tienda: va en el <h1> y en
 *   el título de la pestaña.
 *
 * Por qué useEffect para el título: document solo existe en el
 * navegador, y cambiar el título de la pestaña es un «efecto»
 * por fuera de lo que React pinta. El arreglo de dependencias
 * hace que solo se ejecute cuando cambia el nombre o el carrito.
 */
export function Encabezado({ nombre }: Props) {
  const { items } = useCarrito(); // el carrito, sin props
  const { tema, cambiarTema } = useTema(); // el tema, sin props

  // efecto: sincroniza el título de la pestaña con el carrito
  useEffect(() => {
    document.title = `${nombre} (${items.length})`;
  }, [nombre, items.length]);

  return (
    <header className="encabezado">
      <h1>{nombre}</h1>
      <span>🛒 {items.length}</span>
      <button type="button" onClick={cambiarTema}>
        {tema === 'claro' ? '🌙 Oscuro' : '☀️ Claro'}
      </button>
    </header>
  );
}
