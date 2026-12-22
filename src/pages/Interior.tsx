import { useEffect, type ReactNode } from "react";
import { Cabecera, Pie } from "@/atlas/Marco";
import { Simbolos } from "@/atlas/piezas";
import { iniciar } from "@/atlas/motor.js";
import { useLocale } from "@/i18n/LocaleContext";
import type { RouteKey } from "@/i18n/locales";

/**
 * El armazón de las páginas interiores (Seguridad, Privacidad): la misma banda
 * y el mismo pie que la portada, y `motor.js` en su versión corta, que aquí
 * solo entinta los renders, atiende a Astro y le da a la banda la tinta de la
 * lámina que tiene debajo.
 */
export function Interior({ route, children }: { route: RouteKey; children: ReactNode }) {
  const { t } = useLocale();

  useEffect(
    () =>
      iniciar({
        pausar: t.l6.entra.pausar,
        reanudar: t.l6.entra.reanudar,
        voz: t.l6.entra.voz,
        cuenta: t.astro.cuenta,
        todas: t.astro.todas,
      }),
    [t]
  );

  return (
    <>
      <a className="salto" href="#contenido">
        {t.nav.skip}
      </a>
      <Simbolos />
      <Cabecera route={route} />
      <main id="contenido" className="interior">
        {children}
      </main>
      <Pie route={route} />
    </>
  );
}

/** `**así**` marca la palabra que va en cursiva naranja en el titular de una página interior. */
export function Titular({ texto }: { texto: string }) {
  return <h1>{texto.split("**").map((p, i) => (i % 2 === 1 ? <em key={i}>{p}</em> : p))}</h1>;
}
