const MODIFICADORES = {
  Procesando: 'procesando',
  Entregado: 'entregado',
  'Devolución solicitada': 'devolucion',
  'En revisión': 'devolucion',
};

/** Etiqueta de color según el estado (usa el bloque BEM .estado con modificadores). */
export default function EtiquetaEstado({ estado }) {
  return <span className={`estado estado--${MODIFICADORES[estado] ?? 'procesando'}`}>{estado}</span>;
}
