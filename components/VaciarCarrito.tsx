'use client';
import dynamic from 'next/dynamic';
import { useRef, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';

// Clase 7 — lazy loading (carga diferida) del diálogo.
//
// El diálogo de confirmación usa Radix (diálogo, foco atrapado,
// bloqueo del scroll): unos 35 KB de JavaScript que se bajaban
// siempre con /carrito, aunque casi nadie pulse «Vaciar carrito».
// Ahora:
//   1. Con la página llega solo el botón (un <Button> normal).
//   2. Al pasar el mouse o llevar el foco al botón (intención de
//      usarlo) se empieza a bajar DialogoVaciar.
//   3. Al hacer clic se muestra; casi siempre ya está descargado.
//
// cargarDialogo: la misma función para precargar y para dynamic().
// import() de JavaScript le dice a Next.js que ese archivo va en
// un "chunk" aparte (code splitting): se pide solo cuando se llama.
const cargarDialogo = () => import('./DialogoVaciar');

// next/dynamic = React.lazy + Suspense, adaptado a Next.js.
// DialogoVaciar es una exportación con nombre: .then la elige.
const DialogoVaciar = dynamic(() =>
  cargarDialogo().then((m) => m.DialogoVaciar),
);

type Props = { onVaciar: () => void };

export function VaciarCarrito({ onVaciar }: Props) {
  const [abierto, setAbierto] = useState(false);
  // usado: el diálogo se pintó alguna vez. Desde entonces queda
  // montado (cerrado), así Radix puede animar el cierre
  const [usado, setUsado] = useState(false);
  // startTransition: si el código todavía no llegó, React deja la
  // página como está (sin fallback) hasta que el diálogo esté listo
  const [, startTransition] = useTransition();
  const boton = useRef<HTMLButtonElement>(null);

  return (
    <>
      <Button
        ref={boton}
        variant="destructive"
        // Lo que antes ponía <DialogTrigger>: el lector anuncia
        // que abre un diálogo y si está abierto
        aria-haspopup="dialog"
        aria-expanded={abierto}
        onPointerEnter={cargarDialogo}
        onFocus={cargarDialogo}
        onClick={() =>
          startTransition(() => {
            setUsado(true);
            setAbierto(true);
          })
        }
      >
        Vaciar carrito
      </Button>
      {usado && (
        <DialogoVaciar
          abierto={abierto}
          onCambiar={setAbierto}
          onVaciar={onVaciar}
          boton={boton}
        />
      )}
    </>
  );
}
