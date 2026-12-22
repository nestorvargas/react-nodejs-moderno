import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Configuración de Vitest (pruebas unitarias y de componentes).
// - resolve.tsconfigPaths: entiende el alias @/* de tsconfig.json
//   (Vite 8 ya lo trae; antes hacía falta vite-tsconfig-paths)
// - react: compila el JSX de los componentes
// - jsdom: un "navegador de mentiras" en Node (document, window,
//   localStorage…) para pintar componentes sin abrir un navegador.
//   Las pruebas de servidor lo cambian con
//   // @vitest-environment node al inicio del archivo.
export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    // Los .module.scss devuelven el nombre de la clase tal cual
    // (sin hash): las pruebas no dependen de nombres generados
    css: { modules: { classNameStrategy: 'non-scoped' } },
    // E2E (Playwright) y builds no son pruebas de Vitest
    exclude: [
      '**/node_modules/**',
      'e2e/**',
      'storybook-static/**',
      '.next/**',
    ],
  },
});
