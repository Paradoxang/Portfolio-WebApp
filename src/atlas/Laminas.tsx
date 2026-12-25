import { memo, type CSSProperties } from "react";
import { useLocale } from "@/i18n/LocaleContext";
import { atlas, contact, obras, piezas, renders } from "@/data/site";
import { trackContact } from "@/lib/analytics";
import { Acento, Astro, Matasellos, Modelo, Tinta } from "./piezas";

/**
 * Las seis láminas del atlas.
 *
 * El marcado es el de la maqueta F aprobada, etiqueta por etiqueta y en el
 * mismo orden: `atlas.css` y `motor.js` dependen de estas clases, de los `id`
 * `l1`…`l6`, `autor`, `salida`, `c-esfera` y `c-orbita`, y de `data-tono`.
 * Aquí solo se pone el texto de cada idioma en su sitio. Todo lo que se mueve
 * lo mueve `motor.js` después de la hidratación; por eso el árbol va en `memo`
 * y React no lo vuelve a tocar.
 */

const ROMANOS = ["I", "II", "III", "IV", "V", "VI"] as const;
const pista = (alto: string) => ({ "--pista": alto }) as CSSProperties;
const sangre = (de: string) => ({ "--de": `var(--${de})` }) as CSSProperties;

/* ================= I · El despegue ================= */
function Despegue() {
  const { t, href, whatsapp } = useLocale();
  const anclas = ["despegue", "tiempo", "oficios", "servicios", "paginas", "cotiza"] as const;
  return (
    <section className="lamina noche pista" id="l1" data-tono="noche" style={pista("230vh")}>
      <div className="escena">
        <div className="campo" aria-hidden="true" />
        {/* el astronauta como imagen: está desde el primer pintado y le cede el sitio al de WebGL cuando llega.
            Sale con la trama ya puesta para pintarse enseguida; `tinta.ts` la rehace después al tamaño exacto. */}
        <img
          className="cartel"
          src={atlas("nova-giro-00-tinta.webp")}
          data-fuente={atlas("nova-giro-00.webp")}
          data-tinta="nova"
          data-pronta=""
          alt=""
          width={820}
          height={1097}
          aria-hidden="true"
          draggable={false}
        />
        <canvas id="c-esfera" aria-hidden="true" />
        {/* versión quieta: teléfonos y movimiento reducido */}
        <div className="quieta" aria-hidden="true">
          <svg viewBox="-400 -400 800 800">
            <g fill="none" stroke="#B9A2FF">
              <circle r="392" strokeWidth="1.2" />
              <circle r="378" strokeWidth="9" strokeDasharray="1.5 10.86" opacity=".9" />
              <circle r="364" strokeWidth="1.2" />
              <ellipse rx="392" ry="40" strokeWidth="1" opacity=".6" />
              <ellipse rx="96" ry="392" strokeWidth="1" opacity=".5" />
            </g>
            <g fill="none" stroke="#FF6A1A" strokeWidth="3">
              <ellipse rx="392" ry="118" transform="rotate(35)" />
              <ellipse rx="392" ry="118" transform="rotate(-35)" />
            </g>
          </svg>
          <img
            src={atlas("nova-giro-00-tinta.webp")}
            data-fuente={atlas("nova-giro-00.webp")}
            data-tinta="nova"
            data-pronta=""
            alt=""
            width={820}
            height={1097}
            draggable={false}
          />
          <p className="pista-tacto">{t.l1.pistaTacto}</p>
        </div>
        <div className="filete" aria-hidden="true" />
        {/* el amarre: una curva punteada de «Empezar el viaje» a la ruta del margen (la traza motor.js) */}
        <svg className="amarre" aria-hidden="true">
          <path fill="none" />
        </svg>
        <p className="rotulo">{t.l1.rotulo}</p>
        <p className="hud" data-revuelto="">
          {t.l1.hud}
        </p>

        <div className="titular">
          <h1>
            <span className="ln">
              <Acento texto={t.l1.h1[0]} />
            </span>
            <br />
            <span className="ln">
              <Acento texto={t.l1.h1[1]} />
            </span>
          </h1>
          <p className="bajada">
            {t.l1.bajada[0]}
            <br /> {t.l1.bajada[1]}
          </p>
          <p className="acciones">
            <a
              className="boton"
              href={whatsapp("diagnostico")}
              target="_blank"
              rel="noopener"
              onClick={() => trackContact("whatsapp")}
            >
              {t.l1.boton}
            </a>
            <a
              className="pegatina"
              tabIndex={-1}
              href={whatsapp("diagnostico")}
              target="_blank"
              rel="noopener"
              aria-label={t.l1.selloAria}
              onClick={() => trackContact("whatsapp")}
            >
              <Matasellos />
            </a>
          </p>
          <p className="sigue">
            <a className="enlace" id="salida" href={href("home", "tiempo")}>
              {t.l1.sigue}
            </a>
          </p>
        </div>

        <Astro pose="saludo" chico />
        <p className="pista-3d" aria-hidden="true">
          {t.l1.pista3d}
        </p>

        <ol className="riel" aria-label={t.l1.rielAria}>
          {t.l1.riel.map((nombre, i) => (
            <li key={i} className={i === 0 ? "ya" : undefined}>
              <a href={href("home", anclas[i])}>
                <b>{ROMANOS[i]}</b>
                {nombre}
              </a>
            </li>
          ))}
        </ol>
        <div className="iris" aria-hidden="true">
          <i />
          <b />
        </div>
      </div>
    </section>
  );
}

