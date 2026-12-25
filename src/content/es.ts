import type { Content } from "./types";

/**
 * Español — el idioma de la casa.
 *
 * Las seis láminas y el pie son el texto de la maqueta F que Santiago aprobó
 * el 22-12-2026, palabra por palabra: no se retocan sin que él lo pida.
 * Seguridad viene del sitio anterior sin las frases que hablaban de planes, y
 * Privacidad es texto legal y está tal cual.
 */
export const es: Content = {
  locale: "es",

  meta: {
    htmlLang: "es",
    ogLocale: "es_CO",
    siteName: "DoxDesigns · Santiago Miranda",
    ogImageAlt: "Santiago Miranda — DoxDesigns",
    langName: "Español",
    switchShort: "EN",
    switchTo: "English",
    switchAria: "Switch to English",
  },

  routes: {
    home: { label: "Inicio" },
    security: { label: "Seguridad" },
    privacy: { label: "Privacidad" },
  },

  whatsapp: {
    saludo: "Hola Santiago, vengo de tu página.",
    diagnostico: "Hola Santiago, quiero el diagnóstico gratis.",
    cotizacion: "Hola Santiago, quiero una cotización.",
  },

  nav: {
    skip: "Saltar al contenido",
    homeAria: "DoxDesigns, inicio",
    mainAria: "Principal",
    servicios: "Servicios",
    paginas: "Páginas",
    cotiza: "Cotiza",
    sobreMi: "Sobre mí",
    escribeme: "Escríbeme",
  },

  astro: {
    aria: "Nova te acompaña. Toca para que cambie de pose.",
    ariaAdios: "Nova se despide. Toca para que cambie de pose.",
    cuenta: (n, total) => `Nova: ${n} de ${total}`,
    todas: "Encontraste a Nova todas las veces.",
  },

  sello: {
    arriba: "DIAGNÓSTICO GRATIS",
    abajo: "POR ESCRITO",
    cifra: "48",
    pie: "horas",
    largoArriba: 196,
  },

  l1: {
    rotulo: "Lámina I · El despegue",
    hud: "Atlas de DoxDesigns · Cali, 3° 27′ N, 76° 32′ O",
    h1: ["Te devuelvo", "tus *horas.*"],
    bajada: ["Tu página, Google y la seguridad los manejo yo.", "Tú vuelves a lo tuyo."],
    boton: "Pide tu diagnóstico gratis",
    selloAria: "Diagnóstico gratis, por escrito, en 48 horas. Pedirlo por WhatsApp",
    sigue: "Empezar el viaje ↓",
    pistaTacto: "Desliza sobre Nova para que gire.",
    pista3d: "Mueve el cursor: Nova te sigue. Arrastra para girar la esfera.",
    rielAria: "Plan de vuelo",
    riel: ["Despegue", "El tiempo", "Oficios", "Colección en órbita", "Páginas", "Cotiza"],
  },

  l2: {
    rotulo: "Lámina II · El tiempo",
    h2: "Lo que hoy te quita la tarde.",
    tareas: [
      "Cambiar un horario en la página.",
      "Responder las reseñas de Google.",
      "Pelear con el hosting.",
      "Acordarte de renovar el dominio.",
      "Revisar que haya copias de seguridad.",
      "Entender qué pide la Ley 1581.",
    ],
    remate: "De todo eso me encargo\u00a0yo.",
    folio: "II de VI",
    sigue: "Sigue: Los oficios",
  },

  l3: {
    rotulo: "Lámina III · Los oficios",
    h2: "Para cualquier oficio.",
    p: "Del taller a la pyme. Si no conozco tu oficio, lo aprendo.",
    cintaA: [
      "Talleres de motos",
      "Panaderías",
      "Ferreterías",
      "Peluquerías",
      "Restaurantes",
      "Tiendas de ropa",
      "Contadores",
      "Gimnasios",
      "Veterinarias",
    ],
    cintaB: [
      "Abogados",
      "Consultorios",
      "Constructoras",
      "Hoteles",
      "Colegios",
      "Tiendas de barrio",
      "Talleres de costura",
      "Pymes de servicios",
      "Estudios de diseño",
    ],
    lector:
      "Talleres de motos, panaderías, ferreterías, peluquerías, restaurantes, tiendas de ropa, contadores, gimnasios, veterinarias, abogados, consultorios, constructoras, hoteles, colegios, tiendas de barrio, talleres de costura, pymes de servicios y estudios de diseño.",
    folio: "III de VI",
    sigue: "Sigue: Colección en órbita",
  },

  l4: {
    rotulo: "Lámina IV · Colección en órbita",
    h2: "Colección permanente.",
    p: "Cuatro piezas que trabajan para ti.",
    piezas: {
      modulo: {
        nombre: "Coordenada",
        que: "Que te encuentren en Google y en el mapa.",
        texto: "Tu página, tu perfil de Google y tus reseñas, al día, sin que tengas que acordarte.",
      },
      astrolabio: {
        nombre: "Lectura",
        que: "Que la IA sepa quién eres.",
        texto: "Dejo tu página escrita para que ChatGPT o Gemini la entiendan y puedan nombrarte.",
      },
      cristal: {
        nombre: "Recado",
        que: "Que te escriban sin dar vueltas.",
        texto: "Un botón abre tu WhatsApp con el mensaje ya escrito.",
      },
      boveda: {
        nombre: "Bóveda",
        que: "Que tus datos estén bien guardados.",
        texto: "Conexión cifrada, copias de seguridad y la parte técnica de la Ley 1581.",
      },
    },
    modelo3d: "Modelo 3D · ",
    medio: (n, total) => `pieza ${n} de ${total}`,
    pista3d: "Arrastra la pieza para girarla. Haz clic en otra para traerla al frente.",
    folio: "IV de VI",
    sigue: "Sigue: Las páginas",
  },

  l5: {
    rotulo: "Lámina V · Las páginas",
    h2: "Colección de páginas.",
    p: "Un cliente con la página en desarrollo, dos propuestas de diseño y seis demos: negocios de ejemplo que hice para que veas cómo trabajo.",
    anterior: "Página anterior",
    siguiente: "Página siguiente",
    obras: {
      kibou: {
        tipo: "Cliente en Cali",
        nombre: "Grupo Kibou. En\u00a0desarrollo.",
        corto: "Kibou",
        texto:
          "Cortinas, pisos, gramas sintéticas y alfombras. Cada botón abre WhatsApp con el mensaje de ese producto.",
        nota: "Todavía sin publicar. Fotos hechas con IA.",
        alt: "Portada de la página de Grupo Kibou",
      },
      brinco: {
        tipo: "Juguetería en Estados Unidos",
        nombre: "Brinco. Propuesta.",
        corto: "Brinco",
        texto:
          "Tienda en línea en inglés y español, con carrito y buscador de tiendas. El nombre también lo propuse yo.",
        nota: "Sin publicar. Fotos y videos hechos con IA.",
        alt: "Portada de la propuesta Brinco",
      },
      "perez-viera": {
        tipo: "Agencia de seguros en Cali",
        nombre: "Pérez Viera. Propuesta.",
        corto: "Pérez Viera",
        texto: "Pérez Viera Asesores de Seguros: una página por cada seguro y un formulario que abre WhatsApp.",
        nota: "Sin publicar. Fotos y video hechos con IA.",
        alt: "Portada de la propuesta para Pérez Viera Asesores de Seguros",
      },
      calidoso: {
        tipo: "Tienda de café",
        nombre: "Calidoso. Demo.",
        corto: "Calidoso",
        texto: "Una tienda en línea con su catálogo y su historia.",
        alt: "Portada de la demo Calidoso",
      },
      "gem-eyes": {
        tipo: "Estudio creativo",
        nombre: "Gem Eyes. Demo.",
        corto: "Gem Eyes",
        texto: "Ilustración a pantalla completa y animaciones con carácter.",
        alt: "Portada de la demo Gem Eyes",
      },
      "eco-muestreo": {
        tipo: "Joyería artesanal",
        nombre: "Eco. Demo.",
        corto: "Eco",
        texto: "Un catálogo de piezas que se mira despacio.",
        alt: "Portada de la demo Eco",
      },
      "hotel-marea": {
        tipo: "Hospedaje",
        nombre: "Hotel Marea. Demo.",
        corto: "Hotel Marea",
        texto: "La página de un hotel, con su propia base de datos detrás.",
        alt: "Portada de la demo Hotel Marea",
      },
      "dr-adrian": {
        tipo: "Profesional independiente",
        nombre: "Dr. Adrián. Demo.",
        corto: "Dr. Adrián",
        texto: "Perfil, servicios y contacto en una sola carta de presentación.",
        alt: "Portada de la demo Dr. Adrián",
      },
      vitalis: {
        tipo: "Consultorio",
        nombre: "Vitalis. Demo.",
        corto: "Vitalis",
        texto: "Los servicios explicados con calma y el contacto a mano.",
        alt: "Portada de la demo Vitalis",
      },
    },
    entrar: "Entrar a la demo",
    folio: "V de VI",
    sigue: "Sigue: La cotización",
  },

  l6: {
    rotulo: "Lámina VI · La cotización",
    h2: "Cuéntame de tu negocio y te cotizo.",
    p: "Cada negocio es distinto. Por eso te cotizo solo lo que el tuyo necesita para ganar horas, salir en Google y en la IA y tener sus datos bien guardados.",
    pasos: [
      {
        h3: "Me escribes.",
        p: "Por WhatsApp o al correo: a qué te dedicas, dónde estás y qué te quita tiempo hoy.",
      },
      {
        h3: "Te mando el diagnóstico.",
        p: "Por escrito: cómo te encuentran hoy en Google, en el mapa y en la IA, y qué cambiaría yo.",
      },
      {
        h3: "Te cotizo.",
        p: "Una cotización a la medida de tu negocio, con lo que entra y lo que no.",
      },
    ],
    selloAria: "Gratis, por escrito, en 48 horas",
    entra: {
      h3: "Lo que puede entrar en tu cotización",
      lista: [
        "Página propia en tu dominio",
        "Perfil de tu negocio en Google",
        "Reseñas de Google",
        "Salir en las búsquedas de tu zona",
        "Contenidos para tu página",
        "Salir en las respuestas de la IA",
        "Botón de WhatsApp",
        "Copias de seguridad",
        "Conexión cifrada",
        "Auditoría técnica de seguridad",
        "Control de accesos",
        "La parte técnica de la Ley 1581",
      ],
      anterior: "Anterior",
      siguiente: "Siguiente",
      pausar: "Pausar el giro",
      reanudar: "Reanudar el giro",
      pistaRaton: "Arrastra para girar. Haz clic en un nombre para traerlo al frente.",
      pistaTacto: "Toca un nombre para traerlo al frente.",
      voz: (nombre, i, n) => `${nombre}. ${i} de ${n}.`,
      boton: "Pide tu cotización",
    },
    autor: {
      alt: "Santiago Miranda, de saco y cuello alto oscuros",
      nombre: "Santiago Miranda",
      lugar: "Cali",
      bio: "Ingeniero informático. Cursa la especialización en ciberseguridad.",
    },
    contesto: {
      h2: "Te contesto yo.",
      p: "Sin vendedores de por medio. Lo que me escribes lo leo yo.",
    },
    invitacion: {
      rot: "Invitación",
      h3: ["Diagnóstico gratis, por escrito, en ", "48", " horas."],
      p: "Cuéntame a qué te dedicas y en qué parte de Cali estás. Te digo cómo te encuentran hoy y qué cambiaría yo, contrates o no.",
      boton: "Escríbeme por WhatsApp",
      correo: "O al correo: ",
    },
    folio: "VI de VI",
  },

  pie: {
    aria: "Pie de página",
    lugar: "Cali, Colombia. Respondo de lunes a sábado.",
    colofon: "Compuesto en Bodoni Moda y Jost. Diseñado y programado en Cali.",
  },

  pages: {
    home: {
      seo: {
        title: "DoxDesigns · Te devuelvo tus horas",
        description:
          "Tu página, Google y la seguridad los manejo yo. Tú vuelves a lo tuyo. Soy Santiago Miranda y trabajo desde Cali. El diagnóstico es gratis, por escrito, en 48 horas.",
      },
    },

    security: {
      seo: {
        title: "Seguridad web desde el diseño | DoxDesigns",
        description:
          "Qué hace DoxDesigns para que tu sitio y los datos de tus clientes estén protegidos: HTTPS con HSTS, cabeceras estrictas y CSP, respaldos, cifrado, control de accesos y acompañamiento técnico en la Ley 1581. Con el propio sitio como prueba.",
      },
      rotulo: "Seguridad",
      h1: "Seguridad desde el **diseño**",
      intro:
        "Cada sitio que entrego nace endurecido. HTTPS, cabeceras estrictas, respaldos y mínimo privilegio no son un extra que se añade al final: son la forma en que se construye. Aquí está qué hago exactamente y cómo lo compruebas tú mismo.",
      summary:
        "DoxDesigns (Santiago Miranda, ingeniero informático que cursa la especialización en ciberseguridad, Cali) entrega sitios web endurecidos desde el diseño: HTTPS con HSTS, Content-Security-Policy estricta, respaldos automáticos, cifrado y control de accesos, con acompañamiento técnico en la Ley 1581 de protección de datos.",
      pillars: [
        {
          title: "Transporte y cabeceras",
          desc: "Lo que el navegador exige antes de fiarse de una página.",
          items: [
            "HTTPS siempre, con HSTS y precarga",
            "Content-Security-Policy sin scripts inline ni terceros no autorizados",
            "Protección contra iframes, sniffing y filtración del referer",
            "Permisos del navegador cerrados (cámara, micrófono, geolocalización)",
          ],
        },
        {
          title: "Datos",
          desc: "Los de tus clientes y los tuyos.",
          items: [
            "Cifrado en tránsito y en reposo",
            "Mínimo privilegio: cada acceso solo ve lo que necesita",
            "No se guarda lo que no hace falta guardar",
            "Contraseñas y credenciales nunca en texto plano",
          ],
        },
        {
          title: "Continuidad",
          desc: "Que un fallo no sea una pérdida.",
          items: [
            "Respaldos automáticos y restauración probada",
            "Monitoreo de disponibilidad y de cambios",
            "Parches y actualizaciones al día",
            "Registro de qué se cambió y cuándo",
          ],
        },
        {
          title: "Dominio y correo",
          desc: "Que nadie pueda hacerse pasar por ti.",
          items: [
            "DNS protegido y bloqueo de transferencias",
            "SPF, DKIM y DMARC contra la suplantación de correo",
            "security.txt para que un investigador sepa a quién avisar",
            "Renovaciones de dominio y certificado vigiladas",
          ],
        },
      ],
      proof: {
        kicker: "Este sitio es la prueba",
        title: "Las cabeceras con las que corre doxdesigns.dev",
        intro:
          "No es una lista de intenciones: son las cabeceras reales que este sitio envía en cada respuesta. Cualquier sitio que entrego sale con las mismas.",
        headers: [
          {
            name: "Content-Security-Policy",
            why: "Solo se ejecuta código propio y el de las dos herramientas de medición autorizadas. Un script inyectado no corre.",
          },
          {
            name: "Strict-Transport-Security",
            why: "Dos años de HTTPS obligatorio, subdominios incluidos y en la lista de precarga de los navegadores.",
          },
          { name: "X-Frame-Options: DENY", why: "Nadie puede meter la página en un iframe para engañar a un visitante." },
          {
            name: "X-Content-Type-Options: nosniff",
            why: "El navegador no adivina tipos de archivo: un archivo disfrazado no se ejecuta.",
          },
          { name: "Referrer-Policy", why: "Al salir hacia otro sitio no se filtra la URL completa de la que vienes." },
          {
            name: "Permissions-Policy",
            why: "Cámara, micrófono, geolocalización, pagos y sensores desactivados: la página no los necesita y no los pide.",
          },
          { name: "Cross-Origin-Opener-Policy", why: "Una pestaña abierta desde otro sitio no puede manipular esta." },
        ],
        check: "Compruébalo con securityheaders.com o el Observatory de Mozilla: basta con pegar el dominio.",
        securityTxt: "Ver el security.txt del sitio",
      },
      compliance: {
        kicker: "Ley 1581",
        title: "Datos personales y cumplimiento",
        text: "Cualquier negocio en Colombia que guarde datos de sus clientes —nombres, teléfonos, correos, historias— está bajo la Ley 1581 de 2012: necesita una política de tratamiento, autorización para recoger los datos, medidas de seguridad y, en muchos casos, el registro de sus bases ante la SIC. Te acompaño en la parte técnica: cómo se recogen, dónde se guardan, quién accede y cómo se borran.",
        note: "Acompañamiento **técnico**: preparo tu sitio y tus procesos para cumplir, no sustituyo el criterio de un abogado.",
      },
      faq: {
        kicker: "Dudas de seguridad",
        title: "Lo que suelen preguntar",
        items: [
          {
            q: "¿Necesito esto si solo tengo una página informativa?",
            a: "Sí, aunque menos. Una página sin formularios sigue teniendo un dominio que pueden suplantar, un certificado que caduca y un servidor que puede quedarse sin actualizar. La base —HTTPS, cabeceras, respaldos— va en todos los sitios que entrego precisamente por eso.",
          },
          {
            q: "¿Qué pasa si hackean mi sitio?",
            a: "Se restaura desde el último respaldo probado, se cierra la puerta por la que entraron y te lo cuento por escrito: qué pasó, qué datos pudieron verse y qué se cambió. Si en tu cotización entra el control de accesos, reviso los accesos y los parches para que esa puerta no se quede abierta meses sin que nadie lo note.",
          },
          {
            q: "¿Guardas tú los datos de mis clientes?",
            a: "No. Los datos viven en tu dominio y en los servicios contratados a tu nombre; yo tengo el acceso mínimo para mantenerlos, y ese acceso se revoca cuando termina la relación. Este mismo sitio no guarda nada: sus botones abren el mensaje en tu WhatsApp o en tu correo.",
          },
          {
            q: "¿La Ley 1581 me aplica a mí?",
            a: "Si tienes clientes y guardas su nombre y su teléfono, sí. Aplica a cualquier persona o empresa que trate datos personales en Colombia, no solo a clínicas o bancos. Lo que cambia es cuánto hay que hacer: un consultorio con historias clínicas tiene más obligaciones que una cafetería con una lista de reservas.",
          },
        ],
      },
      final: {
        title: "El diagnóstico incluye seguridad",
        text: "En el diagnóstico gratuito reviso el certificado, las cabeceras, qué datos expone tu sitio hoy y qué riesgos hay con la información que manejas. Por escrito, en 48 horas, contrates o no.",
        cta: "Pedir mi diagnóstico",
      },
    },

    privacy: {
      seo: {
        title: "Política de privacidad y tratamiento de datos | Dox Designs",
        description:
          "Cómo trata Dox Designs (Santiago Miranda) los datos personales de quienes visitan doxdesigns.dev o escriben por el formulario: qué se recoge, para qué, cuánto tiempo y cómo ejercer tus derechos según la Ley 1581 de 2012.",
      },
      rotulo: "Legal",
      h1: "Política de **privacidad**",
      updated: "Última actualización: diciembre de 2026",
      intro:
        "Esta política explica qué datos personales trata Santiago Alejandro Miranda Ortiz (Dox Designs), con domicilio en Cali, Colombia, cuando visitas doxdesigns.dev o te pones en contacto, y cómo puedes ejercer tus derechos conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013.",
      sections: [
        {
          title: "Responsable del tratamiento",
          body: [
            "Santiago Alejandro Miranda Ortiz, que opera bajo el nombre comercial Dox Designs, en Cali (Valle del Cauca), Colombia. Dirección: Avenida 15 Oeste # 19-360. Teléfono: +57 318 981 9384. Correo de contacto: santiago.miranda.trabajo@gmail.com.",
          ],
        },
        {
          title: "Qué datos se recogen y para qué",
          body: [
            "**Datos de contacto que tú envías.** Cuando escribes por WhatsApp, correo o el formulario del sitio, recibo el nombre, el negocio, el plan de interés y el mensaje que decides incluir. El formulario no guarda nada en el sitio: compone el mensaje y lo abre en tu WhatsApp o en tu aplicación de correo. Uso esos datos únicamente para responderte y preparar una propuesta.",
            "**Conversaciones de trabajo.** Si respondes un correo mío o me escribes por WhatsApp, guardo en una hoja de seguimiento, en mi computador, el negocio, el canal, las fechas y lo que me cuentas de tu negocio. Lo uso para responderte, para volver a escribirte si lo aceptaste y para prepararte una propuesta. Para redactar las respuestas me apoyo en una herramienta de inteligencia artificial (Claude, de la empresa estadounidense Anthropic). Reviso y envío cada mensaje yo mismo. No publico lo que me escribes sin tu permiso por escrito.",
            "**Datos de navegación.** El sitio usa Google Analytics 4 y el píxel de Meta para saber cuántas personas lo visitan, desde dónde y qué páginas miran, y para medir campañas. Estas herramientas usan identificadores y cookies propios; no recibo tu nombre ni tu dirección a través de ellas.",
          ],
        },
        {
          title: "Cookies y medición",
          body: [
            "Puedes bloquear o borrar las cookies desde la configuración de tu navegador. Google ofrece además un complemento para desactivar Analytics, y Meta permite ajustar las preferencias de anuncios desde tu cuenta. El sitio funciona igual sin ellas.",
          ],
        },
        {
          title: "Conservación",
          body: [
            "Los mensajes de contacto se conservan mientras dure la conversación comercial y, si hay contrato, mientras dure la relación y los plazos legales de facturación. Si no hay relación comercial, se eliminan en un plazo máximo de doce meses.",
          ],
        },
        {
          title: "Tus derechos",
          body: [
            "Puedes conocer, actualizar, rectificar y suprimir tus datos, pedir prueba de la autorización, saber qué uso se les ha dado y revocar la autorización en cualquier momento, salvo que exista un deber legal o contractual de conservarlos. Basta con escribir a santiago.miranda.trabajo@gmail.com indicando qué quieres hacer; respondo en un máximo de diez días hábiles, como marca la ley.",
            "Si consideras que el tratamiento no se ajusta a la normativa, puedes acudir a la Superintendencia de Industria y Comercio (SIC), autoridad de protección de datos en Colombia.",
          ],
        },
        {
          title: "Cambios en esta política",
          body: [
            "Si cambia lo que se recoge o para qué, esta página se actualiza y cambia la fecha de arriba. No se usan tus datos para nada que no esté escrito aquí.",
          ],
        },
      ],
    },
  },

  a11y: {
    newTab: "(se abre en una pestaña nueva)",
    breadcrumbHome: "Inicio",
  },

  schema: {
    businessDescription:
      "Páginas web a la medida para negocios, desde Cali, Colombia. Santiago Miranda se encarga de la página, del perfil de Google, de las reseñas, de que la IA sepa nombrar el negocio y de la seguridad de sus datos. Cada negocio recibe una cotización a su medida.",
    catalogName: "Lo que puede entrar en tu cotización",
    offers: [
      {
        name: "Páginas web a medida",
        description:
          "Sitios diseñados para cada negocio, sin plantillas: rápidos, responsive, en tu propio dominio y con formularios y WhatsApp conectados.",
      },
      {
        name: "Posicionamiento local",
        description:
          "Ficha de Google verificada, trabajo de reseñas y contenido para aparecer en las búsquedas cercanas de tu ciudad.",
      },
      {
        name: "Presencia en buscadores con IA",
        description:
          "Contenido y datos estructurados para salir citado en las respuestas de ChatGPT, Perplexity y los resúmenes de Google.",
      },
      {
        name: "Seguridad y cumplimiento",
        description:
          "Endurecimiento del sitio, respaldos, monitoreo y acompañamiento técnico en la Ley 1581 de protección de datos personales.",
      },
    ],
    jobTitle: "Diseñador y desarrollador web · Ingeniero Informático",
    knowsAbout: [
      "Diseño web",
      "Desarrollo web",
      "Posicionamiento local (SEO local)",
      "Optimización para buscadores con IA",
      "Ciberseguridad",
      "React",
      "Next.js",
      "TypeScript",
      ".NET",
      "Angular",
    ],
    degree: "Ingeniería Informática",
    university: "Universidad Autónoma de Occidente",
  },

  llms: {
    summary:
      "DoxDesigns es el estudio de Santiago Miranda, ingeniero informático de Cali, Colombia, que cursa la especialización en ciberseguridad. Hace páginas web a la medida para negocios y se encarga de su perfil de Google, de sus reseñas, de que salgan en las respuestas de la IA y de la seguridad de sus datos, con la parte técnica de la Ley 1581. Cada negocio recibe una cotización a su medida. El diagnóstico es gratis, por escrito, en 48 horas. Contacto: WhatsApp +57 318 981 9384 · santiago.miranda.trabajo@gmail.com.",
    pages: {
      home: "Portada: las tareas que te quito de encima, los oficios con los que trabajo, las cuatro piezas del servicio, nueve páginas de muestra y cómo pedir la cotización.",
      security:
        "Cómo se protege cada sitio: cabeceras reales del propio doxdesigns.dev, datos, continuidad, dominio y la Ley 1581.",
      privacy: "Política de privacidad y tratamiento de datos (Ley 1581 de 2012).",
    },
  },
};
