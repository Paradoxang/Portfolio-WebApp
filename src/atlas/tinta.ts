/**
 * Los renders, Nova y la foto de Santiago, pasados a las tintas de la página en el
 * navegador y al tamaño exacto al que se ven.
 *
 * En la maqueta la trama venía horneada en cada imagen (`herramientas/
 * laminas-f.py`) y el navegador la reescalaba: los puntos salían blandos y, en
 * pantallas densas, con rayas. Aquí la imagen llega sin tocar, se dibuja al
 * tamaño de su caja en píxeles de pantalla y la trama se calcula sobre esos
 * píxeles, con el mismo paso que los puntos de CSS (7 px): media celda para
 * los renders y un tercio para los pequeños.
 *
 * Tres recetas:
 *
 *  · `tres`   renders: rampa fría de cinco tintas con trama a 45° y, donde el
 *             render era cálido, rampa naranja de tres a 75°.
 *  · `nova`   Nova, a cualquier tamaño y sobre cualquier suelo: violeta y
 *             naranja mezclados suave. Es la risografía de la portada con la
 *             parte fría más abierta: el traje sigue negro, pero en las
 *             láminas de noche se le ven las solapas y los pliegues.
 *  · `autor`  su foto: una sola tinta sobre papel hueso.
 *
 * El `<img>` no se cambia por otro nodo: recibe el resultado como `data:`
 * (la CSP permite `data:` en imágenes y no `blob:`). Así el CSS, las
 * animaciones y React siguen viendo el mismo elemento. Mientras no está lista,
 * la imagen guarda su sitio sin verse (regla `html.js img[data-tinta]` de
 * atlas.css); si algo falla, se enseña el render tal cual.
 */

type Tinta = readonly [number, number, number];
type Receta = "tres" | "nova" | "autor";
type Suelo = "noche" | "uv" | "fundido" | "hueso";

const hx = (h: string): Tinta => [
  parseInt(h.slice(1, 3), 16),
  parseInt(h.slice(3, 5), 16),
  parseInt(h.slice(5, 7), 16),
];
const rampa = (...c: string[]): Tinta[] => c.map(hx);

const FRIO = rampa("#120A1F", "#3A1E9E", "#6A3DF0", "#B9A2FF", "#F4EBDD");
const FUEGO = rampa("#C43A06", "#FF6A1A", "#FFC46B");

/** La rampa depende del fondo de la lámina: ninguna tinta de la imagen es del color de su suelo. */
const SUELOS: Record<Suelo, { frio: Tinta[]; fuego: Tinta[] }> = {
  noche: { frio: FRIO, fuego: FUEGO },
  uv: { frio: rampa("#120A1F", "#24115F", "#3B1FA6", "#B9A2FF", "#F4EBDD"), fuego: FUEGO },
  fundido: { frio: FRIO, fuego: rampa("#FFC46B", "#FFE2B0", "#F4EBDD") },
  hueso: { frio: rampa("#120A1F", "#3A1E9E", "#6A3DF0", "#9C83F7", "#D6C8FF"), fuego: FUEGO },
};

const NOVA_FRIO = rampa("#0B0514", "#2A1466", "#6A3DF0", "#B9A2FF", "#F4EBDD");
const NOVA_FUEGO = rampa("#3D0E00", "#C43A06", "#FF6A1A", "#FFC46B", "#FFF3DC");
const PAPEL = hx("#F4EBDD");
const VACIO = hx("#120A1F");

/**
 * Entre qué luminancias se estira cada render (percentiles 3 y 97 dentro de su
 * silueta). Las saca `herramientas/activos-construccion.py` del archivo
 * entero; aquí no se pueden medir, porque la imagen llega ya reducida.
 */
const RANGOS: Record<string, readonly [number, number]> = {
  "m-lente": [0.2489, 0.9527],
  "m-sello": [0.1466, 0.9258],
  "m-guijarro": [0.0435, 0.8747],
  "m-vela": [0.1844, 0.8059],
  "m-modulo": [0.1551, 0.8678],
  "m-astrolabio": [0.2508, 0.8754],
  "m-cristal": [0.0185, 0.7408],
  "m-boveda": [0.0315, 0.8762],
  "m-tableta": [0.0493, 0.753],
  "m-cinta": [0.1382, 0.9423],
  "m-escudo": [0.1113, 0.851],
  "m-llave": [0.1416, 0.8862],
  "m-nave": [0.071, 0.8734],
};

