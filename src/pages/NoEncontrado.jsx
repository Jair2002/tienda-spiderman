import { Link } from 'react-router-dom';
import EstadoVacio from '../components/EstadoVacio';
import { useTituloPagina } from '../hooks/useTituloPagina';

export default function NoEncontrado() {
  useTituloPagina('Página no encontrada');
  return (
    <div className="pagina">
      <EstadoVacio icono="🕸️" titulo="Error 404" texto="Esta página quedó atrapada en la telaraña.">
        <Link to="/" className="boton boton--primario">Volver al inicio</Link>
      </EstadoVacio>
    </div>
  );
}
