import './Cargando.css';

export default function Cargando({ texto = 'Cargando...' }) {
  return (
    <div className="cargando" role="status">
      <span className="cargando__spinner" aria-hidden="true" />
      <span className="cargando__texto">{texto}</span>
    </div>
  );
}
