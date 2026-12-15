// Pendiente: resumen del carrito
import { ResumenCarrito } from "@/components/ResumenCarrito"

export const metadata = {
  title: 'Carrito - Compra',
  description: 'Carrito de mi tienda'
}

//Server Component

export default function Carrito(){
  return(
    <>
      <h2>Carrito de compra</h2>
      <ResumenCarrito></ResumenCarrito>
    </>
  )
}
