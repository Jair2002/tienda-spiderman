import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import RutaProtegida from './components/RutaProtegida';
import Inicio from './pages/Inicio';
import Catalogo from './pages/Catalogo';
import DetalleProducto from './pages/DetalleProducto';
import Carrito from './pages/Carrito';
import Checkout from './pages/Checkout';
import ConfirmacionPedido from './pages/ConfirmacionPedido';
import MisPedidos from './pages/MisPedidos';
import Devoluciones from './pages/Devoluciones';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Perfil from './pages/Perfil';
import NoEncontrado from './pages/NoEncontrado';

// Rutas de la aplicación con React Router v6.
// Todas comparten el Layout (cabecera, pie y notificaciones) mediante <Outlet />.
// Las rutas dentro de <RutaProtegida /> exigen haber iniciado sesión.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="catalogo" element={<Catalogo />} />
        <Route path="producto/:id" element={<DetalleProducto />} />
        <Route path="carrito" element={<Carrito />} />
        <Route path="login" element={<Login />} />
        <Route path="registro" element={<Registro />} />

        <Route element={<RutaProtegida />}>
          <Route path="checkout" element={<Checkout />} />
          <Route path="pedido/:id" element={<ConfirmacionPedido />} />
          <Route path="pedidos" element={<MisPedidos />} />
          <Route path="devoluciones" element={<Devoluciones />} />
          <Route path="perfil" element={<Perfil />} />
        </Route>

        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  );
}
