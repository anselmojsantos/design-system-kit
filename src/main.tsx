import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('[main.tsx] Elemento #root não encontrado no HTML.')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
)