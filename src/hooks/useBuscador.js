import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIAS } from '../data/productos';

const RETARDO_BUSQUEDA = 300; // ms de espera antes de aplicar lo que se escribe (debounce)

const VALORES_POR_DEFECTO = {
  q: '',
  categoria: 'Todas',
  empresa: 'Todas',
  orden: 'relevancia',
  precioMax: '',
  disponibles: '',
};

/** Normaliza texto para buscar sin importar mayúsculas ni acentos ("Cómic" = "comic"). */
const normalizar = (texto) =>
  String(texto).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/**
 * Calcula la relevancia de un producto para el término buscado.
 * Cada campo tiene un peso: coincidir en el nombre vale más que en la descripción.
 * Devuelve 0 si alguna palabra del término no aparece en el producto.
 */
function calcularRelevancia(producto, palabras) {
  if (palabras.length === 0) return 1;
  const campos = [
    { texto: producto.nombre, peso: 5 },
    { texto: producto.categoria, peso: 4 },
    { texto: producto.empresa, peso: 3 },
    { texto: Object.values(producto.atributos).join(' '), peso: 2 },
    { texto: producto.descripcionCorta, peso: 1 },
  ].map((campo) => ({ ...campo, texto: normalizar(campo.texto) }));

  let puntuacion = 0;
  for (const palabra of palabras) {
    const pesos = campos.filter((c) => c.texto.includes(palabra)).map((c) => c.peso);
    if (pesos.length === 0) return 0; // todas las palabras deben aparecer
    puntuacion += Math.max(...pesos);
  }
  return puntuacion;
}

const ORDENADORES = {
  // Sin búsqueda todos empatan y se respeta el orden del catálogo (sort es estable).
  relevancia: (a, b) => b.relevancia - a.relevancia,
  'precio-asc': (a, b) => a.precio - b.precio,
  'precio-desc': (a, b) => b.precio - a.precio,
  valoracion: (a, b) => b.valoracion - a.valoracion,
  nombre: (a, b) => a.nombre.localeCompare(b.nombre),
};

/**
 * Custom hook del buscador de la tienda SpiderStore.
 *
 * - Guarda los filtros en la URL (?q=&categoria=&empresa=&orden=&precioMax=&disponibles=),
 *   así una búsqueda se puede compartir, recargar o recorrer con los botones atrás/adelante.
 * - Aplica "debounce" al texto: espera 300 ms tras dejar de escribir antes de buscar.
 * - Busca por nombre, categoría, fabricante, atributos específicos (talla, plataforma...) y
 *   descripción, sin distinguir acentos, y ordena por relevancia ponderada.
 * - Filtra por categoría, fabricante, precio máximo y disponibilidad (stock).
 * - Calcula cuántos productos hay en cada categoría y el rango de precios del catálogo.
 *
 * Cuando exista la base de datos, estos mismos filtros se enviarán como parámetros a la API.
 */
export function useBuscador(productos) {
  const [parametros, setParametros] = useSearchParams();
  const leer = (clave) => parametros.get(clave) ?? VALORES_POR_DEFECTO[clave];

  const filtros = {
    q: leer('q'),
    categoria: leer('categoria'),
    empresa: leer('empresa'),
    orden: leer('orden'),
    precioMax: leer('precioMax'),
    disponibles: leer('disponibles') === 'si',
  };

  // Texto que se ve en el input (se actualiza al instante) y texto aplicado (con retraso).
  const [texto, setTexto] = useState(filtros.q);

  // Cambia uno o varios filtros en la URL sin recargar la página.
  const cambiarFiltros = useCallback(
    (cambios) => {
      setParametros(
        (actuales) => {
          const nuevos = new URLSearchParams(actuales);
          Object.entries(cambios).forEach(([clave, valor]) => {
            const valorTexto = valor === true ? 'si' : valor === false ? '' : String(valor ?? '');
            if (valorTexto === '' || valorTexto === VALORES_POR_DEFECTO[clave]) nuevos.delete(clave);
            else nuevos.set(clave, valorTexto);
          });
          return nuevos;
        },
        { replace: true }
      );
    },
    [setParametros]
  );

  // Si la URL cambia desde fuera (buscador de la cabecera, botón atrás) se sincroniza el input.
  useEffect(() => {
    setTexto(filtros.q);
  }, [filtros.q]);

  // Debounce: solo se escribe en la URL cuando el usuario deja de teclear 300 ms.
  useEffect(() => {
    if (texto === filtros.q) return undefined;
    const temporizador = setTimeout(() => cambiarFiltros({ q: texto }), RETARDO_BUSQUEDA);
    return () => clearTimeout(temporizador);
  }, [texto, filtros.q, cambiarFiltros]);

  const empresas = useMemo(
    () => ['Todas', ...[...new Set(productos.map((p) => p.empresa))].sort((a, b) => a.localeCompare(b))],
    [productos]
  );

  const rangoPrecios = useMemo(() => {
    if (productos.length === 0) return { minimo: 0, maximo: 0 };
    const precios = productos.map((p) => p.precio);
    return { minimo: Math.min(...precios), maximo: Math.max(...precios) };
  }, [productos]);

  const precioMaximo = filtros.precioMax === '' ? rangoPrecios.maximo : Number(filtros.precioMax);
  const palabras = normalizar(filtros.q).split(/\s+/).filter(Boolean);

  // Productos que cumplen todo salvo la categoría (sirve para contar por categoría).
  const coincidencias = useMemo(
    () =>
      productos
        .map((p) => ({ ...p, relevancia: calcularRelevancia(p, palabras) }))
        .filter(
          (p) =>
            p.relevancia > 0 &&
            (filtros.empresa === 'Todas' || p.empresa === filtros.empresa) &&
            p.precio <= precioMaximo &&
            (!filtros.disponibles || p.stock > 0)
        ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [productos, palabras.join(' '), filtros.empresa, precioMaximo, filtros.disponibles]
  );

  const conteoPorCategoria = useMemo(() => {
    const conteo = { Todas: coincidencias.length };
    CATEGORIAS.forEach((cat) => {
      conteo[cat] = coincidencias.filter((p) => p.categoria === cat).length;
    });
    return conteo;
  }, [coincidencias]);

  const resultados = useMemo(
    () =>
      coincidencias
        .filter((p) => filtros.categoria === 'Todas' || p.categoria === filtros.categoria)
        .sort(ORDENADORES[filtros.orden] ?? ORDENADORES.relevancia),
    [coincidencias, filtros.categoria, filtros.orden]
  );

  const hayFiltrosActivos = [...parametros.keys()].length > 0 || texto !== '';

  return {
    texto,
    setTexto,
    categoria: filtros.categoria,
    setCategoria: (categoria) => cambiarFiltros({ categoria }),
    empresa: filtros.empresa,
    setEmpresa: (empresa) => cambiarFiltros({ empresa }),
    empresas,
    orden: filtros.orden,
    setOrden: (orden) => cambiarFiltros({ orden }),
    precioMax: precioMaximo,
    setPrecioMax: (valor) => cambiarFiltros({ precioMax: Number(valor) >= rangoPrecios.maximo ? '' : valor }),
    rangoPrecios,
    soloDisponibles: filtros.disponibles,
    setSoloDisponibles: (valor) => cambiarFiltros({ disponibles: valor }),
    conteoPorCategoria,
    resultados,
    hayFiltrosActivos,
    limpiarFiltros: () => {
      setTexto('');
      setParametros({}, { replace: true });
    },
  };
}
