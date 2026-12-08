import './SelectorCantidad.css';

export default function SelectorCantidad({ cantidad, maximo, alCambiar }) {
  return (
    <div className="selector-cantidad">
      <button
        type="button"
        className="selector-cantidad__boton"
        onClick={() => alCambiar(cantidad - 1)}
        disabled={cantidad <= 1}
        aria-label="Disminuir cantidad"
      >
        −
      </button>
      <span className="selector-cantidad__valor">{cantidad}</span>
      <button
        type="button"
        className="selector-cantidad__boton"
        onClick={() => alCambiar(cantidad + 1)}
        disabled={cantidad >= maximo}
        aria-label="Aumentar cantidad"
      >
        +
      </button>
    </div>
  );
}
