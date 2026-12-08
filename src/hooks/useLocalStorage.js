import { useEffect, useState } from 'react';

/**
 * Custom hook: funciona igual que useState, pero guarda el valor en
 * localStorage para que no se pierda al recargar la página.
 * Sustituye temporalmente a la base de datos (carrito, pedidos, devoluciones).
 */
export function useLocalStorage(clave, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const guardado = window.localStorage.getItem(clave);
      return guardado !== null ? JSON.parse(guardado) : valorInicial;
    } catch {
      return valorInicial;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(clave, JSON.stringify(valor));
    } catch {
      // Si el navegador no permite localStorage, la app sigue funcionando en memoria.
    }
  }, [clave, valor]);

  return [valor, setValor];
}
