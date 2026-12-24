import { ArrowRight, SearchX } from 'lucide-react';
import Link from 'next/link';
import { TituloPagina } from '@/components/TituloPagina';

export const metadata = { title: 'Página no encontrada · Mi tienda' };

// Clase 7: la página 404 de toda la tienda. Se muestra cuando una
// URL no existe (/hola) o cuando una página llama a notFound().
// Sin este archivo, Next.js muestra su 404 en inglés.
// No es un error boundary: un 404 es un error ESPERADO (la URL
// está mal), no un fallo del código. Por eso es Server Component.
// /productos/[id] tiene su propio not-found.tsx, más específico.
export default function NoEncontrada() {
  return (
    <section className="flex flex-col items-start gap-3 rounded-3xl bg-slate-100 p-6 sm:p-10 dark:bg-slate-800">
      <span className="grid size-12 place-items-center rounded-2xl bg-blue-200 text-blue-950 dark:bg-blue-900 dark:text-blue-50">
        <SearchX aria-hidden="true" className="size-6" />
      </span>
      <TituloPagina className="mb-0">Esta página no existe</TituloPagina>
      <p className="text-muted-foreground">
        Revisa la dirección o busca lo que necesitas en el catálogo.
      </p>
      <Link
        href="/productos"
        className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3 text-sm font-medium text-white outline-none hover:bg-blue-800 hover:text-white focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-300 dark:text-blue-950 dark:hover:bg-blue-200 dark:hover:text-blue-950 motion-safe:transition-colors"
      >
        Ver los productos
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </section>
  );
}
