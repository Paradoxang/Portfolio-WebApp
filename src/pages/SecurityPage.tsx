import { useEffect, type CSSProperties } from "react";
import { Seo } from "@/components/seo";
import { Modelo } from "@/atlas/piezas";
import { renders } from "@/data/site";
import { trackContact, trackViewContent } from "@/lib/analytics";
import { Rich, useLocale } from "@/i18n/LocaleContext";
import { faqPage } from "@/lib/schema";
import { Interior, Titular } from "./Interior";

/**
 * `/seguridad`: la seguridad, desarrollada.
 *
 * Los cuatro frentes, las cabeceras reales con las que se sirve este mismo
 * sitio (la prueba más barata y más honesta que se puede dar), la parte
 * técnica de la ley de datos y las dudas de siempre. Sin planes ni precios:
 * lo que entra se decide en la cotización.
 */
const ROMANOS = ["I", "II", "III", "IV", "V", "VI"];
const sangre = (de: string) => ({ "--de": `var(--${de})` }) as CSSProperties;

export function SecurityPage() {
  const { t, whatsapp } = useLocale();
  const s = t.pages.security;

  useEffect(() => {
    trackViewContent("seguridad", "crecimiento_digital");
  }, []);

  return (
    <Interior route="security">
      <Seo route="security" title={s.seo.title} description={s.seo.description} jsonLd={faqPage(s.faq.items)} />

      <section className="lamina noche cabeza" data-tono="noche">
        <div className="campo estrellas" aria-hidden="true" />
        <div className="filete" aria-hidden="true" />
        <p className="rotulo">{s.rotulo}</p>
        <div className="ancho">
          <Titular texto={s.h1} />
          <p className="entrada">{s.intro}</p>
          {/* la frase citable: quién, qué y cómo, en una línea */}
          <p className="cita">{s.summary}</p>
          <p className="acciones">
            <a
              className="boton"
              href={whatsapp("diagnostico")}
              target="_blank"
              rel="noopener"
              onClick={() => trackContact("whatsapp")}
            >
              {s.final.cta}
            </a>
          </p>
        </div>
      </section>

      {/* los cuatro frentes */}
      <section className="lamina papel" data-tono="papel">
        <i className="sangre" style={sangre("vacio")} aria-hidden="true" />
        <div className="filete" aria-hidden="true" />
        <div className="ancho frentes">
          {s.pillars.map((p, i) => (
            <article className="frente" key={p.title}>
              <b aria-hidden="true">{ROMANOS[i]}</b>
              <h2>{p.title}</h2>
              <p>{p.desc}</p>
              <ul>
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* este sitio es la prueba */}
      <section className="lamina noche" data-tono="noche" aria-labelledby="prueba-titulo">
        <i className="sangre" style={sangre("hueso")} aria-hidden="true" />
        <div className="filete" aria-hidden="true" />
        <p className="rotulo">{s.proof.kicker}</p>
        <div className="ancho">
          <h2 id="prueba-titulo">{s.proof.title}</h2>
          <p>{s.proof.intro}</p>
          <div className="cabeceras">
            <p className="cabeceras-rot">
              HTTP/2 200 · doxdesigns.dev <span>vercel.json</span>
            </p>
            <dl>
              {s.proof.headers.map((h) => (
                <div key={h.name}>
                  <dt>{h.name}</dt>
                  <dd>{h.why}</dd>
                </div>
              ))}
            </dl>
            <p className="cabeceras-pie">
              {s.proof.check}
              <a href="/.well-known/security.txt" target="_blank" rel="noopener">
                {s.proof.securityTxt}
                <span className="solo-lector"> {t.a11y.newTab}</span>
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* la ley de datos */}
      <section className="lamina fundido" data-tono="fundido" aria-labelledby="cumplimiento-titulo">
        <i className="sangre" style={sangre("vacio")} aria-hidden="true" />
        <div className="filete" aria-hidden="true" />
        <p className="rotulo">{s.compliance.kicker}</p>
        <div className="ancho cumple">
          <div>
            <h2 id="cumplimiento-titulo">{s.compliance.title}</h2>
            <p>{s.compliance.text}</p>
            <p className="nota">
              <Rich text={s.compliance.note} />
            </p>
          </div>
          <Modelo render={renders.escudo} suelo="fundido" />
        </div>
      </section>

      {/* dudas */}
      <section className="lamina papel" data-tono="papel" aria-labelledby="dudas-titulo">
        <i className="sangre" style={sangre("fundido")} aria-hidden="true" />
        <div className="filete" aria-hidden="true" />
        <p className="rotulo">{s.faq.kicker}</p>
        <div className="ancho">
          <h2 id="dudas-titulo">{s.faq.title}</h2>
          <div className="dudas">
            {s.faq.items.map((f) => (
              <details className="duda" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* el cierre */}
      <section className="lamina uv" data-tono="uv" aria-labelledby="cierre-titulo">
        <i className="sangre" style={sangre("hueso")} aria-hidden="true" />
        <div className="filete" aria-hidden="true" />
        <div className="ancho cierre">
          <h2 id="cierre-titulo">{s.final.title}</h2>
          <p>{s.final.text}</p>
          <a
            className="boton"
            href={whatsapp("diagnostico")}
            target="_blank"
            rel="noopener"
            onClick={() => trackContact("whatsapp")}
          >
            {s.final.cta}
          </a>
        </div>
      </section>
    </Interior>
  );
}
