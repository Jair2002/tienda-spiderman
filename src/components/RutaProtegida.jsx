import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useUsuario } from '../context/UsuarioContext';

/**
 * Protege las rutas hijas: si no hay sesión, redirige a /login (sin recargar)
 * y guarda la ruta de origen para volver a ella después de iniciar sesión.
 */
export default function RutaProtegida() {
  const { usuario } = useUsuario();
  const ubicacion = useLocation();

  if (!usuario) {
    return <Navigate to="/login" replace state={{ desde: ubicacion.pathname + ubicacion.search, aviso: true }} />;
  }
  return <Outlet />;
}
