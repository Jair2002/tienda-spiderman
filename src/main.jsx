import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { TiendaProvider } from './context/TiendaContext';
import { UsuarioProvider } from './context/UsuarioContext';
import './styles/global.css';

// createRoot crea la raíz del DOM virtual de React; React compara el árbol virtual
// en cada renderizado y solo actualiza en el DOM real lo que cambió.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <UsuarioProvider>
        <TiendaProvider>
          <App />
        </TiendaProvider>
      </UsuarioProvider>
    </BrowserRouter>
  </React.StrictMode>
);
