'use client';
import type { ReactNode } from 'react';
import { CarritoProvider } from '@/context/CarritoProvider';
import { TemaProvider } from '@/context/TemaProvider';

// Un solo Client Component con todos los proveedores.
// El layout sigue siendo Server Component.
export function Providers({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <TemaProvider>
      <CarritoProvider>{children}</CarritoProvider>
    </TemaProvider>
  );
}
