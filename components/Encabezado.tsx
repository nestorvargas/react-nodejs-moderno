'use client';
import { ShoppingBag, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';
import { unidadesDe } from '@/packages/utils';
import { useCarrito } from '@/stores/carrito';
import { BotonTema } from './BotonTema';

type Props = { nombre: string };

// ─────────────────────────────────────────────────────────────
// Encabezado de todas las páginas: logo, carrito y tema.
// Diseño (mejora de la clase 7): una barra flotante translúcida
//   - sticky: se queda arriba al hacer scroll, sin tapar la página
//     (top-3 la separa un poco del borde)
//   - backdrop-blur + fondo semitransparente: lo que pasa por
//     debajo se ve borroso ("vidrio esmerilado")
//   - la misma forma de píldora y anillo suave que el menú, y el
//     mismo degradado azul que la portada en el logo
// ─────────────────────────────────────────────────────────────
export function Encabezado({ nombre }: Props) {
  // Zustand con selector: suma las unidades de todas las líneas
  // (clase 7: con unidadesDe, la misma función que se prueba sola)
  const unidades = useCarrito((s) => unidadesDe(s.lineas));

  // Efecto: sincroniza el título de la pestaña con el carrito
  useEffect(() => {
    document.title = `${nombre} (${unidades})`;
  }, [nombre, unidades]);

  return (
    <header
      className="sticky top-3 z-40 mb-3 flex items-center gap-3 rounded-full
        bg-white/75 py-2 pr-2 pl-2 shadow-sm ring-1 ring-black/5
        backdrop-blur-md sm:pl-3 dark:bg-slate-900/70 dark:ring-white/10"
    >
      {/* El h1 sigue siendo «Mi tienda» (el lector lo anuncia
          igual); ahora además es un enlace al inicio, como el logo
          de casi cualquier tienda */}
      <h1 className="mr-auto">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-full pr-3
            outline-none focus-visible:ring-2 focus-visible:ring-blue-600
            dark:focus-visible:ring-blue-300"
        >
          {/* La pastilla del logo: el degradado de la portada.
              Decorativa: el nombre ya dice qué es */}
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center
              rounded-2xl bg-linear-to-br from-blue-700 via-blue-800
              to-indigo-900 text-white shadow-md
              motion-safe:transition-transform group-hover:-rotate-6"
          >
            <ShoppingBag className="size-5" />
          </span>
          {/* Texto en degradado: bg-clip-text recorta el fondo a la
              forma de las letras y text-transparent deja verlo.
              Tonos oscuros en claro y claros en oscuro: contraste */}
          <span
            className="bg-linear-to-r from-blue-700 to-indigo-700
              bg-clip-text font-titulos text-2xl font-bold
              text-transparent dark:from-blue-300 dark:to-indigo-300"
          >
            {nombre}
          </span>
        </Link>
      </h1>

      {/* El carrito: ahora una píldora que lleva a /carrito.
          El nombre del enlace se arma con el texto sr-only y el
          contador: «Ver el carrito. Productos en el carrito: 2» */}
      <Link
        href="/carrito"
        className="flex h-10 items-center gap-2 rounded-full
          bg-slate-100 px-3 text-slate-700 outline-none
          hover:bg-slate-200 hover:text-slate-900
          focus-visible:ring-2 focus-visible:ring-blue-600
          dark:bg-slate-800 dark:text-slate-200
          dark:hover:bg-slate-700 dark:hover:text-white
          dark:focus-visible:ring-blue-300 motion-safe:transition-colors"
      >
        <ShoppingCart aria-hidden="true" className="size-5" />
        <span className="sr-only">Ver el carrito.</span>
        {/* role="status": el lector anuncia el nuevo número al
            agregar. Esta zona NO cambia de elemento: un lector solo
            anuncia cambios en una zona que ya existía */}
        <span role="status" className="flex">
          <span className="sr-only">Productos en el carrito: </span>
          {/* key={unidades}: React crea la burbuja de nuevo cada
              vez que cambia el número, y así la animación «rebote»
              vuelve a correr (solo con motion-safe) */}
          <span
            key={unidades}
            className="flex h-6 min-w-6 items-center justify-center
              rounded-full bg-blue-700 px-1.5 text-xs font-semibold
              text-white tabular-nums motion-safe:animate-rebote
              dark:bg-blue-300 dark:text-blue-950"
          >
            {unidades}
          </span>
        </span>
      </Link>

      <BotonTema />
    </header>
  );
}
