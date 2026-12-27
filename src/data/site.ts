import type { ObraId, PiezaId } from "@/content/types";

/**
 * Datos NEUTROS del sitio: lo que no cambia con el idioma.
 *
 * Contacto, rutas de imágenes, medidas y enlaces. Todo el texto que un
 * visitante lee vive en `src/content/{es,en}.ts`, indexado por las mismas
 * claves (`PiezaId`, `ObraId`) que aparecen aquí. Un componente junta las dos
 * mitades por clave.
 */

/* ── Contacto ── */
export const contact = {
  email: "santiago.miranda.trabajo@gmail.com",
  phone: "+57 318 981 9384",
  phoneHref: "tel:+573189819384",
  /** Solo el número: el mensaje lo pone cada idioma. */
  whatsappNumber: "573189819384",
  instagram: "https://instagram.com/doxdesignsco",
  github: "https://github.com/Paradoxang",
  facebook: "https://www.facebook.com/profile.php?id=61591899361015",
  domain: "doxdesigns.dev",
  /** Coordenadas de Cali, para los datos estructurados de negocio local. */
  geo: { lat: 3.4516, lng: -76.532 },
};

/** Enlace de WhatsApp con el texto ya codificado. */
export function whatsappUrl(text: string): string {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/* ── Imágenes del atlas ──
   Viven en `public/atlas/` y las prepara `herramientas/activos-construccion.py`
   (en la carpeta del rediseño). Los renders llegan sin tocar: la tinta se la
   pone el navegador (`src/atlas/tinta.ts`). */
export const atlas = (archivo: string) => `/atlas/${archivo}`;

/** Un render suyo: archivo y medidas, para reservarle el sitio antes de que cargue. */
export interface Render {
  src: string;
  w: number;
  h: number;
}
const render = (nombre: string, w: number, h: number): Render => ({ src: atlas(`${nombre}.webp`), w, h });

export const renders = {
  lente: render("m-lente", 1200, 990),
  sello: render("m-sello", 300, 353),
  guijarro: render("m-guijarro", 400, 363),
  vela: render("m-vela", 900, 616),
  tableta: render("m-tableta", 1500, 892),
  cinta: render("m-cinta", 760, 495),
  escudo: render("m-escudo", 520, 613),
  llave: render("m-llave", 360, 370),
  nave: render("m-nave", 840, 309),
} as const;

/** La mascota es Nova. En el código conserva el nombre `astro` de la anterior, para que la página no cambie en nada más. */
export interface RenderNova extends Render {
  /** Dónde está la bola de su cabeza (centro x del ancho; centro y y radio del alto), para que `llamas.ts` mueva el fuego. */
  bola: readonly [number, number, number];
}
const nova = (pose: string, w: number, h: number, ...bola: [number, number, number]): RenderNova => ({
  ...render(`nova-${pose}`, w, h),
  bola,
});

/** Las poses que salen de entrada y las tres por las que pasa al tocarla: celebra, sorpresa y pulgar (motor.js). */
export const astros = {
  saludo: nova("saludo", 405, 600, 0.604, 0.3575, 0.172),
  senala: nova("senala", 445, 600, 0.3704, 0.3589, 0.1824),
  soporte: nova("soporte", 338, 600, 0.5467, 0.3437, 0.1549),
  despedida: nova("despedida", 322, 600, 0.4786, 0.2909, 0.1606),
  celebra: nova("celebra", 417, 600, 0.4878, 0.3582, 0.1704),
  sorpresa: nova("sorpresa", 297, 600, 0.4813, 0.3497, 0.1557),
  pulgar: nova("pulgar", 339, 600, 0.5325, 0.3605, 0.1822),
} as const;
export type PoseAstro = keyof typeof astros;

/** Las cuatro piezas de la lámina IV, en su orden: el render y la clave grabada de cada una. */
export const piezas: { id: PiezaId; render: Render; clave: string }[] = [
  { id: "modulo", render: render("m-modulo", 900, 676), clave: "clave-mapa" },
  { id: "astrolabio", render: render("m-astrolabio", 900, 900), clave: "clave-ia" },
  { id: "cristal", render: render("m-cristal", 889, 900), clave: "clave-recado" },
  { id: "boveda", render: render("m-boveda", 928, 1000), clave: "clave-boveda" },
];

/**
 * Las nueve páginas de la lámina V, en su orden. Las tres primeras son
 * trabajos sin publicar: van solo como imagen, sin enlace. Las otras seis son
 * demos y llevan el suyo.
 */
export const obras: { id: ObraId; demo?: string }[] = [
  { id: "kibou" },
  { id: "brinco" },
  { id: "perez-viera" },
  { id: "calidoso", demo: "https://calidoso-test-app.vercel.app/" },
  { id: "gem-eyes", demo: "https://gem-eyes-web-app.vercel.app/" },
  { id: "eco-muestreo", demo: "https://eco-muestreo-app-t4p3.vercel.app/" },
  { id: "hotel-marea", demo: "https://hotelmarea-muestreo-app.vercel.app" },
  { id: "dr-adrian", demo: "https://portfolio-doctor-app.vercel.app/" },
  { id: "vitalis", demo: "https://vitalis-muestreo-app.vercel.app/" },
];
