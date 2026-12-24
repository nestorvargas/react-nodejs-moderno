'use client';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';

// Botón de ícono que cambia entre tema claro y oscuro.
// useTheme (next-themes): resolvedTheme es el tema que se ve
// ("light" o "dark"); setTheme lo cambia y lo guarda.
export function BotonTema() {
  const { resolvedTheme, setTheme } = useTheme();
  const oscuro = resolvedTheme === 'dark';
  return (
    <Button
      variant="outline"
      size="icon"
      // Redondo y de 40 px, como las píldoras del encabezado
      className="size-10 rounded-full"
      aria-label="Cambiar entre tema claro y oscuro"
      onClick={() => setTheme(oscuro ? 'light' : 'dark')}
    >
      {/* El ícono lo elige el CSS (dark:): servidor y navegador
          pintan lo mismo y no hay error de hidratación */}
      <Sun className="dark:hidden" aria-hidden="true" />
      <Moon className="hidden dark:block" aria-hidden="true" />
    </Button>
  );
}
