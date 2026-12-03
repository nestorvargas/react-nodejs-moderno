
import './App.css';

import { TarjetaProducto } from './components/TarjetaProducto';


export default function App() {

  function manejarClick() {
    alert('Se hizo click en el botón');
  }

  function manejarCambio(event: React.ChangeEvent<HTMLInputElement>) {
    console.log('Se hizo un cambio en el input:', event.target.value);
  }

  return (
    <>
      <h1>Mi Tienda</h1>
      <button onClick={manejarClick}>Click me</button>
      <input type="text" onChange={manejarCambio} />
      <br></br>
      <TarjetaProducto producto={{ id: 1, nombre: 'Producto 1 Ejemplo', precio: 10, descripcion: 'Descripción del producto 1', categoria: 'Categoría 1', stock: 5, cantidad: 0 }} />
    </>

  );

}
