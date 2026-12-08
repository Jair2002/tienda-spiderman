import { useEffect, useState } from 'react';
import { PRODUCTOS } from '../data/productos';

const RETARDO_SIMULADO = 400; // ms, simula la latencia de una API

/**
 * Custom hook que simula la obtención de productos desde un back-end.
 * Usa useEffect + setTimeout para imitar una petición asíncrona y expone
 * un estado de carga, de modo que cuando exista la API real solo
 * habrá que cambiar el interior de este hook.
 */
export function useProductos(id) {
  const [productos, setProductos] = useState([]);
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    setCargando(true);
    const temporizador = setTimeout(() => {
      if (id !== undefined) {
        setProducto(PRODUCTOS.find((p) => p.id === Number(id)) ?? null);
      } else {
        setProductos(PRODUCTOS);
      }
      setCargando(false);
    }, RETARDO_SIMULADO);

    // Limpieza: si el componente se desmonta antes, se cancela la "petición".
    return () => clearTimeout(temporizador);
  }, [id]);

  return { productos, producto, cargando };
}
