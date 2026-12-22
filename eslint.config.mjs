// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from 'eslint-plugin-storybook';
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

// Las reglas de Next.js (incluyen las de los hooks)
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // Clase 6: storybook-static es el build de Storybook
  globalIgnores([
    '.next/**',
    'next-env.d.ts',
    'storybook-static/**',
  ]),
  ...storybook.configs['flat/recommended'],
]);
