import { useEffect } from 'react';

/** Custom hook que actualiza el título de la pestaña del navegador en cada vista. */
export function useTituloPagina(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | SpiderStore` : 'SpiderStore';
  }, [titulo]);
}
