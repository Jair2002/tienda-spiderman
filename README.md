# SpiderStore · Tienda online con temática de Spiderman

Front-end de una tienda online desarrollado con **React 18**, **React Router v6**, **hooks**
y **CSS con metodología BEM**. No usa base de datos: los productos son datos de prueba
(`src/data/productos.js`) y los usuarios, el carrito, los pedidos y las devoluciones se guardan en `localStorage`.

## Cómo ejecutarlo en local

Requisitos: Node.js 18 o superior.

```bash
npm install      # instala dependencias (crea node_modules)
npm run dev      # arranca el servidor de desarrollo en http://localhost:5173
npm run build    # genera la versión de producción en /dist
npm run preview  # sirve la versión de producción en local
```

## Despliegue en Vercel

1. Sube esta carpeta a un repositorio de GitHub.
2. En https://vercel.com → *Add New → Project* → importa el repositorio.
3. Vercel detecta Vite automáticamente (Build: `npm run build`, Output: `dist`). Pulsa *Deploy*.
4. El archivo `vercel.json` redirige todas las rutas a `index.html` para que React Router
   funcione al recargar páginas como `/catalogo` o `/producto/3`.

## Rutas (React Router v6)

| Ruta | Vista | Descripción |
|---|---|---|
| `/` | Inicio | Banner, categorías y productos mejor valorados |
| `/catalogo` | Catálogo | Buscador + filtros por categoría, fabricante, precio, disponibilidad y orden (todos en la URL: `?q=&categoria=&empresa=&precioMax=&disponibles=&orden=`) |
| `/producto/:id` | DetalleProducto | Ficha con descripción larga, atributos, stock y cantidad |
| `/carrito` | Carrito | Productos, cantidades, resumen y envío gratis desde $999 |
| `/login` | Login | Inicio de sesión con correo y contraseña o con Google (simulado) |
| `/registro` | Registro | Alta con nombre, apellidos y Gmail; aviso de que esos datos no se pueden cambiar |
| `/checkout` 🔒 | Checkout | Envío + tarjeta (espacio cada 4 dígitos), caducidad MM/AA y CVV de 3 dígitos |
| `/pedido/:id` 🔒 | ConfirmacionPedido | Confirmación/detalle de un pedido |
| `/pedidos` 🔒 | MisPedidos | Historial de compras del usuario |
| `/devoluciones` 🔒 | Devoluciones | Solicitud de devolución con aviso flotante e historial (`?pedido=` en la URL) |
| `/perfil` 🔒 | Perfil | ID y datos fijos; imagen, dirección y tarjetas (próximamente) editables |

🔒 = ruta protegida con `RutaProtegida`: sin sesión redirige a `/login` y, al entrar, vuelve a donde estaba.
| `*` | NoEncontrado | Página 404 |

## Usuarios (sin back-end)

- Cada usuario recibe un **ID único** al registrarse (formato `SPD-AAAA-XXXXXX`, se comprueba que no se repita).
- Registro solo con cuentas **@gmail.com**. El botón **"Continuar con Google" es una simulación**: un inicio de
  sesión real con Google necesita registrar la app en Google Cloud y un back-end que valide el token.
- La contraseña se guarda cifrada con SHA-256 (`crypto.subtle`), nunca en texto plano.
- Nombre, apellidos, correo e ID no se pueden modificar (se avisa antes de registrarse).
- Cada usuario solo ve sus propios pedidos y devoluciones.

## Funcionalidad principal

1. **Compra de uno o varios productos** (requiere sesión): catálogo → detalle → carrito → login/registro → pago con tarjeta → confirmación.
2. **Devolución de pedidos**: Mis pedidos → Devolver → elegir productos y motivo → aviso flotante "en revisión" → historial.
3. **Buscador** sobre nombre, categoría, fabricante, descripción y atributos específicos (talla, plataforma...).

## Componentes (33 componentes funcionales + 12 páginas)

