type EncabezadoProps = {
  /** Nombre de la tienda que se muestra como título. */
  nombre: string;
};

/** Encabezado de la página con el nombre de la tienda. */
export function Encabezado({ nombre }: EncabezadoProps) {
  return (
    <header>
      <h1>{nombre}</h1>
    </header>
  );
}
