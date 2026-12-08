import { Navigate, useNavigate } from 'react-router-dom';
import { useTienda } from '../context/TiendaContext';
import FormularioPago from '../components/FormularioPago';
import ResumenCarrito from '../components/ResumenCarrito';
import PasosCompra from '../components/PasosCompra';
import { useTituloPagina } from '../hooks/useTituloPagina';

export default function Checkout() {
  useTituloPagina('Pago');
  const { carrito, crearPedido, mostrarNotificacion } = useTienda();
  const navigate = useNavigate();

  // Si el carrito está vacío no tiene sentido pagar: redirección con <Navigate />.
  if (carrito.length === 0) return <Navigate to="/carrito" replace />;

  const confirmar = (cliente) => {
    const pedido = crearPedido(cliente);
    mostrarNotificacion(`¡Compra realizada! Pedido ${pedido.id}`);
    navigate(`/pedido/${pedido.id}`, { replace: true });
  };

  return (
    <div className="pagina">
      <PasosCompra pasoActual={1} />
      <h1 className="pagina__titulo">Finalizar compra</h1>
      <p className="pagina__subtitulo">Pago simulado con tarjeta: no se realiza ningún cargo real.</p>

      <div className="pagina__grid">
        <FormularioPago alConfirmar={confirmar} />
        <ResumenCarrito />
      </div>
    </div>
  );
}
