import './Valoracion.css';

export default function Valoracion({ puntuacion }) {
  const llenas = Math.round(puntuacion);
  return (
    <div className="valoracion" aria-label={`Valoración ${puntuacion} de 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={`valoracion__estrella ${n <= llenas ? 'valoracion__estrella--llena' : ''}`}>
          ★
        </span>
      ))}
      <span className="valoracion__numero">{puntuacion.toFixed(1)}</span>
    </div>
  );
}