/** Lo que cada render necesitó de propio tras la revisión a ciegas de la ronda 3. */
const AJUSTES: Record<string, { gamma?: number; gammaFuego?: number; fuegoPlano?: boolean }> = {
  "m-lente": { fuegoPlano: true }, // la trama moteaba el aro naranja, que es fino
  "m-guijarro": { gamma: 0.72 }, // se iba a oscuro y perdía las facetas
  "m-vela": { gammaFuego: 2 }, // el lado cálido quedaba plano
};

/** Paso de la trama, en px de CSS. Los puntos de CSS de la página van a 7. */
const PASO = 7 / 2;
const PASO_CHICO = 7 / 3;
const PASO_AUTOR = 4;
const PASO_NOVA_GRANDE = 5;
/** Por debajo de esta altura un render es «pequeño»: la nave, una Nova de teléfono. */
const ALTO_CHICO = 180;
/** Techo de píxeles por imagen: por encima, se dibuja algo más pequeña y el navegador la estira. */
const MAX_PIXELES = 1_300_000;
const MAX_DENSIDAD = 2;

const DEG = Math.PI / 180;
const fija = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Curva de potencia en tabla: `(lum / techo) ** gamma` sin llamar a `Math.pow` por píxel. */
function tabla(gamma: number, techo = 1): Float32Array {
  const t = new Float32Array(1025);
  for (let i = 0; i <= 1024; i++) t[i] = Math.pow(fija(i / 1024 / techo), gamma);
  return t;
}
/** Las dos curvas de Nova. `escenas.js` lleva las mismas cuentas en su sombreador: se cambian juntas. */
const CURVA_NOVA_FRIO = tabla(0.66, 0.85);
const CURVA_NOVA_FUEGO = tabla(1.1);

interface Trama {
  cx: number;
  sx: number;
  k: number;
}
const trama = (celda: number, grados: number): Trama => ({
  cx: Math.cos(grados * DEG),
  sx: Math.sin(grados * DEG),
  k: (2 * Math.PI) / celda,
});
/** Umbral de punto agrupado, de 0 a 1, sobre una rejilla girada. */
const umbral = (t: Trama, x: number, y: number) =>
  0.5 + 0.25 * (Math.cos((x * t.cx + y * t.sx) * t.k) + Math.cos((-x * t.sx + y * t.cx) * t.k));

/**
 * Posteriza `lum` a las tintas de `cols`; el umbral de la trama decide entre
 * dos vecinas. El borde del punto se suaviza en `filo` (medio píxel): es lo
 * que el reescalado del navegador hacía, mal, en la maqueta.
 */
function tinta(out: Uint8ClampedArray, o: number, cols: Tinta[], lumGamma: number, th: number, filo: number) {
  const n = cols.length - 1;
  const t = lumGamma * n;
  let base = Math.floor(t);
  if (base > n - 1) base = n - 1;
  const d = (t - base - th) / filo;
  const m = d <= -1 ? 0 : d >= 1 ? 1 : 0.5 + d * (0.75 - 0.25 * d * d);
  const a = cols[base];
  const b = cols[base + 1];
  out[o] = a[0] + (b[0] - a[0]) * m;
  out[o + 1] = a[1] + (b[1] - a[1]) * m;
  out[o + 2] = a[2] + (b[2] - a[2]) * m;
}

interface Opciones {
  receta: Receta;
  suelo: Suelo;
  nombre: string;
  /** Paso de la trama en píxeles del lienzo. */
  celda: number;
}

