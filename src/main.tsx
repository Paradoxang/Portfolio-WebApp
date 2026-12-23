// Las dos familias del atlas, servidas por el propio sitio (la CSP solo deja
// `font-src 'self'`). Variables: Bodoni Moda con su eje óptico, Jost con el peso.
import "@fontsource-variable/bodoni-moda/opsz.css";
import "@fontsource-variable/bodoni-moda/opsz-italic.css";
import "@fontsource-variable/jost/wght.css";
import "./atlas/atlas.css";
import "./atlas/interior.css";
import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./App";

export const createRoot = ViteReactSSG({ routes });
