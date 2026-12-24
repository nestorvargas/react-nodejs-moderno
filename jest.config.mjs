// Configuración de Jest (pruebas unitarias y de componentes).
// next/jest es la configuración oficial de Next.js para Jest
// (ver node_modules/next/dist/docs/app/guides/testing/jest.md):
//   - compila TypeScript y JSX con el compilador de Next.js (SWC)
//   - simula los estilos: un .module.scss devuelve el nombre de la
//     clase tal cual (estilos.grande → 'grande')
//   - carga los .env y lee next.config.ts
import nextJest from 'next/jest.js';

// dir: dónde está la app (para leer next.config.ts y los .env)
const crearConfigJest = nextJest({ dir: './' });

/** @type {import('jest').Config} */
const config = {
  // Un 'navegador de mentiras' en Node (document, window,
  // localStorage…) para pintar componentes sin abrir un navegador:
  // jsdom con fetch, Response, setImmediate… (ver el archivo).
  // Las pruebas de servidor lo cambian con este comentario al
  // inicio del archivo:  /** @jest-environment node */
  testEnvironment: '<rootDir>/test/entorno-jsdom.mjs',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  // El alias @/* de tsconfig.json (Jest no lee tsconfig.json)
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/$1' },
  // E2E (Playwright) y builds no son pruebas de Jest
  testPathIgnorePatterns: [
    '<rootDir>/node_modules/',
    '<rootDir>/e2e/',
    '<rootDir>/storybook-static/',
    '<rootDir>/.next/',
  ],
  // Clase 7: pnpm test:cobertura (--coverage) mide qué líneas
  // corrieron las pruebas. collectCoverageFrom: también los
  // archivos que ninguna prueba importa (salen con 0 %)
  coverageProvider: 'v8',
  collectCoverageFrom: [
    '{app,components,hooks,lib,packages,stores}/**/*.{ts,tsx}',
    '!components/ui/**',
    '!**/*.stories.tsx',
    '!**/*.test.{ts,tsx}',
  ],
};

// Paquetes que solo vienen como ESM (import/export): Jest corre en
// CommonJS y no los puede cargar tal cual, así que hay que dejar que
// el compilador de Next.js los transforme. MSW 3 y sus dependencias
// son así. (Con Node 24.9 o más Jest ya los carga sin transformar)
const paquetesEsm = [
  'msw',
  '@msw',
  '@mswjs',
  '@open-draft',
  'until-async',
  'rettime',
  'outvariant',
  'headers-polyfill',
  'is-node-process',
  'cookie',
  'tough-cookie',
  'tldts',
  'tldts-core',
  'strict-event-emitter',
].join('|');

// next/jest lee next.config.ts, que es async: por eso devuelve una
// función async. Aquí la esperamos para cambiar una sola opción:
// transformIgnorePatterns (qué NO se compila). Con pnpm la ruta es
// node_modules/.pnpm/msw@3…/node_modules/msw/…, de ahí el (\.pnpm…)?
const configJest = async () => {
  const configNext = await crearConfigJest(config)();
  return {
    ...configNext,
    transformIgnorePatterns: [
      `/node_modules/(?!(\\.pnpm/[^/]+/node_modules/)?(${paquetesEsm})/)`,
      '^.+\\.module\\.(css|sass|scss)$',
    ],
  };
};

export default configJest;