/** Pasa a la tinta de Nova un recorte que empieza en (`x0`, `y0`) de su imagen: la trama cae donde caería en la entera. */
export function pasarNova(px: Uint8ClampedArray, w: number, h: number, celda: number, x0 = 0, y0 = 0) {
  const filo = 1.1 / celda;
  const fria = trama(celda, 30);
  const calida = trama(celda, 75);
  const gFrio = CURVA_NOVA_FRIO;
  const gFuego = CURVA_NOVA_FUEGO;
  const tmp = new Uint8ClampedArray(4);
  for (let y = 0, o = 0; y < h; y++) {
    for (let x = 0; x < w; x++, o += 4) {
      if (px[o + 3] === 0) continue;
      const r = px[o];
      const g = px[o + 1];
      const b = px[o + 2];
      const q = (((0.2126 * r + 0.7152 * g + 0.0722 * b) / 255) * 1024) | 0;
      // el fuego: lo cálido (naranja, crema) contra el traje violeta
      const cal = g > b * 0.9 ? fija((r - b - 40) / 70) * fija((r - 120) / 60) : 0;
      tinta(tmp, 0, NOVA_FRIO, gFrio[q], umbral(fria, x + x0, y + y0), filo);
      let c0 = tmp[0];
      let c1 = tmp[1];
      let c2 = tmp[2];
      if (cal > 0) {
        tinta(tmp, 0, NOVA_FUEGO, gFuego[q], umbral(calida, x + x0, y + y0), filo);
        c0 += (tmp[0] - c0) * cal;
        c1 += (tmp[1] - c1) * cal;
        c2 += (tmp[2] - c2) * cal;
      }
      px[o] = c0;
      px[o + 1] = c1;
      px[o + 2] = c2;
    }
  }
}

function pasar(px: Uint8ClampedArray, w: number, h: number, op: Opciones) {
  const filo = 1.1 / op.celda;

  if (op.receta === "autor") {
    const tr = trama(op.celda, 45);
    const curva = tabla(0.82);
    for (let y = 0, o = 0; y < h; y++) {
      for (let x = 0; x < w; x++, o += 4) {
        const lum = (0.2126 * px[o] + 0.7152 * px[o + 1] + 0.0722 * px[o + 2]) / 255;
        const l = curva[(fija((lum - 0.04) / 0.72) * 1024) | 0];
        const d = (umbral(tr, x, y) * 0.94 + 0.03 - l) / filo;
        const m = d <= -1 ? 0 : d >= 1 ? 1 : 0.5 + d * (0.75 - 0.25 * d * d);
        px[o] = PAPEL[0] + (VACIO[0] - PAPEL[0]) * m;
        px[o + 1] = PAPEL[1] + (VACIO[1] - PAPEL[1]) * m;
        px[o + 2] = PAPEL[2] + (VACIO[2] - PAPEL[2]) * m;
        px[o + 3] = 255;
      }
    }
    return;
  }

  if (op.receta === "nova") return pasarNova(px, w, h, op.celda);

  const { frio, fuego } = SUELOS[op.suelo];
  const aj = AJUSTES[op.nombre] ?? {};
  const [lo, hi] = RANGOS[op.nombre] ?? [0.05, 0.9];
  const ancho = Math.max(hi - lo, 1e-3);
  const fria = trama(op.celda, 45);
  const calida = trama(op.celda, 75);
  const gFrio = tabla(aj.gamma ?? 0.95);
  const gFuego = tabla(aj.gammaFuego ?? 1);
  for (let y = 0, o = 0; y < h; y++) {
    for (let x = 0; x < w; x++, o += 4) {
      if (px[o + 3] === 0) continue;
      const r = px[o];
      const b = px[o + 2];
      const lum = fija(((0.2126 * r + 0.7152 * px[o + 1] + 0.0722 * b) / 255 - lo) / ancho);
      const q = (lum * 1024) | 0;
      // solo lo que era cálido en el render se queda con la plancha naranja
      if (fija((r - b - 45) / 60) * fija((r - 150) / 50) > 0.5) {
        tinta(px, o, fuego, gFuego[q], aj.fuegoPlano ? 0.5 : umbral(calida, x, y), filo);
      } else {
        tinta(px, o, frio, gFrio[q], umbral(fria, x, y), filo);
      }
    }
  }
}

/** `/atlas/m-lente.webp` → `m-lente`. */
const nombreDe = (src: string) => src.slice(src.lastIndexOf("/") + 1).replace(/\.\w+$/, "");

