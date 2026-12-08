import './PasosCompra.css';

const PASOS = ['Carrito', 'Pago', 'Confirmación'];

export default function PasosCompra({ pasoActual }) {
  return (
    <ol className="pasos-compra">
      {PASOS.map((paso, indice) => {
        const estado = indice < pasoActual ? 'completado' : indice === pasoActual ? 'actual' : 'pendiente';
        return (
          <li key={paso} className={`pasos-compra__paso pasos-compra__paso--${estado}`}>
            <span className="pasos-compra__numero">{indice < pasoActual ? '✓' : indice + 1}</span>
            <span className="pasos-compra__texto">{paso}</span>
          </li>
        );
      })}
    </ol>
  );
}
