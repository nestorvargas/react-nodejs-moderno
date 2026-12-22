import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Producto } from '@/types';
import { BotonAgregar } from './BotonAgregar';
import { BotonDeseo } from './BotonDeseo';
import { EtiquetaOferta } from './EtiquetaOferta';
import { PrecioCop } from './PrecioCop';

type Props = { producto: Producto };

// La tarjeta de un producto, armada con Card de shadcn/ui.
// Sigue sin 'use client': los Client Components van adentro.
export function TarjetaProducto({ producto }: Props) {
  const agotado = producto.stock === 0;
  return (
    // transition + hover: sombra suave al pasar el mouse.
    // motion-safe: solo anima si el sistema no pide menos
    // movimiento.
    <Card className="h-full transition-shadow hover:shadow-lg motion-safe:animate-aparecer">
      <CardHeader>
        <Image
          src={producto.thumbnail}
          alt={producto.title}
          width={160}
          height={160}
          className="aspect-square w-full object-contain"
        />
        <CardTitle>
          <h3 className="font-semibold hover:underline">
            <Link href={`/productos/${producto.id}`}>
              {producto.title}
            </Link>
          </h3>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-1">
        <p className="font-semibold">${producto.price}</p>
        <PrecioCop usd={producto.price} />
        {agotado ? (
          <Badge variant="destructive">Agotado</Badge>
        ) : (
          <p>Disponibles: {producto.stock}</p>
        )}
        {producto.discountPercentage > 10 && (
          <EtiquetaOferta
            porcentaje={producto.discountPercentage}
          />
        )}
      </CardContent>
      {/* mt-auto: el pie queda abajo aunque el título sea corto */}
      <CardFooter className="mt-auto flex-wrap gap-2">
        <BotonAgregar producto={producto} />
        <BotonDeseo id={producto.id} nombre={producto.title} />
      </CardFooter>
    </Card>
  );
}
