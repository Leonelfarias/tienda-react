# Surco Discos · Tienda de vinilos en React

Tienda online de vinilos de rock argentino hecha con React. Tiene catálogo con buscador, detalle de cada disco, carrito de compras, inicio de sesión y un panel de administración para agregar, editar y eliminar productos.

## Funcionalidades

- Catálogo con búsqueda por artista
- Detalle de cada disco con ruta propia (`/productos/:id`)
- Carrito con cantidades, subtotales y total; se guarda en el navegador
- Inicio de sesión con roles de cliente y administrador
- Rutas protegidas: solo el administrador entra al panel
- Panel de administración con alta, edición y baja de productos contra una API REST
- Avisos en pantalla al agregar, editar o eliminar

## Tecnologías

| Uso | Herramienta |
|---|---|
| Interfaz | React 19 + Vite |
| Rutas | React Router |
| Estado global | Context API (carrito, autenticación y administración) |
| Datos | API REST en MockAPI (`fetch` con GET, POST, PUT y DELETE) |
| Estilos | CSS propio y Bootstrap |
| Avisos | React Toastify |
| Calidad de código | ESLint |

## Estructura

```
src/
  auth/         Ruta protegida para el panel de administración
  components/   Tarjetas de producto, detalle, carrito y formularios
  context/      Estado global: carrito, sesión y productos del admin
  layouts/      Páginas: inicio, productos, contacto, login, admin
public/data/    Usuarios de prueba para el inicio de sesión
```

## Cómo ejecutarlo

Necesitás [Node.js](https://nodejs.org/) 18 o superior.

```bash
git clone https://github.com/Leonelfarias/tienda-react
cd tienda-react
npm install
npm run dev
```

Abrí `http://localhost:5173` en el navegador.

### Usuarios de prueba

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | `admin@example.com` | `admin123` |
| Cliente | `client@example.com` | `cliente123` |

> El inicio de sesión es una simulación para practicar rutas protegidas: los usuarios se leen de un archivo JSON en el navegador. En un sistema real la validación se hace en el servidor.

## Publicarlo

El proyecto ya incluye `public/_redirects` para que las rutas funcionen en Netlify. Se publica conectando el repositorio en Netlify con el comando `npm run build` y la carpeta `dist`.

## Autor

**Leonel Farias** · Analista de Sistemas
[LinkedIn](https://www.linkedin.com/in/leonel-farias) · [GitHub](https://github.com/Leonelfarias)
