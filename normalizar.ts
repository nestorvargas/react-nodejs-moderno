// ─────────────────────────────────────────────────────────────
// normalizar.ts — ejemplo para entender la normalización
// ─────────────────────────────────────────────────────────────
// No va en la tienda: es un ejemplo para correr en la terminal.
//   pnpm dlx tsx normalizar.ts
//
// ¿Qué es normalizar?
//   Guardar una lista de dos formas a la vez:
//   - ids:      el ORDEN               → [1, 2, 3]
//   - entities: cada elemento POR SU ID → { 1: {…}, 2: {…}, 3: {…} }
//
// ¿Para qué sirve?
//   - Buscar un elemento es directo: entities[3], sin recorrer
//     la lista con find.
//   - Cambiar un elemento solo toca esa entrada, no la lista.
//   - Cada dato está en un solo lugar: no hay copias repetidas
//     que se desincronicen.
//   Es lo que hace createEntityAdapter de Redux Toolkit con el
//   carrito: { ids: [1, 5], entities: { 1: {…}, 5: {…} } }.
//
// ¿Cuándo vale la pena?
//   Con listas grandes, o cuando buscas y cambias elementos por
//   su id muy seguido. Con 3 elementos, una lista normal basta.
// ─────────────────────────────────────────────────────────────

// Una línea del carrito (simplificada para el ejemplo)
type Linea = { id: number; titulo: string; cantidad: number };

// ─── 1. Lista normal ─────────────────────────────────────────
// Para encontrar una línea hay que recorrerla con find:
// con 3 elementos es rápido; con 10.000, find revisa uno por uno.
const lineas: Linea[] = [
  { id: 1, titulo: 'Producto A', cantidad: 2 },
  { id: 2, titulo: 'Producto B', cantidad: 5 },
  { id: 3, titulo: 'Producto C', cantidad: 1 },
];
console.log('Con find:', lineas.find((l) => l.id === 3)?.titulo);
// → Con find: Producto C

// ─── 2. Normalizado ──────────────────────────────────────────
// entities: un objeto donde la clave es el id.
// Record<number, Linea> = "objeto con claves número y valores Linea"
const entities: Record<number, Linea> = {
  1: lineas[0],
  2: lineas[1],
  3: lineas[2],
};

// El carrito normalizado: el orden (ids) y los datos (entities).
// Ojo: se pasa el objeto entities ya tipado. Si se escribe
// { 1: …, 2: … } a mano aquí, TypeScript solo acepta las claves
// 1 y 2, y entities[3] da error.
const carrito = { ids: [1, 2, 3], entities };

// Buscar: directo por la clave, sin recorrer nada
console.log('Directo:', carrito.entities[3].titulo);
// → Directo: Producto C

// ─── 3. Cambiar un elemento ──────────────────────────────────
// Cambiar la cantidad de la línea 3 a 4: solo se toca esa entrada.
// { ...linea, cantidad: 4 } crea una copia con el cambio
// (inmutabilidad: no se modifica el objeto original).
carrito.entities[3] = { ...carrito.entities[3], cantidad: 4 };
console.log('Línea 3:', carrito.entities[3]);
// → Línea 3: { id: 3, titulo: 'Producto C', cantidad: 4 }

// ─── 4. Volver a la lista para pintarla ──────────────────────
// Para mostrar las líneas en orden se recorren los ids y se saca
// cada línea de entities. Aquí, además, se suman las unidades.
const enOrden = carrito.ids.map((id) => carrito.entities[id]);
console.log(
  'Títulos en orden:',
  enOrden.map((l) => l.titulo),
);
// → Títulos en orden: [ 'Producto A', 'Producto B', 'Producto C' ]

const unidades = enOrden.reduce((total, l) => total + l.cantidad, 0);
console.log('Unidades:', unidades);
// → Unidades: 11  (2 + 5 + 4)
