// PENDIENTE (necesita el sí de Santiago para instalar): las dos familias del
// atlas servidas por el propio sitio. Con los paquetes puestos, aquí van
//   import "@fontsource-variable/bodoni-moda/opsz.css";
//   import "@fontsource-variable/bodoni-moda/opsz-italic.css";
//   import "@fontsource-variable/jost/wght.css";
// Hasta entonces la página usa las familias de respaldo de `atlas.css`.
import "./atlas/atlas.css";
import "./atlas/interior.css";
import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./App";

export const createRoot = ViteReactSSG({ routes });
