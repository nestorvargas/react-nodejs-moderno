import { useEffect, useState } from 'react';

export function Reloj() {

  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    console.log('1. una sola vez , al aparecer ');
  }, []);

  useEffect(() => {
    console.log(`Segundos: ${segundos}`);
  }, [segundos]);

  useEffect(() => {
    const id = setInterval(() => {
      setSegundos((prevSegundos) => prevSegundos + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <h1>Reloj</h1>
      <p>Segundos: {segundos}</p>
    </div>
  );
}