/* ================= II · El tiempo ================= */
function Tiempo() {
  const { t, href } = useLocale();
  return (
    <section className="lamina uv pista" id="l2" data-tono="uv" style={pista("300vh")}>
      <div className="escena">
        <div className="filete" aria-hidden="true" />
        <p className="rotulo">{t.l2.rotulo}</p>
        <div className="hoyo" aria-hidden="true">
          <i className="trama t1" />
          <i className="trama t2" />
          <i className="trama t3" />
          <i className="negro" />
          <Tinta className="lente" render={renders.lente} suelo="uv" lazy={false} />
          <Modelo className="cae c1" render={renders.sello} suelo="uv" lazy={false} />
          <Modelo className="cae c2" render={renders.guijarro} suelo="uv" lazy={false} />
        </div>
        <div className="tiempo">
          <h2>{t.l2.h2}</h2>
          <ul className="tareas">
            {t.l2.tareas.map((tarea) => (
              <li key={tarea}>{tarea}</li>
            ))}
          </ul>
          <p className="remate">{t.l2.remate}</p>
        </div>
        <p className="folio">
          {t.l2.folio} <a href={href("home", "oficios")}>{t.l2.sigue}</a>
        </p>
      </div>
    </section>
  );
}

/* ================= III · Los oficios ================= */
function Oficios() {
  const { t, href } = useLocale();
  const cinta = (oficios: string[]) => oficios.map((o) => `${o} • `).join("");
  return (
    <section className="lamina fundido" id="l3" data-tono="fundido">
      <i className="sangre" style={sangre("uv")} aria-hidden="true" />
      <div className="filete" aria-hidden="true" />
      <p className="rotulo">{t.l3.rotulo}</p>
      <div className="oficios-cab">
        <h2>{t.l3.h2}</h2>
        <p>{t.l3.p}</p>
      </div>
      <Modelo className="vela" render={renders.vela} suelo="fundido" />
      <div className="cintas" aria-hidden="true">
        <p className="cinta a">
          <span>{cinta(t.l3.cintaA)}</span>
          <span>{cinta(t.l3.cintaA)}</span>
        </p>
        <p className="cinta b">
          <span>{cinta(t.l3.cintaB)}</span>
          <span>{cinta(t.l3.cintaB)}</span>
        </p>
      </div>
      <p className="solo-lector">{t.l3.lector}</p>
      <p className="folio">
        {t.l3.folio} <a href={href("home", "servicios")}>{t.l3.sigue}</a>
      </p>
    </section>
  );
}

