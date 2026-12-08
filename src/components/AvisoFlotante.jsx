import './AvisoFlotante.css';

/** Mensaje flotante fijo en la esquina inferior derecha. Permanece hasta que el usuario lo cierra. */
export default function AvisoFlotante({ titulo, mensaje, alCerrar }) {
  return (
    <aside className="aviso-flotante" role="alert">
      <span className="aviso-flotante__icono" aria-hidden="true">🕵️</span>
      <div className="aviso-flotante__contenido">
        <strong className="aviso-flotante__titulo">{titulo}</strong>
        <p className="aviso-flotante__mensaje">{mensaje}</p>
      </div>
      <button type="button" className="aviso-flotante__cerrar" onClick={alCerrar} aria-label="Cerrar aviso">
        ×
      </button>
    </aside>
  );
}
