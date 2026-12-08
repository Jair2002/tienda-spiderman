import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { esGmail, useUsuario } from '../context/UsuarioContext';
import BotonGoogle from '../components/BotonGoogle';
import { useTituloPagina } from '../hooks/useTituloPagina';
import './Acceso.css';

function validar(datos, metodo) {
  const errores = {};
  if (datos.nombre.trim().length < 2) errores.nombre = 'Escribe tu nombre.';
  if (datos.apellidos.trim().length < 2) errores.apellidos = 'Escribe tus apellidos.';
  if (!esGmail(datos.correo)) errores.correo = 'Debe ser una cuenta de Gmail (@gmail.com).';
  if (metodo === 'correo') {
    if (datos.contrasena.length < 6) errores.contrasena = 'Mínimo 6 caracteres.';
    if (datos.confirmar !== datos.contrasena) errores.confirmar = 'Las contraseñas no coinciden.';
  }
  if (!datos.acepto) errores.acepto = 'Debes confirmar que entiendes este aviso.';
  return errores;
}

export default function Registro() {
  useTituloPagina('Crear cuenta');
  const { usuario, registrar, iniciarSesionGoogle } = useUsuario();
  const navigate = useNavigate();
  const { state } = useLocation();
  const destino = state?.desde ?? '/perfil';

  const [metodo, setMetodo] = useState(state?.metodo ?? 'correo');
  const [datos, setDatos] = useState({
    nombre: '', apellidos: '', correo: state?.correo ?? '', contrasena: '', confirmar: '', acepto: false,
  });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');

  if (usuario) return <Navigate to={destino} replace />;

  const actualizar = (e) => {
    const { name, value, type, checked } = e.target;
    setDatos((actual) => ({ ...actual, [name]: type === 'checkbox' ? checked : value }));
    setErrores((actual) => ({ ...actual, [name]: undefined }));
  };

  const conGoogle = (correoGoogle) => {
    if (iniciarSesionGoogle(correoGoogle)) {
      navigate(destino, { replace: true });
      return;
    }
    setMetodo('google');
    setDatos((actual) => ({ ...actual, correo: correoGoogle }));
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    const nuevosErrores = validar(datos, metodo);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;
    try {
      await registrar({ ...datos, metodo });
      navigate(destino, { replace: true });
    } catch (err) {
      setErrorGeneral(err.message);
    }
  };

  const campo = (nombre, etiqueta, props = {}) => (
    <label className="campo">
      <span className="campo__etiqueta">{etiqueta}</span>
      <input
        className={`campo__entrada ${errores[nombre] ? 'campo__entrada--error' : ''}`}
        name={nombre}
        value={datos[nombre]}
        onChange={actualizar}
        {...props}
      />
      {errores[nombre] && <span className="campo__error">{errores[nombre]}</span>}
    </label>
  );

  return (
    <div className="pagina">
      <section className="acceso">
        <div className="acceso__encabezado">
          <span className="acceso__icono" aria-hidden="true">🕸️</span>
          <h1 className="acceso__titulo">Crear cuenta</h1>
          <p className="acceso__texto">Al registrarte recibirás un ID de cliente único.</p>
        </div>

        {metodo === 'correo' ? (
          <>
            <BotonGoogle alElegirCuenta={conGoogle} />
            <p className="acceso__separador"><span>o regístrate con tu Gmail</span></p>
          </>
        ) : (
          <p className="acceso__google">
            <span className="acceso__google-g">G</span> Cuenta de Google: <strong>{datos.correo}</strong>
            <button type="button" className="acceso__cambiar" onClick={() => setMetodo('correo')}>Cambiar</button>
          </p>
        )}

        <form onSubmit={manejarEnvio} noValidate>
          <div className="acceso__fila">
            {campo('nombre', 'Nombre', { autoComplete: 'given-name' })}
            {campo('apellidos', 'Apellidos', { autoComplete: 'family-name' })}
          </div>
          {metodo === 'correo' && campo('correo', 'Correo de Gmail', { type: 'email', placeholder: 'tucorreo@gmail.com' })}
          {metodo === 'correo' && (
            <div className="acceso__fila">
              {campo('contrasena', 'Contraseña', { type: 'password', autoComplete: 'new-password' })}
              {campo('confirmar', 'Repetir contraseña', { type: 'password', autoComplete: 'new-password' })}
            </div>
          )}

          <div className="acceso__advertencia" role="note">
            <strong className="acceso__advertencia-titulo">⚠️ Importante</strong>
            <p className="acceso__advertencia-texto">
              Tus datos personales (<strong>nombre, apellidos y correo</strong>) <strong>no se podrán cambiar</strong> después
              de crear la cuenta. Revísalos bien antes de continuar.
            </p>
            <label className="acceso__casilla">
              <input type="checkbox" name="acepto" checked={datos.acepto} onChange={actualizar} />
              Entiendo que estos datos no se podrán modificar.
            </label>
            {errores.acepto && <span className="campo__error">{errores.acepto}</span>}
          </div>

          {errorGeneral && <p className="campo__error acceso__error">{errorGeneral}</p>}
          <button type="submit" className="boton boton--primario boton--bloque">Crear cuenta</button>
        </form>

        <p className="acceso__pie">
          ¿Ya tienes cuenta? <Link to="/login" state={state}>Inicia sesión</Link>
        </p>
      </section>
    </div>
  );
}
