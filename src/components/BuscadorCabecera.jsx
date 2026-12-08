import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BuscadorCabecera.css';

/** Buscador rápido: al enviar, navega al catálogo con el término en la URL (?q=). */
export default function BuscadorCabecera() {
  const [termino, setTermino] = useState('');
  const navigate = useNavigate();

  const manejarEnvio = (evento) => {
    evento.preventDefault();
    navigate(`/catalogo?q=${encodeURIComponent(termino.trim())}`);
    setTermino('');
  };

  return (
    <form className="buscador-cabecera" role="search" onSubmit={manejarEnvio}>
      <input
        className="buscador-cabecera__entrada"
        type="search"
        placeholder="Buscar figuras, ropa, cómics..."
        value={termino}
        onChange={(e) => setTermino(e.target.value)}
        aria-label="Buscar productos"
      />
      <button className="buscador-cabecera__boton" type="submit" aria-label="Buscar">
        🔍
      </button>
    </form>
  );
}
