'use client';
import { Button } from '@/components/ui/button';
import { useCarrito } from '@/stores/carrito';
import { VaciarCarrito } from './VaciarCarrito';

// El contenido de /carrito: las líneas, el total y los botones.
export function ResumenCarrito() {
  // Un selector por cada dato o acción que se usa.
  // lineas cambia al agregar/quitar; quitar y vaciar nunca cambian.
  // (Con Context, aquí se usaba dispatch({ tipo: 'quitar', … });
  // con Zustand se llama la acción directo: quitar(id).)
  const lineas = useCarrito((s) => s.lineas);
  const quitar = useCarrito((s) => s.quitar);
  const vaciar = useCarrito((s) => s.vaciar);

  // Dato derivado: se calcula de las líneas, no se guarda en el
  // store. React Compiler lo memoriza solo (no hace falta useMemo).
  const total = lineas.reduce(
    (suma, l) => suma + l.producto.price * l.cantidad,
    0,
  );

  if (lineas.length === 0) return <p>Tu carrito está vacío.</p>;

  return (
    <aside className="flex flex-col items-start gap-2">
      <p>Total: ${total.toFixed(2)}</p>
      <ul className="list-disc space-y-1 pl-6">
        {lineas.map(({ producto, cantidad }) => (
          <li key={producto.id}>
            {producto.title} × {cantidad}{' '}
            <Button
              variant="outline"
              size="sm"
              onClick={() => quitar(producto.id)}
            >
              Quitar
              <span className="sr-only"> {producto.title}</span>
            </Button>
          </li>
        ))}
      </ul>
      {/* Clase 6: pide confirmación en un diálogo */}
      <VaciarCarrito onVaciar={vaciar} />
    </aside>
  );
}
