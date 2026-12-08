import { useEffect, useState } from 'react';
import { esGmail, useUsuario } from '../context/UsuarioContext';
import Avatar from './Avatar';
import './ModalGoogle.css';

/**
 * Selector de cuentas de Google SIMULADO. Un inicio de sesión real con Google necesita
 * registrar la app en Google Cloud y un back-end que valide el token; aquí se imita
 * la experiencia: se elige una cuenta Gmail ya usada en este navegador o se escribe otra.
 */
export default function ModalGoogle({ alCerrar, alElegir }) {
  const { cuentasGoogle } = useUsuario();
  const [correo, setCorreo] = useState('');
  const [error, setError] = useState('');

  // Cerrar con la tecla Escape.
  useEffect(() => {
    const alPulsar = (e) => e.key === 'Escape' && alCerrar();
    window.addEventListener('keydown', alPulsar);
    return () => window.removeEventListener('keydown', alPulsar);
  }, [alCerrar]);

  const continuar = (e) => {
    e.preventDefault();
    if (!esGmail(correo)) {
      setError('Escribe una dirección de Gmail válida (ejemplo@gmail.com).');
      return;
    }
    alElegir(correo.trim().toLowerCase());
  };

  return (
    <div className="modal-google" role="dialog" aria-modal="true" aria-labelledby="modal-google-titulo">
      <div className="modal-google__fondo" onClick={alCerrar} />
      <div className="modal-google__ventana">
        <p className="modal-google__marca">
          <span className="modal-google__g">G</span> Iniciar sesión con Google
        </p>
        <h2 id="modal-google-titulo" className="modal-google__titulo">Elige una cuenta</h2>
        <p className="modal-google__texto">para continuar a SpiderStore</p>

        {cuentasGoogle.length > 0 && (
          <ul className="modal-google__cuentas">
            {cuentasGoogle.map((cuenta) => (
              <li key={cuenta.id}>
                <button type="button" className="modal-google__cuenta" onClick={() => alElegir(cuenta.correo)}>
                  <Avatar usuario={cuenta} />
                  <span className="modal-google__datos">
                    <strong>{cuenta.nombre} {cuenta.apellidos}</strong>
                    <span>{cuenta.correo}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        <form className="modal-google__formulario" onSubmit={continuar} noValidate>
          <label className="campo">
            <span className="campo__etiqueta">Usar otra cuenta</span>
            <input
              className={`campo__entrada ${error ? 'campo__entrada--error' : ''}`}
              type="email"
              value={correo}
              onChange={(e) => { setCorreo(e.target.value); setError(''); }}
              placeholder="tucorreo@gmail.com"
              autoFocus
            />
            {error && <span className="campo__error">{error}</span>}
          </label>
          <div className="modal-google__acciones">
            <button type="button" className="boton boton--contorno boton--pequeno" onClick={alCerrar}>Cancelar</button>
            <button type="submit" className="boton boton--secundario boton--pequeno">Siguiente</button>
          </div>
        </form>
        <p className="modal-google__nota">Simulación académica: no se conecta con Google.</p>
      </div>
    </div>
  );
}
