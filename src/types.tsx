
/**
 * Compatibilidad con el código anterior: el tipo `producto` ahora sale del esquema Zod.
 * En código nuevo, importa `Producto` desde `./packages/utils/index.ts`.
 *
 * @deprecated Usa `Producto` de `./packages/utils/index.ts`.
 */
export type { Producto as producto } from './packages/utils/index.ts';
