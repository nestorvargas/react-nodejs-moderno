// fetch como pedir datos de una api y mostrarlos en consola

async function obtenerDatos() {
  const url = "https://jsonplaceholder.typicode.com/users";
  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error("Error al obtener los datos");
  }

  const usuarios = await respuesta.json();

  usuarios.slice(3, 5).forEach((usuario) => {
    console.log(`Nombre: ${usuario.name}, Email: ${usuario.email}`);
  });

}

//imprimir los datos en consola - funcion asincrona
obtenerDatos().catch((error) => console.log("Error:", error.message));
