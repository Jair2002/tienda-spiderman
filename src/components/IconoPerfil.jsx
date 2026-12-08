import { Link } from 'react-router-dom';
import { useUsuario } from '../context/UsuarioContext';
import Avatar from './Avatar';
import './IconoPerfil.css';

/** Icono circular de perfil (arriba a la derecha). Lleva a Mi perfil o a iniciar sesión. */
export default function IconoPerfil() {
  const { usuario } = useUsuario();

  return (
    <Link
      to={usuario ? '/perfil' : '/login'}
      className="icono-perfil"
      aria-label={usuario ? 'Mi perfil' : 'Iniciar sesión'}
      title={usuario ? `${usuario.nombre} ${usuario.apellidos}` : 'Iniciar sesión'}
    >
      <Avatar usuario={usuario} />
      {!usuario && <span className="icono-perfil__texto">Entrar</span>}
    </Link>
  );
}
