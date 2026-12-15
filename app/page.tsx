// Clase 4 · Next.js y arquitectura híbrida: nuevo en esta clase.

/**
 * Página de inicio: la URL /.
 *
 * Server Component. Muestra la bienvenida, el contador de
 * suscriptores (se calcula en el servidor) y el formulario del
 * boletín (corre en el navegador).
 */
import { contarSuscriptores } from "@/lib/suscriptores";
import { Boletin } from "@/components/Boletin";
import Link from "next/link";


/**
 * Cuántos suscriptores tiene el boletín.
 *
 * Server Component async: puede usar await directamente, sin
 * useEffect ni useState, porque corre en el servidor. El número
 * sale de contarSuscriptores, que está en caché con la etiqueta
 * 'suscriptores': cuando alguien se suscribe, la Server Action
 * llama updateTag y este número se vuelve a calcular.
 */
async function Contador(){
  const total = await contarSuscriptores();

  return <p>ya somos {total} suscritos en el boletin</p>;
}

// Sin datos se genera solo una vez
// renderizar menu
/**
 * Página de inicio.
 *
 * Por qué Link y no <a>: Link navega sin recargar la página (el
 * carrito y el menú se conservan) y además Next.js precarga
 * /productos cuando el enlace aparece en pantalla.
 */
export default function Inicio(){
  return (
    <>
      <h2>Bienvenido a mi tienda</h2>
      <p>La tienda ahora se encuentra en next js</p>
      <Link href="/productos">Ver los Productos</Link>
      <Contador />
      <Boletin />
    </>
  )
}