/* ================= IV · Colección en órbita ================= */
function Orbita() {
  const { t, href } = useLocale();
  return (
    <section className="lamina noche pista" id="l4" data-tono="noche" style={pista("430vh")}>
      <i className="sangre" style={sangre("fundido")} aria-hidden="true" />
      <div className="escena">
        <div className="campo" aria-hidden="true" />
        <canvas id="c-orbita" aria-hidden="true" />
        <div className="filete" aria-hidden="true" />
        <p className="rotulo">{t.l4.rotulo}</p>
        <div className="orbita-cab">
          <h2>{t.l4.h2}</h2>
          <p>{t.l4.p}</p>
        </div>
        <p className="numero" aria-hidden="true">
          01
        </p>
        <ol className="cartelas">
          {piezas.map((pieza, i) => {
            const txt = t.l4.piezas[pieza.id];
            return (
              <li key={pieza.id} className={i === 0 ? "cartela activa" : "cartela"} data-modelo={pieza.id}>
                <Modelo render={pieza.render} />
                <h3>{txt.nombre}</h3>
                <p className="medio">
                  <span className="solo-3d">{t.l4.modelo3d}</span>
                  {t.l4.medio(`0${i + 1}`, `0${piezas.length}`)}
                </p>
                <p className="que">
                  <svg className="clave" aria-hidden="true">
                    <use href={`#${pieza.clave}`} />
                  </svg>
                  {txt.que}
                </p>
                <p>{txt.texto}</p>
              </li>
            );
          })}
        </ol>
        {/* la guía de la cartela a la pieza que describe (la traza escenas.js) */}
        <svg className="guia" aria-hidden="true">
          <path />
          <circle r="4.500" />
        </svg>
        <p className="pista-3d" aria-hidden="true">
          {t.l4.pista3d}
        </p>
        <Astro pose="senala" />
        <p className="folio">
          {t.l4.folio} <a href={href("home", "paginas")}>{t.l4.sigue}</a>
        </p>
      </div>
    </section>
  );
}

