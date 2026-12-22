import { useEffect } from "react";
import { Seo } from "@/components/seo";
import { Cabecera, Pie } from "@/atlas/Marco";
import { Altimetro, Laminas } from "@/atlas/Laminas";
import { Simbolos } from "@/atlas/piezas";
import { iniciar } from "@/atlas/motor.js";
import { useLocale } from "@/i18n/LocaleContext";

/**
 * La portada: el «Atlas del horizonte», seis láminas que se recorren bajando.
 *
 *   I   El despegue           · la promesa
 *   II  El tiempo             · lo que dejas de hacer
 *   III Los oficios           · para quién
 *   IV  Colección en órbita   · qué hago
 *   V   Colección de páginas  · cómo queda
 *   VI  La cotización         · cómo se pide, quién contesta
 *
 * React pone el marcado con el texto del idioma y el prerender lo deja en el
 * HTML: sin JavaScript se lee entero. Lo que se mueve lo arranca `motor.js`
 * una vez montado, y lo deshace al salir.
 */
export function Home() {
  const { t } = useLocale();

  useEffect(() => {
    const detener = iniciar({
      pausar: t.l6.entra.pausar,
      reanudar: t.l6.entra.reanudar,
      voz: t.l6.entra.voz,
      cuenta: t.astro.cuenta,
      todas: t.astro.todas,
    });
    /* Quien llega con un ancla (`/#l6`, o desde una ruta retirada) cae donde
       la lámina estaba ANTES de que el motor armara la rueda; se le lleva a
       donde quedó. */
    const ancla = decodeURIComponent(window.location.hash.slice(1));
    const destino = ancla ? document.getElementById(ancla) : null;
    const cuadro = destino
      ? requestAnimationFrame(() => destino.scrollIntoView({ behavior: "instant", block: "start" }))
      : 0;
    return () => {
      cancelAnimationFrame(cuadro);
      detener();
    };
  }, [t]);

  return (
    <>
      <Seo route="home" title={t.pages.home.seo.title} description={t.pages.home.seo.description} />
      <a className="salto" href="#contenido">
        {t.nav.skip}
      </a>
      <Simbolos />
      <Cabecera route="home" />
      <main id="contenido">
        <Laminas />
      </main>
      <Pie route="home" />
      <Altimetro />
    </>
  );
}
