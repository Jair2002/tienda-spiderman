import { Link } from 'react-router-dom';
import { CATEGORIAS } from '../data/productos';
import './CategoriasDestacadas.css';

const ICONOS = { Figuras: '🦸', Ropa: '👕', Cómics: '📚', Juguetes: '🧸', Accesorios: '🎒', Videojuegos: '🎮' };

export default function CategoriasDestacadas() {
  return (
    <ul className="categorias-destacadas">
      {CATEGORIAS.map((categoria) => (
        <li key={categoria}>
          <Link to={`/catalogo?categoria=${encodeURIComponent(categoria)}`} className="categorias-destacadas__tarjeta">
            <span className="categorias-destacadas__icono">{ICONOS[categoria]}</span>
            <span className="categorias-destacadas__nombre">{categoria}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
