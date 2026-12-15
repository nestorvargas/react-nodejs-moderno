
import { contarSuscriptores } from "@/lib/suscriptores";
import { Boletin } from "@/components/Boletin";
import Link from "next/link";


async function Contador(){
  const total = await contarSuscriptores();

  return <p>ya somos {total} suscritos en el boletin</p>;
}

// Sin datos se genera solo una vez
// renderizar menu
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
