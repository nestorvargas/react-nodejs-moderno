// Usestate el estado de un componente con perfil de usuario, con un formulario para editarlo.

import { useState } from 'react';

export function Perfil() {
  // Estado para el nombre del usuario
  const [likes, setLikes] = useState(0);

  // Estado  para usuario

  const [usuario, setUsuario] = useState({
    nombre: 'Juan Pérez',
    email: 'juan.perez@example.com',
    ciudad: 'Ciudad de México',
  });

  // Función para manejar el cambio en el formulario
  const sumar = () => {
    setLikes((prevLikes) => prevLikes + 1);
  }

  const mudarse = () => {
    setUsuario((prevUsuario) => ({
      ...prevUsuario,
      ciudad: 'Guadalajara',
    }));
  }

  return (<div>
    <h1>Perfil de usuario</h1>
    <p>Nombre: {usuario.nombre}</p>
    <p>Email: {usuario.email}</p>
    <p>Ciudad: {usuario.ciudad}</p>
    <button onClick={sumar}>Me gusta ({likes})</button>
    <button onClick={mudarse}>Mudarse a Guadalajara</button>
  </div>);
}
