import { Seo } from "@/components/seo";
import { Rich, useLocale } from "@/i18n/LocaleContext";
import { Interior, Titular } from "./Interior";

/**
 * `/privacidad`: la política de tratamiento de datos.
 *
 * Un sitio que ofrece la parte técnica de la Ley 1581 y carga GA4 y el píxel
 * de Meta tiene que decir qué hace con los datos. Es texto legal: va entero y
 * tal cual, sobre papel, para que se pueda leer y encontrar.
 */
export function Privacy() {
  const { t } = useLocale();
  const p = t.pages.privacy;

  return (
    <Interior route="privacy">
      <Seo route="privacy" title={p.seo.title} description={p.seo.description} />

      <section className="lamina papel cabeza politica" data-tono="papel">
        <div className="filete" aria-hidden="true" />
        <p className="rotulo">{p.rotulo}</p>
        <div className="columna-texto">
          <Titular texto={p.h1} />
          <p className="fecha">{p.updated}</p>
          <p className="entrada">{p.intro}</p>
          {p.sections.map((s) => (
            <article key={s.title}>
              <h2>{s.title}</h2>
              {s.body.map((parrafo) => (
                <p key={parrafo}>
                  <Rich text={parrafo} />
                </p>
              ))}
            </article>
          ))}
        </div>
      </section>
    </Interior>
  );
}
