/**
 * El fuego de Nova, encendido en todas sus imágenes de la página.
 *
 * El kit anima a Nova en vídeos de 1 a 3 MB por pose. Aquí no se baja nada:
 * se toma la imagen que ya está, se corren las llamas alrededor de la bola con
 * las mismas ondas que usó el kit (`_fuente/scripts/anima.py`), se pasa cada
 * fotograma por la tinta de Nova y se repiten doce por segundo. Es un bucle
 * exacto de un segundo, y la trama no se mueve de sitio: arde el dibujo, no
 * los puntos.
 *
 * Solo trabaja con lo que está en pantalla o a punto de estarlo. Con
 * movimiento reducido no se llama y queda la imagen impresa.
 */
import { cargar, medidas, pasarNova } from "./tinta";

const CUADROS = 12;
const CADA = 1000 / CUADROS;
const PI2 = Math.PI * 2;
const ss = (a: number, b: number, x: number) => {
  const t = x <= a ? 0 : x >= b ? 1 : (x - a) / (b - a);
  return t * t * (3 - 2 * t);
};

interface Hoguera {
  cuerpo: HTMLElement;
  img: HTMLImageElement;
  lienzo: HTMLCanvasElement;
  cerca: boolean;
  visible: boolean;
  /** La caja de la cabeza en el lienzo y sus fotogramas. */
  caja: { x: number; y: number } | null;
  cuadros: HTMLCanvasElement[];
  /** Cambia con cada pedido: lo que estuviera a medias se tira. */
  turno: number;
}

/** Los doce fotogramas de la cabeza, uno por rato libre para no trabar la página. */
async function* arder(im: HTMLImageElement, w: number, h: number, celda: number, bola: number[]) {
  const [cx, cy, r] = [bola[0] * w, bola[1] * h, bola[2] * h];
  const x0 = Math.max(0, Math.floor(cx - r * 2.7));
  const y0 = 0;
  const bw = Math.min(w, Math.ceil(cx + r * 2.7)) - x0;
  const bh = Math.min(h, Math.ceil(cy + r * 0.9)) - y0;
  const base = document.createElement("canvas");
  base.width = w;
  base.height = h;
  const ctx = base.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(im, 0, 0, w, h);
  const src = ctx.getImageData(x0, y0, bw, bh).data;

  // lo que no cambia entre fotogramas: cuánto se mueve cada píxel, en qué ángulo está y si es fuego o cuerpo
  const n = bw * bh;
  const peso = new Float32Array(n);
  const lejos = new Float32Array(n);
  const giro = new Float32Array(n);
  const cuerpo = new Uint8Array(n);
  // fuego es lo naranja que toca la bola: una vitrina encendida o un reloj de arena al lado no arden
  const fuego = new Uint8Array(n);
  const pila: number[] = [];
  for (let i = 0; i < n; i++) {
    const o = i * 4;
    if (src[o + 3] <= 50 || src[o] <= 150 || src[o] - src[o + 2] <= 48) continue;
    fuego[i] = 1;
    const s = (Math.hypot((i % bw) + x0 - cx, Math.floor(i / bw) + y0 - cy) - r) / r;
    if (s > -0.1 && s < 0.2) pila.push(i);
  }
  for (const i of pila) fuego[i] = 2;
  while (pila.length) {
    const i = pila.pop() as number;
    const x = i % bw;
    for (const j of [x > 0 ? i - 1 : -1, x < bw - 1 ? i + 1 : -1, i - bw, i + bw]) {
      if (j < 0 || j >= n || fuego[j] !== 1) continue;
      fuego[j] = 2;
      pila.push(j);
    }
  }
  for (let y = 0, i = 0; y < bh; y++) {
    for (let x = 0; x < bw; x++, i++) {
      const dx = x + x0 - cx;
      const dy = y + y0 - cy;
      const s = (Math.hypot(dx, dy) - r) / r;
      cuerpo[i] = src[i * 4 + 3] > 50 && fuego[i] !== 2 && s > 0.02 ? 1 : 0;
      if (s <= 0 || cuerpo[i]) continue;
      peso[i] = ss(0, 0.55, s) * (1 - ss(0.42, 0.86, dy / r));
      lejos[i] = Math.min(s, 2);
      giro[i] = Math.atan2(dx, -dy);
    }
  }

  for (let k = 0; k < CUADROS; k++) {
    const t = k / CUADROS;
    const sale = ctx.createImageData(bw, bh);
    const d = sale.data;
    d.set(src);
    for (let y = 0, i = 0; y < bh; y++) {
      for (let x = 0; x < bw; x++, i++) {
        const p = peso[i];
        if (p < 0.004) continue;
        const s = lejos[i];
        const a = giro[i];
        const lat =
          Math.sin(PI2 * (1.15 * s - t) + a * 3) * 0.075 +
          Math.sin(PI2 * (2.1 * s - 2 * t) - a * 5.1 + 1.3) * 0.034 +
          Math.sin(PI2 * (0.5 * s - t) + a * 5) * 0.03;
        const est = (Math.sin(PI2 * t + a * 4) * 0.6 + Math.sin(PI2 * 2 * t - a * 7 + 0.8) * 0.4) * 0.13 * s;
        const dt = lat * r * p;
        const dr = est * r * p;
        const sn = Math.sin(a);
        const cs = Math.cos(a);
        const fx = x - (dt * cs + dr * sn);
        const fy = y - (dt * sn - dr * cs);
        const xi = Math.floor(fx);
        const yi = Math.floor(fy);
        const o = i * 4;
        if (xi < 0 || yi < 0 || xi >= bw - 1 || yi >= bh - 1) {
          d[o + 3] = 0;
          continue;
        }
        const j = yi * bw + xi;
        if (cuerpo[j] || cuerpo[j + 1] || cuerpo[j + bw]) continue; // el traje y las manos no arden
        const u = fx - xi;
        const v = fy - yi;
        const m = [(1 - u) * (1 - v), u * (1 - v), (1 - u) * v, u * v];
        const q = [j * 4, j * 4 + 4, (j + bw) * 4, (j + bw) * 4 + 4];
        let al = 0;
        let c0 = 0;
        let c1 = 0;
        let c2 = 0;
        for (let e = 0; e < 4; e++) {
          const f = m[e] * src[q[e] + 3];
          al += f;
          c0 += f * src[q[e]];
          c1 += f * src[q[e] + 1];
          c2 += f * src[q[e] + 2];
        }
        d[o + 3] = al;
        if (al > 0) {
          d[o] = c0 / al;
          d[o + 1] = c1 / al;
          d[o + 2] = c2 / al;
        }
      }
    }
    pasarNova(d, bw, bh, celda, x0, y0);
    const cuadro = document.createElement("canvas");
    cuadro.width = bw;
    cuadro.height = bh;
    cuadro.getContext("2d")?.putImageData(sale, 0, 0);
    yield { x: x0, y: y0, cuadro };
    await new Promise((sigue) => setTimeout(sigue, 0));
  }
}

