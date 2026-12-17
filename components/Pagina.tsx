'use client';
import type { ReactNode } from 'react';
import { useTema } from '@/context/tema';

// Pone la clase del tema: con ella funciona dark:
export function Pagina({ children }: { children: ReactNode }) {
  const { tema } = useTema();
  return (
    <div
      className={`${tema} min-h-screen bg-white
        text-neutral-900 dark:bg-neutral-900
        dark:text-neutral-50 dark:scheme-dark`}
    >
      <main className="mx-auto max-w-5xl p-4">{children}</main>
    </div>
  );
}
