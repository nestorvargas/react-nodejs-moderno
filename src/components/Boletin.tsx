import { useActionState } from 'react';
import { BotonEnviar } from './BotonEnviar';

// La acción recibe el mensaje anterior y el formulario
async function suscribir(
  _anterior: string,
  datos: FormData,
): Promise<string> {
  const correo = String(datos.get('correo') ?? '').trim();
  if (!correo.includes('@')) return 'Escribe un correo válido';
  // simula el servidor: espera 1 segundo
  await new Promise((resolver) => setTimeout(resolver, 1000));
  return `¡Listo! Te escribiremos a ${correo}`;
}

export function Boletin() {
  // mensaje = lo que devolvió; accion = va en <form>
  const [mensaje, accion] = useActionState(suscribir, '');
  return (
    <form action={accion} className="boletin">
      <input
        name="correo"
        placeholder="tu@correo.com"
        aria-label="Correo"
      />
      <BotonEnviar />
      {mensaje && <p role="status">{mensaje}</p>}
    </form>
  );
}