/** El lienzo y el paso de trama que tocan a una caja de `cw` × `ch` px de CSS. */
export function medidas(receta: Receta, cw: number, ch: number) {
  let escala = Math.min(devicePixelRatio || 1, MAX_DENSIDAD);
  if (cw * ch * escala * escala > MAX_PIXELES) escala = Math.sqrt(MAX_PIXELES / (cw * ch));
  const paso =
    receta === "autor" ? PASO_AUTOR : receta === "nova" && ch >= 600 ? PASO_NOVA_GRANDE : ch < ALTO_CHICO ? PASO_CHICO : PASO;
  return { w: Math.max(1, Math.round(cw * escala)), h: Math.max(1, Math.round(ch * escala)), celda: paso * escala };
}

/** Lo que se espera a un render antes de darlo por perdido y enseñarlo sin tinta. */
const ESPERA_MAX = 8000;

export function cargar(src: string): Promise<HTMLImageElement> {
  return new Promise((bien, mal) => {
    const im = new Image();
    im.decoding = "async";
    const reloj = window.setTimeout(() => {
      im.onload = im.onerror = null;
      mal(new Error(`tarda demasiado ${src}`));
    }, ESPERA_MAX);
    im.onload = () => {
      clearTimeout(reloj);
      bien(im);
    };
    im.onerror = () => {
      clearTimeout(reloj);
      mal(new Error(`no carga ${src}`));
    };
    im.src = src;
  });
}

function aDataUrl(lienzo: HTMLCanvasElement): Promise<string> {
  return new Promise((bien, mal) => {
    lienzo.toBlob((blob) => {
      if (!blob) return mal(new Error("sin blob"));
      const lector = new FileReader();
      lector.onload = () => bien(lector.result as string);
      lector.onerror = () => mal(lector.error ?? new Error("sin lectura"));
      lector.readAsDataURL(blob);
    }, "image/png");
  });
}

/** Lo que no se ve todavía espera a un rato libre, pero poco: con el 3D andando casi no los hay. */
const ocioso: (f: () => void) => void =
  typeof requestIdleCallback === "function"
    ? (f) => requestIdleCallback(f, { timeout: 120 })
    : (f) => setTimeout(f, 30);

const enPantalla = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
};

/** Un render en la fila. Su archivo se pide aparte: la fila solo ordena el trabajo de dibujar. */
interface Tarea {
  /** Para qué imágenes es, y con qué pedido: si ya ninguna lo quiere, no se dibuja. */
  para: { img: HTMLImageElement; pedido: string }[];
  /** Pedida por adelantado (otra pose, otro ángulo): nadie la espera en pantalla, pero se quiere. */
  adelantada: boolean;
  origen?: HTMLImageElement;
  dibujar(origen: HTMLImageElement): Promise<void>;
  fallar(e: unknown): void;
}

export interface Entintador {
  /** Cambia la imagen de origen (otra pose de Nova, otro ángulo de su cabeza) y la pasa a tinta. */
  cambiar(img: HTMLImageElement, src: string): void;
  /** Deja preparadas otras imágenes al tamaño de `img`, para que el cambio sea inmediato. */
  preparar(img: HTMLImageElement, fuentes: string[]): void;
  /** La página va a saltar a `y` (px del documento): lo que se verá allí se pasa a tinta ya, antes que lo demás. */
  adelantar(y: number): void;
  detener(): void;
}

