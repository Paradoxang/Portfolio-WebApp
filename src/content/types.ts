import type { Locale, RouteKey } from "@/i18n/locales";

/**
 * La forma de TODO el texto del sitio, en cualquier idioma.
 *
 * Una sola interfaz para los dos ficheros de contenido (`es.ts`, `en.ts`): si
 * a uno le falta una clave, TypeScript lo dice en el build y no un visitante en
 * producción. Aquí no hay rutas de imágenes ni enlaces —eso es dato neutro y
 * vive en `src/data/site.ts`—; solo lo que un traductor tocaría.
 *
 * El orden sigue el de la página: la cabecera, las seis láminas del atlas, el
 * pie y las dos páginas de texto.
 *
 * Los textos con énfasis llevan `**así**` y los pinta `Rich`.
 */

/** Las cuatro piezas de la lámina IV. La clave es también el nombre de su render y de su modelo 3D. */
export type PiezaId = "modulo" | "astrolabio" | "cristal" | "boveda";

/** Las nueve páginas de la lámina V. La clave es el nombre de su captura. */
export type ObraId =
  | "kibou"
  | "brinco"
  | "perez-viera"
  | "calidoso"
  | "gem-eyes"
  | "eco-muestreo"
  | "hotel-marea"
  | "dr-adrian"
  | "vitalis";

export interface Seo {
  title: string;
  description: string;
}

export interface Faq {
  q: string;
  a: string;
}

/** Una ficha de la lámina V. `nota` solo la llevan las tres páginas sin publicar. */
export interface ObraTexto {
  tipo: string;
  nombre: string;
  /** Nombre corto: el que lleva su estrella en la constelación. */
  corto: string;
  texto: string;
  nota?: string;
  alt: string;
}

export interface Content {
  locale: Locale;

  meta: {
    htmlLang: string;
    ogLocale: string;
    siteName: string;
    ogImageAlt: string;
    /** Nombre del idioma, en el propio idioma. */
    langName: string;
    /** El OTRO idioma: sus dos letras para la cabecera y su nombre para el pie. */
    switchShort: string;
    switchTo: string;
    switchAria: string;
  };

  routes: Record<RouteKey, { label: string }>;

  /** Mensajes con los que se abre WhatsApp. */
  whatsapp: {
    saludo: string;
    diagnostico: string;
    cotizacion: string;
  };

  nav: {
    skip: string;
    homeAria: string;
    mainAria: string;
    servicios: string;
    paginas: string;
    cotiza: string;
    sobreMi: string;
    escribeme: string;
  };

  /** El copiloto: lo que dice al tocarlo y la bitácora de dónde lo encontraste. */
  astro: {
    aria: string;
    ariaAdios: string;
    cuenta: (n: number, total: number) => string;
    todas: string;
  };

  /** El matasellos de la oferta: sale en la portada y en el paso 2 de la lámina VI. */
  sello: {
    arriba: string;
    abajo: string;
    cifra: string;
    pie: string;
    /** Largo al que se ajusta el texto del arco de arriba, en unidades del sello. */
    largoArriba: number;
  };

  l1: {
    rotulo: string;
    hud: string;
    /** Dos renglones; `*así*` marca la palabra en naranja. */
    h1: [string, string];
    bajada: [string, string];
    boton: string;
    selloAria: string;
    sigue: string;
    pistaTacto: string;
    pista3d: string;
    rielAria: string;
    riel: [string, string, string, string, string, string];
  };

  l2: {
    rotulo: string;
    h2: string;
    tareas: string[];
    remate: string;
    folio: string;
    sigue: string;
  };

  l3: {
    rotulo: string;
    h2: string;
    p: string;
    cintaA: string[];
    cintaB: string[];
    /** La misma lista, de corrido, para quien no ve las cintas. */
    lector: string;
    folio: string;
    sigue: string;
  };

  l4: {
    rotulo: string;
    h2: string;
    p: string;
    piezas: Record<PiezaId, { nombre: string; que: string; texto: string }>;
    modelo3d: string;
    medio: (n: string, total: string) => string;
    pista3d: string;
    folio: string;
    sigue: string;
  };

  l5: {
    rotulo: string;
    h2: string;
    p: string;
    anterior: string;
    siguiente: string;
    obras: Record<ObraId, ObraTexto>;
    entrar: string;
    folio: string;
    sigue: string;
  };

  l6: {
    rotulo: string;
    h2: string;
    p: string;
    pasos: [{ h3: string; p: string }, { h3: string; p: string }, { h3: string; p: string }];
    selloAria: string;
    entra: {
      h3: string;
      lista: string[];
      anterior: string;
      siguiente: string;
      pausar: string;
      reanudar: string;
      pistaRaton: string;
      pistaTacto: string;
      voz: (nombre: string, i: number, n: number) => string;
      boton: string;
    };
    autor: { alt: string; nombre: string; lugar: string; bio: string };
    contesto: { h2: string; p: string };
    invitacion: {
      rot: string;
      /** Antes de la cifra, la cifra y después. */
      h3: [string, string, string];
      p: string;
      boton: string;
      correo: string;
    };
    folio: string;
  };

  pie: {
    aria: string;
    lugar: string;
    colofon: string;
  };

  pages: {
    home: { seo: Seo };
    security: {
      seo: Seo;
      rotulo: string;
      /** Con `**palabra**` marcando la que va en naranja. */
      h1: string;
      intro: string;
      /** Frase citable: quién, qué, cómo. */
      summary: string;
      pillars: { title: string; desc: string; items: string[] }[];
      proof: {
        kicker: string;
        title: string;
        intro: string;
        headers: { name: string; why: string }[];
        check: string;
        securityTxt: string;
      };
      compliance: { kicker: string; title: string; text: string; note: string };
      faq: { kicker: string; title: string; items: Faq[] };
      final: { title: string; text: string; cta: string };
    };
    privacy: {
      seo: Seo;
      rotulo: string;
      h1: string;
      updated: string;
      intro: string;
      sections: { title: string; body: string[] }[];
    };
  };

  a11y: {
    newTab: string;
    breadcrumbHome: string;
  };

  /** Lo que solo leen los buscadores y las IA. */
  schema: {
    businessDescription: string;
    catalogName: string;
    offers: { name: string; description: string }[];
    jobTitle: string;
    knowsAbout: string[];
    degree: string;
    university: string;
  };

  /** Resumen citable del sitio, para `llms.txt`. */
  llms: {
    summary: string;
    pages: Record<RouteKey, string>;
  };
}
