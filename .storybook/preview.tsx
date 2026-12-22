import { definePreview } from '@storybook/nextjs-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
// Los mismos estilos de la app: Tailwind y el tema de shadcn
import '../app/globals.css';

// Lo que comparten todas las historias
export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    // Cada historia, centrada en el lienzo
    layout: 'centered',
    // 'error': si axe encuentra un problema de accesibilidad,
    // la historia queda en rojo ('todo' solo avisa)
    a11y: { test: 'error' },
  },
});
