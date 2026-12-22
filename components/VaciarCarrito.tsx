'use client';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

type Props = { onVaciar: () => void };

// Pide confirmación antes de vaciar el carrito (Dialog de
// shadcn/ui, hecho con Radix): lleva el foco adentro, Esc lo
// cierra y, al cerrar, el foco vuelve al botón que lo abrió.
export function VaciarCarrito({ onVaciar }: Props) {
  return (
    <Dialog>
      {/* asChild: el Trigger usa nuestro Button, no otro botón */}
      <DialogTrigger asChild>
        <Button variant="destructive">Vaciar carrito</Button>
      </DialogTrigger>
      <DialogContent>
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
