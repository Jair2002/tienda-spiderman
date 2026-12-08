import { Outlet } from 'react-router-dom';
import Cabecera from './Cabecera';
import PiePagina from './PiePagina';
import Notificacion from './Notificacion';
import './Layout.css';

/** Estructura común a todas las rutas. <Outlet /> renderiza la vista activa. */
export default function Layout() {
  return (
    <div className="layout">
      <Cabecera />
      <main className="layout__contenido">
        <Outlet />
      </main>
      <PiePagina />
      <Notificacion />
    </div>
  );
}
