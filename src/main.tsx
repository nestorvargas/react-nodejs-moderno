import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { CarritoProvider } from './context/CarritoProvider.tsx';
import { TemaProvider } from './context/TemaProvider.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* lo de adentro puede usar useTema y useCarrito */}
    <TemaProvider>
      <CarritoProvider>
        <App />
      </CarritoProvider>
    </TemaProvider>
  </StrictMode>,
);