/** Pasa a tinta todos los `img[data-tinta]` de `raiz`, según se acercan a la pantalla. */
export function entintar(raiz: ParentNode): Entintador {
  let vivo = true;
  const lienzo = document.createElement("canvas");
  const ctx = lienzo.getContext("2d", { willReadFrequently: true });
  const hechas = new Map<string, Promise<string>>();
  /** Lo último que se pidió para cada imagen: un resultado viejo no pisa a uno nuevo. */
  const pedida = new WeakMap<HTMLImageElement, string>();
  /** Ancho de caja con el que se entintó cada una, para rehacerla si cambia. */
  const anchos = new WeakMap<HTMLImageElement, number>();
  const cola: Tarea[] = [];
  const enCola = new Map<string, Tarea>();
  /** Las del sitio al que va la página (un enlace del menú): van antes incluso que lo que pasa por pantalla de camino. */
  const primeras = new WeakSet<HTMLImageElement>();
  let ocupado = false;

  const vigente = (t: Tarea) => t.adelantada || t.para.some((q) => pedida.get(q.img) === q.pedido);
  const aLaVista = (t: Tarea) => t.para.some((q) => pedida.get(q.img) === q.pedido && enPantalla(q.img));
  const esperada = (t: Tarea) => t.para.some((q) => pedida.get(q.img) === q.pedido && primeras.has(q.img));

  function siguiente() {
    if (ocupado || !vivo) return;
    // lo que ya nadie quiere (otra pose, otro ancho de ventana) sale de la fila sin dibujarse
    for (let i = cola.length - 1; i >= 0; i--) {
      const t = cola[i];
      if (vigente(t)) continue;
      cola.splice(i, 1);
      t.fallar(new Error("pedido viejo"));
    }
    const prontas = cola.filter((t) => t.origen);
    if (!prontas.length) return;
    // primero el sitio al que se va y lo que está en pantalla; lo demás, por orden de llegada
    const visible = prontas.find(esperada) ?? prontas.find(aLaVista);
    const tarea = visible ?? prontas[0];
    const origen = tarea.origen as HTMLImageElement;
    cola.splice(cola.indexOf(tarea), 1);
    ocupado = true;
    const correr = () => {
      if (!vivo) return;
      tarea.dibujar(origen).finally(() => {
        ocupado = false;
        siguiente();
      });
    };
    if (visible) setTimeout(correr, 0);
    else ocioso(correr);
  }

  /** Una imagen pasada a tinta a `w` × `h` px de CSS, como `data:`. Se guarda: pedirla dos veces no la rehace. */
  function hacer(
    src: string,
    receta: Receta,
    suelo: Suelo,
    cw: number,
    ch: number,
    para?: { img: HTMLImageElement; pedido: string }
  ): Promise<string> {
    const { w, h, celda } = medidas(receta, cw, ch);
    const clave = `${src}|${receta}|${suelo}|${w}x${h}`;
    const ya = hechas.get(clave);
    if (ya) {
      // sigue en la fila: que cuente también para quien la pide ahora
      const t = enCola.get(clave);
      if (t) {
        if (para) t.para.push(para);
        else t.adelantada = true;
      }
      return ya;
    }
    const promesa = new Promise<string>((bien, mal) => {
      const tarea: Tarea = {
        para: para ? [para] : [],
        adelantada: !para,
        fallar(e) {
          enCola.delete(clave);
          hechas.delete(clave);
          mal(e);
        },
        async dibujar(im) {
          enCola.delete(clave);
          try {
            if (!ctx) throw new Error("sin lienzo 2D");
            // otra pose de Nova tiene otra proporción que la caja: manda el alto y el ancho sale de la imagen
            const prop = im.naturalWidth / Math.max(1, im.naturalHeight);
            const wf = Math.abs(prop - w / h) > 0.01 ? Math.max(1, Math.round(h * prop)) : w;
            lienzo.width = wf;
            lienzo.height = h;
            ctx.clearRect(0, 0, wf, h);
            ctx.imageSmoothingQuality = "high";
            ctx.drawImage(im, 0, 0, wf, h);
            const datos = ctx.getImageData(0, 0, wf, h);
            pasar(datos.data, wf, h, { receta, suelo, nombre: nombreDe(src), celda });
            ctx.putImageData(datos, 0, 0);
            bien(await aDataUrl(lienzo));
          } catch (e) {
            hechas.delete(clave);
            mal(e);
          }
        },
      };
      enCola.set(clave, tarea);
      cola.push(tarea);
      // el archivo se pide ya, fuera de la fila: uno que no contesta no detiene a los demás
      cargar(src).then(
        (im) => {
          tarea.origen = im;
          siguiente();
        },
        (e) => {
          const i = cola.indexOf(tarea);
          if (i < 0) return;
          cola.splice(i, 1);
          tarea.fallar(e);
        }
      );
    });
    hechas.set(clave, promesa);
    return promesa;
  }

  const fuenteDe = (img: HTMLImageElement) => img.dataset.fuente || img.getAttribute("src") || "";

  function poner(img: HTMLImageElement) {
    const cw = img.clientWidth;
    const ch = img.clientHeight;
    const src = fuenteDe(img);
    if (!cw || !ch || !src) return;
    const receta = (img.dataset.tinta as Receta) || "tres";
    const suelo = (img.dataset.suelo as Suelo) || "noche";
    const pedido = `${src}|${cw}`;
    if (pedida.get(img) === pedido) return;
    pedida.set(img, pedido);
    anchos.set(img, cw);
    hacer(src, receta, suelo, cw, ch, { img, pedido }).then(
      (url) => {
        if (!vivo || pedida.get(img) !== pedido) return;
        img.src = url;
        img.classList.add("entintada");
        // si la pose nueva es más ancha o más estrecha, la caja cambia sola: que eso no cuente como «rehacer»
        img
          .decode()
          .then(() => {
            if (!vivo || pedida.get(img) !== pedido) return;
            const ancho = img.clientWidth;
            if (!ancho) return;
            anchos.set(img, ancho);
            pedida.set(img, `${src}|${ancho}`);
            img.dispatchEvent(new Event("tinta")); // `llamas.ts` espera a que la imagen esté impresa para prender el fuego
          })
          .catch(() => undefined);
      },
      () => {
        // sin tinta, mejor el render tal cual que un hueco
        if (!vivo || pedida.get(img) !== pedido) return;
        if (!("pronta" in img.dataset)) img.src = src;
        img.classList.add("entintada");
      }
    );
  }

  // el aviso para el script de index.html: el entintado arrancó, no hace falta enseñar los renders sin tinta
  document.documentElement.classList.add("tinta");

  const imagenes = Array.from(raiz.querySelectorAll<HTMLImageElement>("img[data-tinta]"));
  /** Cómo llegó cada imagen, para dejarla igual al parar. */
  const deOrigen = new Map<HTMLImageElement, { src: string | null; fuente: string | undefined }>();
  for (const img of imagenes) {
    deOrigen.set(img, { src: img.getAttribute("src"), fuente: img.dataset.fuente });
    if (!img.dataset.fuente) img.dataset.fuente = img.getAttribute("src") || "";
  }

  const cerca = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) if (e.isIntersecting) poner(e.target as HTMLImageElement);
    },
    { rootMargin: "100% 0px 100% 0px" }
  );
  // si la caja cambia de tamaño (otra anchura de ventana, el teléfono girado), la trama se vuelve a dibujar
  let espera = 0;
  const pendientes = new Set<HTMLImageElement>();
  const talla = new ResizeObserver((entradas) => {
    for (const e of entradas) {
      const img = e.target as HTMLImageElement;
      const antes = anchos.get(img);
      if (antes === undefined) continue;
      const ahora = img.clientWidth;
      if (Math.abs(ahora - antes) > Math.max(3, antes * 0.04)) pendientes.add(img);
    }
    if (!pendientes.size) return;
    clearTimeout(espera);
    espera = window.setTimeout(() => {
      pendientes.forEach(poner);
      pendientes.clear();
    }, 260);
  });
  for (const img of imagenes) {
    cerca.observe(img);
    talla.observe(img);
  }

  return {
    cambiar(img, src) {
      img.dataset.fuente = src;
      poner(img);
    },
    preparar(img, fuentes) {
      const cw = img.clientWidth;
      const ch = img.clientHeight;
      if (!cw || !ch) return;
      const receta = (img.dataset.tinta as Receta) || "tres";
      const suelo = (img.dataset.suelo as Suelo) || "noche";
      for (const src of fuentes) hacer(src, receta, suelo, cw, ch).catch(() => undefined);
    },
    adelantar(y) {
      const alto = innerHeight;
      for (const img of imagenes) {
        const r = img.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        const arriba = r.top + scrollY;
        if (arriba + r.height < y - alto * 0.25 || arriba > y + alto * 1.25) continue;
        primeras.add(img);
        poner(img);
      }
      siguiente();
    },
    detener() {
      vivo = false;
      cola.length = 0;
      enCola.clear();
      clearTimeout(espera);
      cerca.disconnect();
      talla.disconnect();
      // todo vuelve a como lo dejó React: el render de origen, sin marcas
      for (const [img, o] of deOrigen) {
        if (o.src !== null) img.setAttribute("src", o.src);
        if (o.fuente === undefined) delete img.dataset.fuente;
        else img.dataset.fuente = o.fuente;
        img.classList.remove("entintada");
      }
      document.documentElement.classList.remove("tinta");
    },
  };
}
