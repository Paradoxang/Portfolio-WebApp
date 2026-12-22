import { useLocale } from "@/i18n/LocaleContext";
import { pathFor, type Locale, type RouteKey } from "@/i18n/locales";
import { atlas } from "@/data/site";
import { trackContact } from "@/lib/analytics";
import { Astro } from "./piezas";

/**
 * Lo que enmarca todas las páginas: la banda de arriba y el pie con el
 * horizonte. La portada, Seguridad y Privacidad usan los mismos.
 *
 * Los enlaces del menú son `<a>` corrientes a la portada con su ancla: en la
 * portada el navegador solo se desplaza; desde otra página, la carga y baja a
 * la lámina. El sitio es estático, así que cada página llega ya pintada.
 */

/** El otro idioma, para el conmutador. */
function useOtro(route: RouteKey) {
  const { locale } = useLocale();
  const otro: Locale = locale === "es" ? "en" : "es";
  return { otro, destino: pathFor(otro, route) };
}

export function Cabecera({ route }: { route: RouteKey }) {
  const { t, href, whatsapp } = useLocale();
  const { otro, destino } = useOtro(route);
  return (
    <header className="nav">
      <a className="marca" href={href("home", "despegue")} aria-label={t.nav.homeAria}>
        <img src={atlas("isotipo.webp")} alt="" width={42} height={42} />
        <span>
          DOX <i>designs</i>
        </span>
      </a>
      <nav aria-label={t.nav.mainAria}>
        <a href={href("home", "servicios")}>{t.nav.servicios}</a>
        <a href={href("home", "paginas")}>{t.nav.paginas}</a>
        <a href={href("home", "cotiza")}>{t.nav.cotiza}</a>
        <a href={href("home", "autor")}>{t.nav.sobreMi}</a>
        <a className="idioma" href={destino} hrefLang={otro} lang={otro} aria-label={t.meta.switchAria}>
          {t.meta.switchShort}
        </a>
      </nav>
      <a
        className="escribeme"
        href={whatsapp("saludo")}
        target="_blank"
        rel="noopener"
        onClick={() => trackContact("whatsapp")}
      >
        {t.nav.escribeme}
      </a>
    </header>
  );
}

export function Pie({ route }: { route: RouteKey }) {
  const { t, href } = useLocale();
  const { otro, destino } = useOtro(route);
  return (
    <>
      <footer className="pie lamina noche" data-tono="noche">
        <div className="horizonte" aria-hidden="true">
          <i />
        </div>
        <Astro pose="despedida" adios />
        <div className="pie-datos">
          <nav aria-label={t.pie.aria}>
            <a href={href("home", "cotiza")}>{t.nav.cotiza}</a>
            <a href={href("home", "servicios")}>{t.nav.servicios}</a>
            <a href={href("home", "paginas")}>{t.nav.paginas}</a>
            <a href={href("home", "autor")}>{t.nav.sobreMi}</a>
            <a href={href("security")}>{t.routes.security.label}</a>
            <a href={href("privacy")}>{t.routes.privacy.label}</a>
            <a href={destino} hrefLang={otro} lang={otro}>
              {t.meta.switchTo}
            </a>
          </nav>
          <p>{t.pie.lugar}</p>
          <p className="colofon">{t.pie.colofon}</p>
        </div>
        <p className="dox" aria-hidden="true">
          DOX
        </p>
      </footer>
      {/* la bitácora de Astro: dónde lo encontraste */}
      <p className="bitacora" role="status" aria-live="polite" />
    </>
  );
}