**Estructura**: `Layout`, `Cabecera`, `Navegacion`, `BuscadorCabecera`, `IconoCarrito`, `PiePagina`, `Notificacion`
**Catálogo**: `Banner`, `CategoriasDestacadas`, `BarraBusqueda`, `FiltrosCatalogo`, `ListaProductos`, `TarjetaProducto`,
`Precio`, `Valoracion`, `BotonAgregarCarrito`, `SelectorCantidad`, `TablaAtributos`
**Compra**: `ElementoCarrito`, `ResumenCarrito`, `FormularioPago`, `PasosCompra`
**Pedidos/devoluciones**: `TarjetaPedido`, `EtiquetaEstado`, `FormularioDevolucion`
**Usuarios**: `RutaProtegida`, `Avatar`, `IconoPerfil`, `BotonGoogle`, `ModalGoogle`, `AvisoFlotante`
**Utilidad**: `EstadoVacio`, `Cargando`
**Páginas**: `Inicio`, `Catalogo`, `DetalleProducto`, `Carrito`, `Checkout`, `ConfirmacionPedido`, `MisPedidos`, `Devoluciones`, `Login`, `Registro`, `Perfil`, `NoEncontrado`
(+ `App`, `UsuarioProvider` y `TiendaProvider`)

## Hooks

| Hook | Tipo | Dónde se usa |
|---|---|---|
| `useState` | React | Cabecera (menú), BuscadorCabecera, DetalleProducto (cantidad), FormularioPago, FormularioDevolucion, Login, Registro, Perfil, BotonGoogle, ModalGoogle, Devoluciones (aviso), TiendaContext, todos los custom hooks |
| `useEffect` | React | Notificacion (auto-ocultar), FormularioDevolucion (reiniciar selección), ModalGoogle (cerrar con Escape), Perfil (sincronizar dirección), useProductos, useLocalStorage, useBuscador, useTituloPagina |
| `useContext` | React | useTienda, useUsuario |
| `useRef` | React | Perfil (abrir el selector de imagen) |
| `useMemo`, `useCallback` | React | useBuscador |
| `useParams`, `useNavigate`, `useSearchParams`, `useLocation` | React Router | DetalleProducto, ConfirmacionPedido, Checkout, Catalogo, Devoluciones, BuscadorCabecera, Login, Registro, Perfil, RutaProtegida |
| **`useBuscador`** | Custom | Catalogo: filtros guardados en la URL, búsqueda con debounce, relevancia ponderada, filtros por categoría/fabricante/precio/stock y conteo por categoría |
| **`useProductos`** | Custom | Inicio, Catalogo, DetalleProducto: simula la petición al back-end con estado de carga |
| **`useLocalStorage`** | Custom | TiendaContext: persiste carrito, pedidos y devoluciones |
| **`useTituloPagina`** | Custom | Todas las páginas: título de la pestaña |
| **`useTienda`** | Custom | Cualquier componente que necesite el carrito, pedidos o devoluciones |
| **`useUsuario`** | Custom | Sesión, registro, login, Google simulado y edición de perfil |

## Navegación sin recargar

Toda la navegación interna usa `Link`, `NavLink`, `useNavigate` o `<Navigate />` de React Router:
no hay ningún `<a href>` ni `window.location`. Tampoco hay estilos inline (`style={{}}`): todo el estilo está en hojas CSS con BEM.

## Metodología BEM

Cada componente tiene su propia hoja de estilos con un bloque del mismo nombre:

```css
.tarjeta-producto { }                 /* Bloque */
.tarjeta-producto__imagen { }         /* Elemento */
.tarjeta-producto--agotado { }        /* Modificador */
```

Bloques reutilizables globales (`src/styles/global.css`): `.boton` (`--primario`, `--secundario`,
`--contorno`, `--peligro`, `--pequeno`, `--bloque`), `.pagina`, `.campo`, `.estado`.

## Estructura

```
src/
├── App.jsx              # Rutas
├── main.jsx             # Punto de entrada (createRoot + BrowserRouter + TiendaProvider)
├── components/          # Componentes reutilizables (.jsx + .css BEM)
├── pages/               # Vistas asociadas a rutas
├── hooks/               # Custom hooks
├── context/             # Estado global de la tienda
├── data/                # Datos de prueba (mocks) y utilidades de formato
└── styles/global.css    # Variables CSS y bloques globales
```
