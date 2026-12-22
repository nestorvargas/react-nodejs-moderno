'use client';
import {
  Heart,
  House,
  type LucideIcon,
  Package,
  Search,
  ShoppingCart,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

// ─────────────────────────────────────────────────────────────
// El menú principal, con el estilo de Material Design 3
// (la «barra de navegación» de Google), hecho solo con Tailwind:
//   - Una superficie con esquinas redondeadas y una sombra suave
//     (en Material se llama «elevación»).
//   - El enlace actual lleva un «indicador activo»: una píldora
//     de color detrás del ícono y el texto.
//   - Al pasar el mouse aparece una «capa de estado»: un tono
//     transparente encima, sin cambiar el color del texto.
// ─────────────────────────────────────────────────────────────

type Enlace = { href: string; texto: string; icono: LucideIcon };

// Organizado en dos grupos: explorar la tienda y lo que es del
// usuario. Para agregar una página, se agrega aquí y listo.
const grupos: { nombre: string; enlaces: Enlace[] }[] = [
  {
    nombre: 'Tienda',
    enlaces: [
      { href: '/', texto: 'Inicio', icono: House },
      { href: '/productos', texto: 'Productos', icono: Package },
      { href: '/buscar', texto: 'Buscar', icono: Search },
    ],
  },
  {
    nombre: 'Lo mío',
    enlaces: [
      { href: '/deseos', texto: 'Deseos', icono: Heart },
      { href: '/carrito', texto: 'Carrito', icono: ShoppingCart },
    ],
  },
];

// ¿El enlace es la página actual? El inicio solo con «/» exacto;
// los demás también en sus subrutas (/productos/5 → Productos).
function esActual(ruta: string, href: string) {
  if (href === '/') return ruta === '/';
  return ruta === href || ruta.startsWith(`${href}/`);
}

// Client Component: usePathname lee la ruta actual en el navegador.
export function Menu() {
  const ruta = usePathname();

  return (
    // aria-label: el lector de pantalla dice «navegación Principal»
    <nav
      aria-label="Principal"
      className="mb-6 rounded-3xl bg-slate-100 p-2 shadow-sm ring-1 ring-black/5 dark:bg-slate-800 dark:ring-white/10"
    >
      {/* En pantallas chicas: ícono arriba y texto abajo (como la
          barra inferior de Android); desde sm, en una fila. */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        {grupos.map((grupo, i) => (
          <ul
            key={grupo.nombre}
            // El nombre del grupo solo lo oye el lector de pantalla
            aria-label={grupo.nombre}
            className={cn(
              'grid grid-flow-col auto-cols-fr gap-1 sm:flex',
              // Una línea divide los dos grupos en pantallas grandes
              i > 0 &&
                'sm:ml-auto sm:border-l sm:border-black/10 sm:pl-2 dark:sm:border-white/15',
            )}
          >
            {grupo.enlaces.map(({ href, texto, icono: Icono }) => (
              <li key={href}>
                <Link
                  href={href}
                  // aria-current="page": «página actual» para el
                  // lector; la píldora de color lo muestra a la vista
                  aria-current={esActual(ruta, href) ? 'page' : undefined}
                  className={cn(
                    // Forma: píldora (rounded-full), como en Material 3
                    'group flex flex-col items-center gap-1 rounded-full px-4 py-2 text-xs font-medium sm:flex-row sm:gap-2 sm:text-sm',
                    // Colores normales (anulan el color de <a> de globals.css)
                    'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white',
                    // Capa de estado al pasar el mouse
                    'hover:bg-slate-900/[0.08] dark:hover:bg-white/[0.08]',
                    // Indicador activo
                    'aria-[current=page]:bg-blue-200 aria-[current=page]:text-blue-950 dark:aria-[current=page]:bg-blue-900 dark:aria-[current=page]:text-blue-50',
                    // Foco visible con el teclado
                    'outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-100 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-slate-800',
                    // Animación corta, solo si el usuario no pidió menos movimiento
                    'motion-safe:transition-colors motion-safe:duration-200',
                  )}
                >
                  {/* El ícono es decorativo: el texto ya dice a dónde va */}
                  <Icono
                    aria-hidden="true"
                    className="size-5 shrink-0"
                  />
                  {texto}
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </nav>
  );
}
