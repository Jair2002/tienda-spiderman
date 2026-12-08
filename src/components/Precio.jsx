import { formatearPrecio } from '../data/formato';
import './Precio.css';

export default function Precio({ cantidad, grande = false }) {
  return <span className={`precio ${grande ? 'precio--grande' : ''}`}>{formatearPrecio(cantidad)}</span>;
}