/** Prende las llamas de todas las Nova de `raiz` (`.cuerpo`: su imagen y su lienzo). */
export function prender(raiz: ParentNode): { detener(): void } {
  const corte = new AbortController();
  const hogueras: Hoguera[] = Array.from(raiz.querySelectorAll<HTMLElement>(".cuerpo")).flatMap((cuerpo) => {
    const img = cuerpo.querySelector("img");
    const lienzo = cuerpo.querySelector<HTMLCanvasElement>(".llamas");
    return img && lienzo ? [{ cuerpo, img, lienzo, cerca: false, visible: false, caja: null, cuadros: [], turno: 0 }] : [];
  });

  const apagar = (f: Hoguera) => {
    f.turno++;
    f.cuerpo.classList.remove("arde");
    f.cuadros = [];
    f.caja = null;
    f.lienzo.width = f.lienzo.height = 1;
  };

  async function encender(f: Hoguera) {
    apagar(f);
    const turno = f.turno;
    const { img, lienzo } = f;
    const bola = (img.dataset.bola || "").split(",").map(Number);
    const cw = img.clientWidth;
    const ch = img.clientHeight;
    if (bola.length !== 3 || !cw || !ch || !img.classList.contains("entintada")) return;
    const { w, h, celda } = medidas("nova", cw, ch);
    try {
      const origen = await cargar(img.dataset.fuente || img.src);
      const listos: HTMLCanvasElement[] = [];
      let caja = { x: 0, y: 0 };
      for await (const c of arder(origen, w, h, celda, bola)) {
        if (turno !== f.turno || corte.signal.aborted) return;
        listos.push(c.cuadro);
        caja = c;
      }
      const ctx = lienzo.getContext("2d");
      if (!ctx || listos.length < CUADROS) return;
      lienzo.width = w;
      lienzo.height = h;
      ctx.drawImage(img, 0, 0, w, h); // el cuerpo, ya impreso; encima solo cambia la cabeza
      f.caja = caja;
      f.cuadros = listos;
      pintar(f, 0);
      f.cuerpo.classList.add("arde");
      marcha();
    } catch {
      // sin fuego: queda la imagen impresa
    }
  }

  function pintar(f: Hoguera, k: number) {
    const ctx = f.lienzo.getContext("2d");
    const c = f.cuadros[k % CUADROS];
    if (!ctx || !c || !f.caja) return;
    ctx.clearRect(f.caja.x, f.caja.y, c.width, c.height);
    ctx.drawImage(c, f.caja.x, f.caja.y);
  }

  let reloj = 0;
  let k = 0;
  function marcha() {
    const hay = hogueras.some((f) => f.visible && f.caja);
    if (hay && !reloj) {
      reloj = window.setInterval(() => {
        if (document.hidden) return;
        k++;
        hogueras.forEach((f, i) => f.visible && f.caja && pintar(f, k + i * 5)); // cada una a su compás
      }, CADA);
    } else if (!hay && reloj) {
      clearInterval(reloj);
      reloj = 0;
    }
  }

  const de = (el: Element) => hogueras.find((f) => f.cuerpo === el);
  const cerca = new IntersectionObserver(
    (es) => {
      for (const e of es) {
        const f = de(e.target);
        if (!f) continue;
        f.cerca = e.isIntersecting;
        if (f.cerca && !f.caja) void encender(f);
        else if (!f.cerca) apagar(f);
      }
    },
    { rootMargin: "60% 0px 60% 0px" }
  );
  const vista = new IntersectionObserver((es) => {
    for (const e of es) {
      const f = de(e.target);
      if (f) f.visible = e.isIntersecting;
    }
    marcha();
  });
  for (const f of hogueras) {
    cerca.observe(f.cuerpo);
    vista.observe(f.cuerpo);
    // cada vez que la imagen se imprime (la primera, otra pose, otro tamaño de ventana)
    f.img.addEventListener("tinta", () => f.cerca && void encender(f), { signal: corte.signal });
  }

  return {
    detener() {
      corte.abort();
      cerca.disconnect();
      vista.disconnect();
      clearInterval(reloj);
      reloj = 0;
      hogueras.forEach(apagar);
    },
  };
}
