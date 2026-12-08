import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navegacion from './Navegacion';
import BuscadorCabecera from './BuscadorCabecera';
import IconoCarrito from './IconoCarrito';
import IconoPerfil from './IconoPerfil';
import './Cabecera.css';

export default function Cabecera() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="cabecera">
      <div className="cabecera__contenedor">
        <Link to="/" className="cabecera__logo" onClick={() => setMenuAbierto(false)}>
          <span className="cabecera__logo-icono">🕷️</span>
          <span className="cabecera__logo-texto">
            Spider<strong>Store</strong>
          </span>
        </Link>

        <BuscadorCabecera />

        <div className="cabecera__acciones">
          <IconoCarrito />
          <IconoPerfil />
          <button
            type="button"
            className="cabecera__menu-boton"
            aria-label="Abrir menú"
            aria-expanded={menuAbierto}
            onClick={() => setMenuAbierto((abierto) => !abierto)}
          >
            ☰
          </button>
        </div>
      </div>
      <Navegacion abierta={menuAbierto} alNavegar={() => setMenuAbierto(false)} />
    </header>
  );
}
