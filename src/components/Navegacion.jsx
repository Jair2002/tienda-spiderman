import { NavLink } from 'react-router-dom';
import './Navegacion.css';

const ENLACES = [
  { ruta: '/', texto: 'Inicio' },
  { ruta: '/catalogo', texto: 'Catálogo' },
  { ruta: '/carrito', texto: 'Carrito' },
  { ruta: '/pedidos', texto: 'Mis pedidos' },
  { ruta: '/devoluciones', texto: 'Devoluciones' },
];

export default function Navegacion({ abierta, alNavegar }) {
  return (
    <nav className={`navegacion ${abierta ? 'navegacion--abierta' : ''}`} aria-label="Principal">
      <ul className="navegacion__lista">
        {ENLACES.map((enlace) => (
          <li key={enlace.ruta} className="navegacion__elemento">
            <NavLink
              to={enlace.ruta}
              end={enlace.ruta === '/'}
              onClick={alNavegar}
              className={({ isActive }) =>
                `navegacion__enlace ${isActive ? 'navegacion__enlace--activo' : ''}`
              }
            >
              {enlace.texto}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
