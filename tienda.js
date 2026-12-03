// Productos tienda.js

const productos = [
  {
    nombre: "Monitor 20 pulgadas",
    precio: 300,
    disponible: true,
  },
  {
    nombre: "Televisión 50 pulgadas",
    precio: 500,
    disponible: true,
  },
  {
    nombre: "Tablet",
    precio: 200,
    disponible: true,
  },
  {
    nombre: "Audífonos",
    precio: 100,
    disponible: true,
  },
];

// cambiar la lista a nombres en mayusculas
const nombres = productos.map((producto) => producto.nombre.toUpperCase());

console.log(nombres);
