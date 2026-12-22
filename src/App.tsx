import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import type { RouteRecord } from "vite-react-ssg";
import { loadAnalytics, trackPageView } from "@/lib/analytics";
import { LocaleProvider } from "@/i18n/LocaleContext";
import { ROUTE_SLUGS, type Locale } from "@/i18n/locales";
import { Home } from "@/pages/Home";
import { Privacy } from "@/pages/Privacy";
import { SecurityPage } from "@/pages/SecurityPage";

/**
 * El armazón común a todas las páginas de un idioma.
 *
 * Hay un `Layout` por idioma (uno bajo `/` y otro bajo `/en`) y cada uno
 * monta su `LocaleProvider`. Todo lo que cuelga de aquí lee el idioma del
 * contexto; ningún componente sabe en qué subárbol vive.
 *
 * La banda, el pie y el `<main>` los pone cada página: la portada los
 * necesita ya en su sitio cuando arranca `motor.js`.
 */
function Shell() {
  const location = useLocation();

  // Google Analytics: carga el tag una vez y registra cada cambio de ruta
  useEffect(() => {
    loadAnalytics();
  }, []);
  // solo la ruta: bajar a una lámina (`/#l4`) no es otra página vista
  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Outlet />
      <Analytics />
    </>
  );
}

function Layout({ locale }: { locale: Locale }) {
  return (
    <LocaleProvider locale={locale}>
      <Shell />
    </LocaleProvider>
  );
}

/** Las páginas de un idioma, con los slugs de ese idioma. */
function paginas(locale: Locale): RouteRecord[] {
  const s = ROUTE_SLUGS[locale];
  return [
    { index: true, element: <Home /> },
    { path: s.security, element: <SecurityPage /> },
    { path: s.privacy, element: <Privacy /> },
  ];
}

export const routes: RouteRecord[] = [
  { path: "/", element: <Layout locale="es" />, children: paginas("es") },
  { path: "/en", element: <Layout locale="en" />, children: paginas("en") },
];
