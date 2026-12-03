
// // Variables y tipos de datos (diapositiva 13)

// // const nombre = "Néstor Vargas";
// // let edad = 30;

// // let estudiando = true;

// const cursos = ["JavaScript", "TypeScript", "React"];

// const persona = { nombre: "Nestor", edad: 30, estudiando: true, ciudad: "Bogotá" };

// // console.log(
// //   "Nombre: " + nombre +
// //   " Edad: " + edad +
// //   " Estudiando: " + estudiando +
// //   " Cursos: " + cursos[0] + ", " + cursos[1] + ", " + cursos[2]
// // );

// // if (persona.estudiando === true) {
// //   let estudia = "está estudiando";
// //   console.log(persona.nombre + " " + estudia);
// // } else {
// //   let estudia = "no está estudiando";
// //   console.log(persona.nombre + " " + estudia);
// // }

// // Funciones y arrow functions (diapositiva 14)

// // Forma clásica
// function saludar(nombre) {
//   return "Hola, " + nombre;
// }

// // Arrow function: hace lo mismo, más corta.
// // En una sola línea el return es automático.
// const saludar2 = (nombre) => `Hola, ${nombre}`;

// // Con un valor por defecto: si no pasas cantidad, vale 1
// const total = (precio, cantidad = 1) => precio * cantidad;

// // console.log(saludar("Ana"));     // Hola, Ana
// // console.log(saludar2("Luis"));   // Hola, Luis
// // console.log(total(20000, 3));    // 60000
// // console.log(total(20000));       // 20000

// // Destructuring: sacar valores en una línea (diapositiva 15)

// const producto = {
//   nombre: "Monitor 20 pulgadas",
//   precio: 300,
//   disponible: true,
// };

// // Del objeto se toma por nombre
// const { nombre, precio } = producto;
// // console.log(nombre, precio);     // Monitor 20 pulgadas 300

// // Del arreglo se toma por posición
// const [primero, segundo] = ["rojo", "azul", "verde"];
// // console.log(primero, segundo);   // rojo azul

// // En los parámetros de una función (¡así se usa en React!)
// const mostrarProducto = ({ nombre, precio }) => `${nombre}: $${precio}`;
// // console.log(mostrarProducto(producto));   // Monitor 20 pulgadas: $300

// // Concatenar: unir textos y variables

// // Forma clásica: con el signo +
// const concatenado = nombre + ": $" + precio;

// // Forma moderna: template literal, con comillas invertidas ` `
// // ${nombre} -> se reemplaza por el valor de nombre
// // :         -> es texto normal
// // $         -> el primer $ es texto normal: el símbolo de pesos
// // ${precio} -> se reemplaza por el valor de precio
// const conPlantilla = `${nombre}: $${precio}`;

// // Las dos formas dan lo mismo: Monitor 20 pulgadas: $300
// // console.log(concatenado);
// // console.log(conPlantilla);

// // Con comillas normales NO se reemplazan las variables:
// // console.log("${nombre}: $${precio}"); // ${nombre}: $${precio}

// // Spread operator: separar elementos de un arreglo o de un objeto

const frutas = ["manzana", "pera", "naranja"];

const masfrutas = [...frutas, "fresa", "kiwi"]; // ["manzana", "pera", "naranja", "fresa", "kiwi"]

//console.log(masfrutas);

// spread operator con objetos: separar propiedades de un objeto
const producto2 = {
  nombre: "Monitor 20 pulgadas",
  precio: 300,
  disponible: true,
};

const producto3 = { ...producto2, precio: 400 }; // { nombre: "Monitor 20 pulgadas", precio: 400, disponible: true }

//console.log(producto3);

const sumar = (a, b, c) => a + b + c;

const numeros = [1, 2, 3];

//console.log(sumar(...numeros));

// Metodos de Arreglos

const productos = [
  { nombre: "Monitor 20 pulgadas", precio: 300 },
  { nombre: "Televisión 50 pulgadas", precio: 500 },
  { nombre: "Tablet", precio: 200 },
  { nombre: "Audífonos", precio: 100 },
  { nombre: "Teclado", precio: 50 },
  { nombre: "Celular", precio: 800 },
];

const nombres = productos.map((producto) => producto.nombre);
const preciosBaratos = productos.filter((producto) => producto.precio <= 200);
const teclados = productos.find((producto) => producto.nombre === "Celular");

//console.log(nombres);
//console.log(preciosBaratos);
//console.log(teclados);
