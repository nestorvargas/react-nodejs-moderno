// El objeto `jest` global (jest.fn, jest.mock, jest.mocked…) para
// TypeScript, sin instalar @types/jest.
//
// ¿Por qué global y no `import { jest } from '@jest/globals'`?
// jest.mock(...) tiene que correr ANTES de los import del archivo
// (si no, el módulo real ya se cargó). El compilador de Next.js
// (next/jest) mueve los jest.mock arriba de todo, pero solo
// reconoce el `jest` global: con el importado no lo hace y el
// simulacro llega tarde.
import type { jest as JestGlobal } from '@jest/globals';

declare global {
  const jest: typeof JestGlobal;
}
