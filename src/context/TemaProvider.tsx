
// proveedor de tema: Guarda el tema y lo reparte en la app

import { useState } from 'react';
import type { ReactNode } from 'react';
import { TemaContext, type Tema } from './temaContexto.ts';

export const TemaProvider = ({ children }: { children: ReactNode }) => {
  const [tema, setTema] = useState<Tema>('blanco');

  // aleterna si es claro pas a oscuro y viceversa

  const cambiarTema = (nuevoTema: Tema) => {
    setTema(nuevoTema);
  }

  return (
    <TemaContext.Provider value={{ tema, cambiarTema }}>
      {children}
    </TemaContext.Provider>
  );
}
