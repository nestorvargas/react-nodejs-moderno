
// como funcionan las promesas en JavaScript -> Asincronía

//console.log("1. Hago el pedido de un producto");

const pedido = new Promise((resolve, reject) => {
  setTimeout(() => {
    //console.log("2. El pedido está siendo procesado");
    resolve("3. Pedido recibido");
  }, 3000);
});

pedido.then((mensaje) => {
  //console.log(mensaje);
});

// Promesa con error - await y async

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

async function prepararPedido() {
  console.log("Preparando el pedido...");
  await esperar(3000);
  console.log("Pedido preparado");
  return "Pedido listo para enviar";
}

async function main(){
  try {
    const plato = await prepararPedido();
    console.log("Recibi", plato);
  } catch (error) {
    console.log("Error al preparar el pedido:", error);
  }
}

main();
