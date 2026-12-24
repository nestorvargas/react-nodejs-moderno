'use client';
import type { RefObject } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type Props = {
  abierto: boolean;
  onCambiar: (abierto: boolean) => void;
  onVaciar: () => void;
  // El botón que abrió el diálogo: ahí vuelve el foco al cerrar
  boton: RefObject<HTMLButtonElement | null>;
};

// Clase 7: el diálogo de «Vaciar carrito», en su propio archivo
// para cargarlo con lazy (ver VaciarCarrito.tsx). Todo lo de
// Radix (Dialog, foco atrapado, bloqueo del scroll) queda en este
// archivo: no se descarga hasta que alguien va a abrirlo.
//
// Dialog de shadcn/ui (hecho con Radix): lleva el foco adentro,
// Esc lo cierra y, al cerrar, el foco vuelve al botón.
export function DialogoVaciar({ abierto, onCambiar, onVaciar, boton }: Props) {
  return (
    // open y onOpenChange: el diálogo es "controlado", su estado
    // vive en VaciarCarrito (el botón que lo abre está allá)
    <Dialog open={abierto} onOpenChange={onCambiar}>
      <DialogContent
        // Sin <DialogTrigger>, Radix no sabe qué botón lo abrió y
        // el foco quedaría en <body> al cerrar: se lo decimos.
        // (Si el botón ya no está en la página, porque el carrito
        // se vació, focus() no hace nada y el foco sigue donde lo
        // dejó ResumenCarrito.)
        onCloseAutoFocus={(evento) => {
          evento.preventDefault();
          boton.current?.focus();
        }}
      >
        <DialogHeader>
          {/* El título es el nombre del diálogo para el lector */}
          <DialogTitle>¿Vaciar el carrito?</DialogTitle>
          <DialogDescription>
            Se quitan todos los productos. No se puede deshacer.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancelar</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="destructive" onClick={onVaciar}>
              Sí, vaciar
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
