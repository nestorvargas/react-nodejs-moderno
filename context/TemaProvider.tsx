'use client';

import { useState, type ReactNode } from 'react';
import { TemaContext, type Tema } from './tema';

// Guarda el tema con useState y lo reparte
// a todo lo que tenga adentro (children)
export function TemaProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [tema, setTema] = useState<Tema>('claro');
  const cambiarTema = () =>
    setTema((t) => (t === 'claro' ? 'oscuro' : 'claro'));
  return (
    <TemaContext value={{ tema, cambiarTema }}>
      {children}
    </TemaContext>
  );
}
