import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUsuario } from '../context/UsuarioContext';
import { useTienda } from '../context/TiendaContext';
import Avatar from '../components/Avatar';
import { formatearFecha } from '../data/formato';
import { useTituloPagina } from '../hooks/useTituloPagina';
import './Perfil.css';

const TAMANO_AVATAR = 256; // px: la imagen se reduce para que quepa en localStorage

/** Lee una imagen del ordenador y la devuelve reducida y recortada en cuadrado (data URL). */
function redimensionarImagen(archivo) {
  return new Promise((resolver, rechazar) => {
    const lector = new FileReader();
    lector.onerror = rechazar;
    lector.onload = () => {
      const imagen = new Image();
      imagen.onerror = rechazar;
      imagen.onload = () => {
        const lado = Math.min(imagen.width, imagen.height);
        const lienzo = document.createElement('canvas');
        lienzo.width = TAMANO_AVATAR;
        lienzo.height = TAMANO_AVATAR;
        lienzo
          .getContext('2d')
          .drawImage(imagen, (imagen.width - lado) / 2, (imagen.height - lado) / 2, lado, lado, 0, 0, TAMANO_AVATAR, TAMANO_AVATAR);
        resolver(lienzo.toDataURL('image/jpeg', 0.85));
      };
      imagen.src = lector.result;
    };
    lector.readAsDataURL(archivo);
  });
}

export default function Perfil() {
  useTituloPagina('Mi perfil');
  const { usuario, actualizarPerfil, cerrarSesion } = useUsuario();
  const { pedidos, devoluciones, mostrarNotificacion } = useTienda();
  const navigate = useNavigate();
  const selectorArchivo = useRef(null);

  const [direccion, setDireccion] = useState(usuario.direccion);
  const [errores, setErrores] = useState({});

  // Si cambia el usuario (otra sesión), se recargan sus datos en el formulario.
  useEffect(() => {
    setDireccion(usuario.direccion);
  }, [usuario.id, usuario.direccion]);

  const cambiarImagen = async (e) => {
    const archivo = e.target.files?.[0];
    e.target.value = '';
    if (!archivo) return;
    if (!archivo.type.startsWith('image/')) {
      mostrarNotificacion('El archivo debe ser una imagen', 'error');
      return;
    }
    try {
      actualizarPerfil({ avatar: await redimensionarImagen(archivo) });
      mostrarNotificacion('Imagen de perfil actualizada');
    } catch {
      mostrarNotificacion('No se pudo leer la imagen', 'error');
    }
  };

  const guardarDireccion = (e) => {
    e.preventDefault();
    const nuevosErrores = {};
    if (direccion.calle.trim().length < 5) nuevosErrores.calle = 'Escribe calle y número.';
    if (direccion.ciudad.trim() === '') nuevosErrores.ciudad = 'Escribe tu ciudad.';
    if (!/^\d{5}$/.test(direccion.codigoPostal)) nuevosErrores.codigoPostal = '5 dígitos.';
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;
    actualizarPerfil({ direccion });
    mostrarNotificacion('Dirección de envío guardada');
  };

  const salir = () => {
    cerrarSesion();
    navigate('/', { replace: true });
  };

  const actualizarDireccion = (e) => setDireccion((actual) => ({ ...actual, [e.target.name]: e.target.value }));

  const DATOS_FIJOS = [
    ['ID de cliente', usuario.id],
    ['Nombre', usuario.nombre],
    ['Apellidos', usuario.apellidos],
    ['Correo', usuario.correo],
    ['Registro', `${formatearFecha(usuario.fechaRegistro)} · ${usuario.metodo === 'google' ? 'con Google' : 'con correo'}`],
  ];

  return (
    <div className="pagina">
      <h1 className="pagina__titulo">Mi perfil</h1>
      <p className="pagina__subtitulo">Gestiona tu imagen, tu dirección de envío y tus tarjetas.</p>

      <div className="perfil">
        <section className="perfil__tarjeta perfil__tarjeta--resumen">
          <Avatar usuario={usuario} grande />
          <h2 className="perfil__nombre">{usuario.nombre} {usuario.apellidos}</h2>
          <code className="perfil__id">{usuario.id}</code>

          <input ref={selectorArchivo} className="perfil__archivo" type="file" accept="image/*" onChange={cambiarImagen} />
          <div className="perfil__botones">
            <button type="button" className="boton boton--secundario boton--pequeno" onClick={() => selectorArchivo.current.click()}>
              Cambiar imagen
            </button>
            {usuario.avatar && (
              <button type="button" className="boton boton--contorno boton--pequeno" onClick={() => actualizarPerfil({ avatar: null })}>
                Quitar
              </button>
            )}
          </div>

          <ul className="perfil__estadisticas">
            <li className="perfil__estadistica">
              <Link to="/pedidos"><strong>{pedidos.length}</strong> pedidos</Link>
            </li>
            <li className="perfil__estadistica">
              <Link to="/devoluciones"><strong>{devoluciones.length}</strong> devoluciones</Link>
            </li>
          </ul>
          <button type="button" className="boton boton--peligro boton--pequeno boton--bloque" onClick={salir}>
            Cerrar sesión
          </button>
        </section>

        <div className="perfil__columna">
          <section className="perfil__tarjeta">
            <h2 className="perfil__titulo">Datos personales <span className="perfil__candado">🔒 No editables</span></h2>
            <dl className="perfil__datos">
              {DATOS_FIJOS.map(([etiqueta, valor]) => (
                <div key={etiqueta} className="perfil__dato">
                  <dt className="perfil__etiqueta">{etiqueta}</dt>
                  <dd className="perfil__valor">{valor}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="perfil__tarjeta">
            <h2 className="perfil__titulo">Dirección de envío</h2>
            <form onSubmit={guardarDireccion} noValidate>
              <label className="campo">
                <span className="campo__etiqueta">Calle y número</span>
                <input className={`campo__entrada ${errores.calle ? 'campo__entrada--error' : ''}`} name="calle" value={direccion.calle} onChange={actualizarDireccion} />
                {errores.calle && <span className="campo__error">{errores.calle}</span>}
              </label>
              <div className="perfil__fila">
                <label className="campo">
                  <span className="campo__etiqueta">Ciudad</span>
                  <input className={`campo__entrada ${errores.ciudad ? 'campo__entrada--error' : ''}`} name="ciudad" value={direccion.ciudad} onChange={actualizarDireccion} />
                  {errores.ciudad && <span className="campo__error">{errores.ciudad}</span>}
                </label>
                <label className="campo">
                  <span className="campo__etiqueta">Código postal</span>
                  <input className={`campo__entrada ${errores.codigoPostal ? 'campo__entrada--error' : ''}`} name="codigoPostal" inputMode="numeric" maxLength={5} value={direccion.codigoPostal} onChange={actualizarDireccion} />
                  {errores.codigoPostal && <span className="campo__error">{errores.codigoPostal}</span>}
                </label>
              </div>
              <button type="submit" className="boton boton--primario boton--pequeno">Guardar dirección</button>
            </form>
          </section>

          <section className="perfil__tarjeta perfil__tarjeta--deshabilitada" aria-disabled="true">
            <h2 className="perfil__titulo">Mis tarjetas <span className="perfil__proximamente">Próximamente</span></h2>
            <p className="perfil__texto">Aquí podrás guardar tus tarjetas para pagar más rápido.</p>
            <button type="button" className="boton boton--contorno boton--pequeno" disabled>
              + Agregar tarjeta
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
