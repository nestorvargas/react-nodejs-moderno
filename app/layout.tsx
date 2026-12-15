
import type { Metadata } from "next";

import { Suspense } from "react";
import { Menu } from "@/components/Menu";
import { CarritoProvider } from "@/context/CarritoProvider";
import './globals.css'

export const metadata: Metadata = {
  title: "Mi tienda",
  description: "Tienda de productos",
};

export default function RootLayout({
  children,
}: LayoutProps<'/'>){
  return (
    <html lang="es">
      <body>
        <CarritoProvider>
        <h1>Bienvenidos a mi tienda en next JS</h1>
        {/* usePathname lee la URL al pedir la página: con
            cacheComponents tiene que ir dentro de Suspense */}
        <Suspense fallback={<nav className="menu" />}>
          <Menu />
        </Suspense>
        <main>{children}</main>
        </CarritoProvider>
      </body>
    </html>
  )
}
