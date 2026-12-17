import Link from 'next/link';
import { Boletin } from '@/components/Boletin';
import { contarSuscriptores } from '@/lib/suscriptores';

// En caché con la etiqueta 'suscriptores'
async function Contador() {
  const total = await contarSuscriptores();
  return (
    <p className="mb-2">Ya somos {total} en el boletín.</p>
  );
}

export default function Inicio() {
  return (
    <>
      <h2>Bienvenido</h2>
      <p className="mb-2">
        La tienda del curso, ahora con Next.js.
      </p>
      <Link
        href="/productos"
        className="text-blue-700 underline dark:text-blue-300"
      >
        Ver los productos
      </Link>
      <h2>Boletín</h2>
      <Contador />
      <Boletin />
    </>
  );
}
