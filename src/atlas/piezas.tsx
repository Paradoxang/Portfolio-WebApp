import type { CSSProperties, ReactNode } from "react";
import { useLocale } from "@/i18n/LocaleContext";
import { astros, type PoseAstro, type Render } from "@/data/site";

/**
 * Las piezas pequeñas que se repiten por las láminas: sus renders pasados a
 * tinta, Astro, el matasellos y los símbolos SVG que todas comparten.
 *
 * El marcado es el de la maqueta aprobada, etiqueta por etiqueta: `atlas.css`
 * y `motor.js` buscan estas clases y estos `id`.
 */

type Suelo = "noche" | "uv" | "fundido" | "hueso";

/**
 * Un render suyo. Llega sin tocar y `tinta.ts` lo pasa a las tintas de la
 * lámina (`suelo`) al tamaño al que se ve; hasta entonces guarda su sitio.
 */
export function Tinta({
  render,
  suelo = "noche",
  className,
  lazy = true,
}: {
  render: Render;
  suelo?: Suelo;
  className?: string;
  lazy?: boolean;
}) {
  return (
    <img
      className={className}
      src={render.src}
      data-tinta="tres"
      data-suelo={suelo}
      alt=""
      width={render.w}
      height={render.h}
      loading={lazy ? "lazy" : undefined}
    />
  );
}

/** Un render con su gemela impresa: la plancha de puntos que se sale de registro (`.modelo::before`). */
export function Modelo({
  render,
  suelo,
  className,
  lazy,
}: {
  render: Render;
  suelo?: Suelo;
  className?: string;
  lazy?: boolean;
}) {
  return (
    <span
      className={className ? `modelo ${className}` : "modelo"}
      style={{ "--src": `url(${render.src})` } as CSSProperties}
      aria-hidden="true"
    >
      <Tinta render={render} suelo={suelo} lazy={lazy} />
    </span>
  );
}

/**
 * El copiloto, que ahora es Nova: uno por lámina. Lo que hace al tocarlo vive en `motor.js`. El lienzo vacío va
 * encima de su imagen: ahí hace arder `llamas.ts` el fuego de la cabeza cuando está en pantalla.
 */
export function Astro({ pose, chico, adios }: { pose: PoseAstro; chico?: boolean; adios?: boolean }) {
  const { t } = useLocale();
  return (
    <button
      className="astro"
      type="button"
      data-pose={pose}
      data-talla={chico ? "p" : undefined}
      aria-label={adios ? t.astro.ariaAdios : t.astro.aria}
    >
      <span className="cuerpo">
        <img
          src={astros[pose].src}
          data-tinta="nova"
          data-bola={astros[pose].bola.join(",")}
          alt=""
          width={astros[pose].w}
          height={astros[pose].h}
          loading={chico ? undefined : "lazy"}
          draggable={false}
        />
        <canvas className="llamas" />
      </span>
    </button>
  );
}

/** El matasellos de la oferta, estampado desde el símbolo `#matasellos`. */
export function Matasellos() {
  return (
    <svg aria-hidden="true">
      <use href="#matasellos" />
    </svg>
  );
}

/** `*así*` marca la palabra que va en cursiva naranja en el titular. */
export function Acento({ texto }: { texto: string }): ReactNode {
  return texto.split("*").map((p, i) => (i % 2 === 1 ? <em key={i}>{p}</em> : p));
}

/**
 * Los símbolos que usan varias láminas: el filtro de tinta irregular del
 * matasellos, el propio matasellos (con sus textos en el idioma de la página)
 * y las cuatro claves grabadas de la lámina IV.
 */
export function Simbolos() {
  const { t } = useLocale();
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        {/* tinta desigual: el matasellos está estampado, no dibujado */}
        <filter id="tinta" x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="2" seed="11" result="ruido" />
          <feDisplacementMap in="SourceGraphic" in2="ruido" scale=".7" result="borde" />
          <feColorMatrix
            in="ruido"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 5.3"
            result="huecos"
          />
          <feComposite in="borde" in2="huecos" operator="in" />
        </filter>
        <symbol id="matasellos" viewBox="-100 -100 200 200">
          {/* el texto del aro va grande: tiene que leerse a 100 px de ancho */}
          <path id="ms-arriba" d="M-71 0A71 71 0 0 1 71 0" fill="none" />
          <path id="ms-abajo" d="M-88 0A88 88 0 0 0 88 0" fill="none" />
          <circle r="97" fill="none" stroke="currentColor" strokeWidth="2.4" />
          <circle r="92.800" fill="none" stroke="currentColor" strokeWidth=".9" />
          <circle r="67" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text className="ms-aro">
            <textPath
              href="#ms-arriba"
              startOffset="50%"
              textAnchor="middle"
              textLength={t.sello.largoArriba}
              lengthAdjust="spacing"
            >
              {t.sello.arriba}
            </textPath>
          </text>
          <text className="ms-aro">
            <textPath href="#ms-abajo" startOffset="50%" textAnchor="middle">
              {t.sello.abajo}
            </textPath>
          </text>
          <circle cx="-81.500" cy="2" r="2.700" fill="currentColor" />
          <circle cx="81.500" cy="2" r="2.700" fill="currentColor" />
          <text className="ms-cifra" y="15" textAnchor="middle">
            {t.sello.cifra}
          </text>
          <text className="ms-pie" y="41" textAnchor="middle">
            {t.sello.pie}
          </text>
        </symbol>
        {/* lámina IV: lo que hace cada pieza, como clave grabada */}
        <symbol id="clave-mapa" viewBox="0 0 40 40">
          <path d="M20 36C12.5 26.6 9 21.4 9 16a11 11 0 0 1 22 0c0 5.400-3.500 10.600-11 20z" />
          <circle cx="20" cy="16" r="4.200" />
        </symbol>
        <symbol id="clave-ia" viewBox="0 0 40 40">
          <path d="M10 4.500h13.500L31 12v23.500H10zM23.500 4.500V12H31" />
          <path d="M20.500 16l1.900 5.100 5.100 1.900-5.100 1.900-1.900 5.100-1.900-5.100-5.100-1.900 5.100-1.900z" />
        </symbol>
        <symbol id="clave-recado" viewBox="0 0 40 40">
          <path d="M5.500 7.500h29v19.500H20l-8 7.500V27H5.500z" />
          <path d="M12 14.500h16M12 20h10" />
        </symbol>
        <symbol id="clave-boveda" viewBox="0 0 40 40">
          <path d="M13 19v-5.500a7.500 7.500 0 0 1 15 0V19" />
          <rect x="9.500" y="19" width="22" height="15.500" />
          <circle cx="20.500" cy="26" r="2.200" />
          <path d="M5.500 23.500v15H25" />
        </symbol>
      </defs>
    </svg>
  );
}
