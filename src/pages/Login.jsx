import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useUsuario } from '../context/UsuarioContext';
import BotonGoogle from '../components/BotonGoogle';
import { useTituloPagina } from '../hooks/useTituloPagina';
import './Acceso.css';

export default function Login() {
  useTituloPagina('Iniciar sesión');
  const { usuario, iniciarSesion, iniciarSesionGoogle } = useUsuario();
  const navigate = useNavigate();
  const { state } = useLocation();
  const destino = state?.desde ?? '/perfil';

  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  if (usuario) return <Navigate to={destino} replace />;

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setError('');
    setEnviando(true);
    try {
      await iniciarSesion(correo, contrasena);
      navigate(destino, { replace: true });
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  const conGoogle = (correoGoogle) => {
    const existente = iniciarSesionGoogle(correoGoogle);
    if (existente) navigate(destino, { replace: true });
    else navigate('/registro', { state: { correo: correoGoogle, metodo: 'google', desde: destino } });
  };

  return (
    <div className="pagina">
      <section className="acceso">
        <div className="acceso__encabezado">
          <span className="acceso__icono" aria-hidden="true">🕷️</span>
          <h1 className="acceso__titulo">Iniciar sesión</h1>
          <p className="acceso__texto">Entra con tu cuenta de Gmail para comprar en SpiderStore.</p>
        </div>

        {state?.aviso && (
          <p className="acceso__alerta">🔒 Debes iniciar sesión o registrarte para poder comprar.</p>
        )}

        <BotonGoogle alElegirCuenta={conGoogle} />
        <p className="acceso__separador"><span>o con tu correo y contraseña</span></p>

        <form onSubmit={manejarEnvio} noValidate>
          <label className="campo">
            <span className="campo__etiqueta">Correo de Gmail</span>
            <input className="campo__entrada" type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} placeholder="tucorreo@gmail.com" autoComplete="email" />
          </label>
          <label className="campo">
            <span className="campo__etiqueta">Contraseña</span>
            <input className="campo__entrada" type="password" value={contrasena} onChange={(e) => setContrasena(e.target.value)} autoComplete="current-password" />
          </label>
          {error && <p className="campo__error acceso__error">{error}</p>}
          <button type="submit" className="boton boton--primario boton--bloque" disabled={enviando}>
            {enviando ? 'Entrando...' : 'Iniciar sesión'}
          </button>
        </form>

        <p className="acceso__pie">
          ¿No tienes cuenta? <Link to="/registro" state={state}>Regístrate</Link>
        </p>
      </section>
    </div>
  );
}