/* ================= V · Colección de páginas ================= */
function Paginas() {
  const { t, href } = useLocale();
  return (
    <section className="lamina papel pista" id="l5" data-tono="papel" style={pista("420vh")}>
      <i className="sangre" style={sangre("vacio")} aria-hidden="true" />
      <div className="escena">
        <div className="filete" aria-hidden="true" />
        <p className="rotulo">{t.l5.rotulo}</p>
        <div className="columna">
          <div className="paginas-cab">
            <h2>{t.l5.h2}</h2>
            <p>{t.l5.p}</p>
          </div>
          <div className="ficha-obra" aria-live="polite" />
          <p className="flechas">
            <button type="button" className="ant" aria-label={t.l5.anterior}>
              ←
            </button>
            <span className="cuenta">1 / {obras.length}</span>
            <button type="button" className="sig" aria-label={t.l5.siguiente}>
              →
            </button>
          </p>
        </div>
        <div className="arco">
          <ul className="aro">
            {obras.map((obra, i) => {
              const txt = t.l5.obras[obra.id];
              return (
                <li key={obra.id} style={{ "--i": i } as CSSProperties} data-corto={txt.corto}>
                  <figure>
                    <img
                      src={atlas(`obra-${obra.id}.webp`)}
                      alt={txt.alt}
                      width={1280}
                      height={599}
                      loading="lazy"
                    />
                    {/* las tres primeras no llevan enlace: todavía no son públicas, y cada una dice que sus fotos son de IA */}
                    <figcaption>
                      <i>{txt.tipo}</i>
                      <b>{txt.nombre}</b>
                      <span>{txt.texto}</span>
                      {obra.demo ? (
                        <a href={obra.demo} target="_blank" rel="noopener">
                          {t.l5.entrar}
                        </a>
                      ) : (
                        <small>{txt.nota}</small>
                      )}
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="cuenta-movil" aria-hidden="true">
          1 / {obras.length}
        </p>
        <div className="tableta" aria-hidden="true">
          <div className="pantalla" />
          <Tinta className="manos" render={renders.tableta} suelo="hueso" />
        </div>
        <p className="folio">
          {t.l5.folio} <a href={href("home", "cotiza")}>{t.l5.sigue}</a>
        </p>
      </div>
    </section>
  );
}

/* ================= VI · La cotización ================= */
function Cotiza() {
  const { t, whatsapp } = useLocale();
  const [p1, p2, p3] = t.l6.pasos;
  const e = t.l6.entra;
  return (
    <section className="lamina noche" id="l6" data-tono="noche">
      <i className="sangre" style={sangre("hueso")} aria-hidden="true" />
      <div className="campo estrellas" aria-hidden="true" />
      <div className="filete" aria-hidden="true" />
      <p className="rotulo">{t.l6.rotulo}</p>
      <div className="cotiza-cab">
        <h2>{t.l6.h2}</h2>
        <p>{t.l6.p}</p>
      </div>
      <ol className="pasos">
        <li>
          <Modelo render={renders.cinta} />
          <b aria-hidden="true">1</b>
          <h3>{p1.h3}</h3>
          <p>{p1.p}</p>
        </li>
        <li>
          <span className="matasello" role="img" aria-label={t.l6.selloAria}>
            <Matasellos />
          </span>
          <b aria-hidden="true">2</b>
          <h3>{p2.h3}</h3>
          <p>{p2.p}</p>
        </li>
        <li>
          <Modelo render={renders.escudo} />
          <b aria-hidden="true">3</b>
          <h3>{p3.h3}</h3>
          <p>{p3.p}</p>
        </li>
      </ol>
      <div className="entra">
        <Modelo className="llave" render={renders.llave} />
        <h3>{e.h3}</h3>
        <ul className="lista">
          {e.lista.map((cosa) => (
            <li key={cosa}>{cosa}</li>
          ))}
        </ul>
        {/* los mismos doce en una carta celeste que gira: motor.js arma la rueda con la lista de arriba. En pantallas
            anchas los doce nombres van alrededor, derechos; en las estrechas se ve la lista y la rueda la señala. */}
        <div className="carta" hidden role="group" aria-label={e.h3}>
          <div className="mandos">
            <button type="button" className="ant" aria-label={e.anterior}>
              ←
            </button>
            <button type="button" className="sig" aria-label={e.siguiente}>
              →
            </button>
            <button type="button" className="pausa" aria-label={e.pausar} aria-pressed="false">
              <span aria-hidden="true" />
            </button>
            <p className="pista-carta">
              <span className="con-raton">{e.pistaRaton}</span>
              <span className="con-tacto">{e.pistaTacto}</span>
            </p>
          </div>
          <p className="voz" aria-live="polite" />
          <div className="disco-caja" aria-hidden="true">
            <div className="disco">
              <i className="agarre" />
              <div className="rueda" />
              <i className="indice" />
            </div>
          </div>
        </div>
        <a
          className="boton"
          href={whatsapp("cotizacion")}
          target="_blank"
          rel="noopener"
          onClick={() => trackContact("whatsapp")}
        >
          {e.boton}
        </a>
      </div>

      <div className="autor" id="autor">
        <figure className="retrato">
          <span className="foto">
            <img
              src={atlas("autor.webp")}
              data-tinta="autor"
              alt={t.l6.autor.alt}
              width={800}
              height={936}
              loading="lazy"
            />
          </span>
          <figcaption>
            <b>{t.l6.autor.nombre}</b> · {t.l6.autor.lugar}
            <br />
            {t.l6.autor.bio}
          </figcaption>
        </figure>
        <div className="contesto">
          <h2>{t.l6.contesto.h2}</h2>
          <p>{t.l6.contesto.p}</p>
          <div className="invitacion">
            <p className="rot">{t.l6.invitacion.rot}</p>
            {/* dos cajas para la columna ancha: el texto a la izquierda y el talón, con las dos formas de escribirle, a la derecha */}
            <div className="inv-texto">
              <h3>
                {t.l6.invitacion.h3[0]}
                <span className="cifra">{t.l6.invitacion.h3[1]}</span>
                {t.l6.invitacion.h3[2]}
              </h3>
              <p>{t.l6.invitacion.p}</p>
            </div>
            <div className="inv-talon">
              <a
                className="boton"
                href={whatsapp("diagnostico")}
                target="_blank"
                rel="noopener"
                onClick={() => trackContact("whatsapp")}
              >
                {t.l6.invitacion.boton}
              </a>
              <p className="correo">
                {t.l6.invitacion.correo}
                <a href={`mailto:${contact.email}`} onClick={() => trackContact("email")}>
                  {contact.email}
                </a>
              </p>
            </div>
            <Astro pose="soporte" />
          </div>
        </div>
      </div>
      <p className="folio">{t.l6.folio}</p>
    </section>
  );
}

/** La ruta del viaje: una línea punteada por toda la página, y su nave la recorre. */
function Ruta() {
  return (
    <div className="ruta" aria-hidden="true">
      <svg>
        <defs>
          <linearGradient id="ruta-color" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1" />
        </defs>
        <path className="puntos" fill="none" />
        <path className="estela" fill="none" />
      </svg>
      <Tinta className="nave" render={renders.nave} lazy={false} />
    </div>
  );
}

/** Las seis láminas y la ruta: el contenido de `<main>`. */
export const Laminas = memo(function Laminas() {
  return (
    <>
      <Despegue />
      <Tiempo />
      <Oficios />
      <Orbita />
      <Paginas />
      <Cotiza />
      <Ruta />
    </>
  );
});

/** Teléfonos: la nave baja por el borde derecho como marca de avance. */
export function Altimetro() {
  return (
    <div className="altimetro" aria-hidden="true">
      <i>
        <Tinta render={renders.nave} lazy={false} />
      </i>
    </div>
  );
}
