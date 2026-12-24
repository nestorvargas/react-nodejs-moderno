'use client';
import { ArrowRight, Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { totalDe, unidadesDe, type Linea } from '@/packages/utils';
import { useCarrito } from '@/stores/carrito';
import { PrecioCop } from './PrecioCop';
import { VaciarCarrito } from './VaciarCarrito';

// El contenido de /carrito: las líneas, el resumen y los botones.
//
// Clase 7:
//   - cada línea tiene «−» y «+» para cambiar de a una unidad
//     («+» se desactiva al llegar al stock)
//   - el total es un role="status": el lector anuncia el nuevo
//     total cada vez que cambia, sin mover el foco
//   - al quitar una línea (o vaciar), el botón pulsado desaparece:
//     el foco se lleva a un lugar con sentido en vez de perderse
//   - diseño: tarjetas por producto y un panel de resumen con la
//     superficie gris de la portada (estilo Material 3)

// Foco visible igual al de la portada (y su versión oscura)
const foco =
  'outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-slate-900';

// Dinero con dos decimales: 22.5 → '$22.50'
const usd = (valor: number) => `$${valor.toFixed(2)}`;

export function ResumenCarrito() {
  // Un selector por cada dato o acción que se usa.
  // lineas cambia al agregar/quitar; las acciones nunca cambian.
  // (Con Context, aquí se usaba dispatch({ tipo: 'quitar', … });
  // con Zustand se llama la acción directo: quitar(id).)
  const lineas = useCarrito((s) => s.lineas);
  const quitar = useCarrito((s) => s.quitar);
  const restar = useCarrito((s) => s.restar);
  const vaciar = useCarrito((s) => s.vaciar);

  // Referencias a los dos lugares a donde puede ir el foco
  const lista = useRef<HTMLUListElement>(null);
  const estado = useRef<HTMLParagraphElement>(null);

  // Datos derivados: se calculan de las líneas, no se guardan en
  // el store. React Compiler los memoriza solo (sin useMemo).
  const total = totalDe(lineas);
  const unidades = unidadesDe(lineas);
  const vacio = lineas.length === 0;

  // Cambia el carrito y luego mueve el foco.
  // flushSync obliga a React a pintar YA el cambio: sin él, al
  // llamar a focus() la lista todavía tendría la línea quitada.
  function cambiarYEnfocar(cambio: () => void) {
    flushSync(cambio);
    // ¿Quedan líneas? El foco va a la lista (el lector dice
    // «Productos del carrito, lista, N elementos»); si no, al
    // mensaje de carrito vacío.
    (useCarrito.getState().lineas.length > 0
      ? lista.current
      : estado.current
    )?.focus();
  }

  return (
    // Primero móvil: una columna (el resumen queda debajo).
    // En pantallas grandes, dos: productos | resumen.
    <div
      className={cn(
        'grid grid-cols-1 items-start gap-6',
        !vacio && 'lg:grid-cols-[1fr_20rem]',
      )}
    >
      {/* Con el carrito vacío este lugar queda en false: React
          sigue reconociendo el panel de abajo como el MISMO
          elemento, y la zona role="status" no se pierde */}
      {!vacio && (
        <ul
          ref={lista}
          tabIndex={-1}
          aria-label="Productos del carrito"
          className={cn('flex flex-col gap-3 rounded-3xl', foco)}
        >
          {lineas.map((linea) => (
            <LineaCarrito
              key={linea.producto.id}
              linea={linea}
              // Si era la última unidad, la línea (y su botón)
              // desaparece: entonces también hay que mover el foco
              onRestar={() =>
                linea.cantidad > 1
                  ? restar(linea.producto.id)
                  : cambiarYEnfocar(() => restar(linea.producto.id))
              }
              onQuitar={() =>
                cambiarYEnfocar(() => quitar(linea.producto.id))
              }
            />
          ))}
        </ul>
      )}

      {/* El panel de resumen (o el estado vacío). sticky: en
          pantallas grandes acompaña al hacer scroll por la lista */}
      <section
        aria-labelledby="resumen-carrito"
        className={cn(
          'flex flex-col gap-4 rounded-3xl bg-slate-100 p-6 dark:bg-slate-800',
          vacio ? 'items-center py-12 text-center' : 'lg:sticky lg:top-24',
        )}
      >
        {vacio && (
          // Ícono en pastilla, como los atajos de la portada
          <span className="grid size-12 place-items-center rounded-2xl bg-blue-200 text-blue-950 dark:bg-blue-900 dark:text-blue-50">
            <ShoppingCart aria-hidden="true" className="size-6" />
          </span>
        )}
        <h3 id="resumen-carrito" className="text-lg font-semibold">
          {vacio ? 'Aún no hay productos' : 'Resumen'}
        </h3>

        {!vacio && (
          <>
            <p className="flex justify-between text-sm text-muted-foreground">
              <span>Productos</span>
              <span className="tabular-nums">
                {unidades} {unidades === 1 ? 'unidad' : 'unidades'}
              </span>
            </p>
            {/* Separador aparte: si el borde fuera del total, se
                curvaría con el redondeo de su anillo de foco */}
            <div
              aria-hidden="true"
              className="h-px bg-slate-300 dark:bg-slate-600"
            />
          </>
        )}

        {/* Siempre en la página (aunque el carrito esté vacío): una
            zona role="status" que aparece y desaparece no se anuncia.
            tabIndex={-1}: se le puede dar el foco desde el código,
            pero no entra en el recorrido con Tab. */}
        <p
          ref={estado}
          role="status"
          tabIndex={-1}
          className={cn(
            'rounded-md',
            foco,
            !vacio && 'flex items-baseline justify-between',
          )}
        >
          {vacio ? (
            'Tu carrito está vacío.'
          ) : (
            <>
              <span className="font-medium">Total: </span>
              <span className="text-2xl font-bold tabular-nums">
                {usd(total)}
              </span>
            </>
          )}
        </p>

        {vacio ? (
          // Botón-enlace en píldora (el mismo de la portada)
          <Link
            href="/productos"
            className={cn(
              'inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3 text-sm font-medium text-white hover:bg-blue-800 hover:text-white dark:bg-blue-300 dark:text-blue-950 dark:hover:bg-blue-200 dark:hover:text-blue-950 motion-safe:transition-colors',
              foco,
            )}
          >
            Ver los productos
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        ) : (
          <>
            {/* El total en pesos (misma tasa compartida que las
                tarjetas: no hace otra petición) */}
            <PrecioCop usd={total} />
            {/* Clase 6: pide confirmación en un diálogo */}
            <VaciarCarrito onVaciar={() => cambiarYEnfocar(vaciar)} />
            <Link
              href="/productos"
              className={cn(
                'inline-flex items-center gap-1 self-center rounded-md text-sm font-medium text-blue-700 hover:underline dark:text-blue-300',
                foco,
              )}
            >
              Seguir comprando
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </>
        )}
      </section>
    </div>
  );
}

type PropsLinea = {
  linea: Linea;
  onRestar: () => void;
  onQuitar: () => void;
};

// Una línea del carrito: foto, nombre, precio, cantidad y subtotal
function LineaCarrito({ linea, onRestar, onQuitar }: PropsLinea) {
  const { producto, cantidad } = linea;
  const agregar = useCarrito((s) => s.agregar);
  const tope = cantidad >= producto.stock;

  return (
    <li className="flex gap-4 rounded-3xl bg-card p-3 text-card-foreground ring-1 ring-black/5 sm:p-4 dark:ring-white/10 motion-safe:animate-aparecer">
      {/* Foto sobre la superficie gris (las fotos de dummyjson
          tienen fondo transparente) */}
      <Image
        src={producto.thumbnail}
        alt={producto.title}
        width={80}
        height={80}
        className="size-20 shrink-0 rounded-2xl bg-slate-100 object-contain dark:bg-slate-800"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-semibold text-pretty">
              <Link
                href={`/productos/${producto.id}`}
                className={cn('rounded-sm text-foreground hover:underline', foco)}
              >
                {producto.title}
              </Link>
            </h3>
            <p className="text-sm text-muted-foreground">
              {usd(producto.price)} c/u
            </p>
          </div>
          {/* Subtotal de la línea */}
          <p className="font-semibold tabular-nums">
            <span className="sr-only">Subtotal: </span>
            {usd(producto.price * cantidad)}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Selector de cantidad en una píldora */}
          <div className="inline-flex items-center gap-1 rounded-full bg-slate-100 p-1 dark:bg-slate-800">
            {/* Botones de solo ícono: el nombre accesible va en
                aria-label y dice qué producto cambian */}
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Una unidad menos de ${producto.title}`}
              className="rounded-full"
              onClick={onRestar}
            >
              <Minus aria-hidden="true" />
            </Button>
            <span className="min-w-8 text-center text-sm font-semibold tabular-nums">
              <span className="sr-only">Cantidad: </span>
              {cantidad}
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Una unidad más de ${producto.title}`}
              // aria-disabled y no disabled: un botón con disabled
              // pierde el foco justo al pulsarlo (queda en <body>).
              // El clic de más no hace nada: el store tiene el tope.
              aria-disabled={tope}
              className="rounded-full aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
              onClick={() => agregar(producto)}
            >
              <Plus aria-hidden="true" />
            </Button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-destructive"
            onClick={onQuitar}
          >
            <Trash2 aria-hidden="true" />
            Quitar
            <span className="sr-only"> {producto.title}</span>
          </Button>
        </div>

        {/* El botón gris no basta: el aviso también va en texto */}
        {tope && (
          <p className="text-xs text-muted-foreground">
            No hay más en stock
          </p>
        )}
      </div>
    </li>
  );
}
