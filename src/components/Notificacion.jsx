import { useEffect } from 'react';
import { useTienda } from '../context/TiendaContext';
import './Notificacion.css';

const DURACION = 3000;

/** Aviso flotante (toast). useEffect lo oculta automáticamente pasados 3 segundos. */
export default function Notificacion() {
  const { notificacion, cerrarNotificacion } = useTienda();

  useEffect(() => {
    if (!notificacion) return undefined;
    const temporizador = setTimeout(cerrarNotificacion, DURACION);
    return () => clearTimeout(temporizador);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notificacion]);

  if (!notificacion) return null;

  return (
    <div className={`notificacion notificacion--${notificacion.tipo}`} role="status">
      <span className="notificacion__mensaje">{notificacion.mensaje}</span>
      <button className="notificacion__cerrar" type="button" onClick={cerrarNotificacion} aria-label="Cerrar">
        ×
      </button>
    </div>
  );
}
