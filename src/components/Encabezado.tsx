
import { useTema } from '../context/useTema.ts';

type EncabezadoProps = {
  titulo: string;
};

// encabezado con el nombre de la tienda y un boton para cambiar el tema
export function Encabezado({ titulo }: EncabezadoProps) {

  const { tema, cambiarTema } = useTema();

  return (
    <header className={`encabezado ${tema}`}>
      <h1>{titulo}</h1>
      <button onClick={() => cambiarTema(tema === 'blanco' ? 'oscuro' : 'blanco')}>
        Cambiar tema
      </button>
    </header>
  );
}
