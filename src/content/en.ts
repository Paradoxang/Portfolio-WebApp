import type { Content } from "./types";

/**
 * English — adapted, not translated.
 *
 * The Spanish page speaks to businesses in Cali. This one speaks to a client
 * anywhere: "Google Business Profile" instead of "perfil de Google", privacy
 * law in general instead of Colombia's Ley 1581, and "where you're based"
 * instead of a neighbourhood of Cali. "Diagnóstico" is "audit", as it already
 * was on the English site.
 *
 * The headline has to stay at two short lines (about eleven characters each):
 * it is set as large as the Spanish one.
 */
export const en: Content = {
  locale: "en",

  meta: {
    htmlLang: "en",
    ogLocale: "en_US",
    siteName: "DoxDesigns · Santiago Miranda",
    ogImageAlt: "Santiago Miranda — DoxDesigns",
    langName: "English",
    switchShort: "ES",
    switchTo: "Español",
    switchAria: "Cambiar a español",
  },

  routes: {
    home: { label: "Home" },
    security: { label: "Security" },
    privacy: { label: "Privacy" },
  },

  whatsapp: {
    saludo: "Hi Santiago, I found your website.",
    diagnostico: "Hi Santiago, I'd like the free audit.",
    cotizacion: "Hi Santiago, I'd like a quote.",
  },

  nav: {
    skip: "Skip to content",
    homeAria: "DoxDesigns, home",
    mainAria: "Main",
    servicios: "Services",
    paginas: "Pages",
    cotiza: "Quote",
    sobreMi: "About",
    escribeme: "Message me",
  },

  astro: {
    aria: "Nova is with you. Tap to change Nova's pose.",
    ariaAdios: "Nova says goodbye. Tap to change Nova's pose.",
    cuenta: (n, total) => `Nova: ${n} of ${total}`,
    todas: "You found Nova every time.",
  },

  sello: {
    arriba: "FREE AUDIT",
    abajo: "IN WRITING",
    cifra: "48",
    pie: "hours",
    largoArriba: 132,
  },

  l1: {
    rotulo: "Plate I · Liftoff",
    hud: "DoxDesigns Atlas · Cali, 3° 27′ N, 76° 32′ W",
    h1: ["I give your", "*hours* back."],
    bajada: ["I handle your website, Google and security.", "You get back to your work."],
    boton: "Get your free audit",
    selloAria: "Free audit, in writing, within 48 hours. Request it on WhatsApp",
    sigue: "Start the journey ↓",
    pistaTacto: "Swipe across Nova to look around.",
    pista3d: "Move the cursor: Nova follows you. Drag to spin the sphere.",
    rielAria: "Flight plan",
    riel: ["Liftoff", "Time", "Trades", "Collection in orbit", "Pages", "Quote"],
  },

  l2: {
    rotulo: "Plate II · Time",
    h2: "What eats your afternoon today.",
    tareas: [
      "Changing the opening hours on the site.",
      "Replying to Google reviews.",
      "Fighting with the hosting.",
      "Remembering to renew the domain.",
      "Checking that the backups exist.",
      "Working out what privacy law asks of you.",
    ],
    remate: "I take care of all of\u00a0it.",
    folio: "II of VI",
    sigue: "Next: The trades",
  },

  l3: {
    rotulo: "Plate III · The trades",
    h2: "For any trade.",
    p: "From the workshop to the small business. If I don't know your trade, I learn it.",
    cintaA: [
      "Motorcycle shops",
      "Bakeries",
      "Hardware stores",
      "Hair salons",
      "Restaurants",
      "Clothing stores",
      "Accountants",
      "Gyms",
      "Vet clinics",
    ],
    cintaB: [
      "Lawyers",
      "Medical practices",
      "Builders",
      "Hotels",
      "Schools",
      "Corner shops",
      "Sewing workshops",
      "Service businesses",
      "Design studios",
    ],
    lector:
      "Motorcycle shops, bakeries, hardware stores, hair salons, restaurants, clothing stores, accountants, gyms, vet clinics, lawyers, medical practices, builders, hotels, schools, corner shops, sewing workshops, service businesses and design studios.",
    folio: "III of VI",
    sigue: "Next: Collection in orbit",
  },

  l4: {
    rotulo: "Plate IV · Collection in orbit",
    h2: "Permanent collection.",
    p: "Four pieces that work for you.",
    piezas: {
      modulo: {
        nombre: "Coordinate",
        que: "So people find you on Google and on the map.",
        texto: "Your website, your Google Business Profile and your reviews, kept up to date without you having to remember.",
      },
      astrolabio: {
        nombre: "Reading",
        que: "So AI knows who you are.",
        texto: "I write your website so that ChatGPT or Gemini can understand it and mention you.",
      },
      cristal: {
        nombre: "Message",
        que: "So people can write to you without the runaround.",
        texto: "One button opens your WhatsApp with the message already written.",
      },
      boveda: {
        nombre: "Vault",
        que: "So your data is kept safe.",
        texto: "Encrypted connection, backups and the technical side of privacy law.",
      },
    },
    modelo3d: "3D model · ",
    medio: (n, total) => `piece ${n} of ${total}`,
    pista3d: "Drag the piece to turn it. Click another one to bring it to the front.",
    folio: "IV of VI",
    sigue: "Next: The pages",
  },

  l5: {
    rotulo: "Plate V · The pages",
    h2: "A collection of pages.",
    p: "One client with a site in development, two design proposals and six demos: sample businesses I built so you can see how I work.",
    anterior: "Previous page",
    siguiente: "Next page",
    obras: {
      kibou: {
        tipo: "Client in Cali",
        nombre: "Grupo Kibou. In\u00a0development.",
        corto: "Kibou",
        texto: "Curtains, flooring, artificial turf and rugs. Each button opens WhatsApp with the message for that product.",
        nota: "Not published yet. Photos made with AI.",
        alt: "Home page of the Grupo Kibou site",
      },
      brinco: {
        tipo: "Toy store in the United States",
        nombre: "Brinco. Proposal.",
        corto: "Brinco",
        texto: "An online store in English and Spanish, with a cart and a store finder. The name was my proposal too.",
        nota: "Not published. Photos and videos made with AI.",
        alt: "Home page of the Brinco proposal",
      },
      "perez-viera": {
        tipo: "Insurance agency in Cali",
        nombre: "Pérez Viera. Proposal.",
        corto: "Pérez Viera",
        texto: "Pérez Viera Asesores de Seguros: one page for each kind of insurance and a form that opens WhatsApp.",
        nota: "Not published. Photos and video made with AI.",
        alt: "Home page of the proposal for Pérez Viera Asesores de Seguros",
      },
      calidoso: {
        tipo: "Coffee shop",
        nombre: "Calidoso. Demo.",
        corto: "Calidoso",
        texto: "An online store with its catalog and its story.",
        alt: "Home page of the Calidoso demo",
      },
      "gem-eyes": {
        tipo: "Creative studio",
        nombre: "Gem Eyes. Demo.",
        corto: "Gem Eyes",
        texto: "Full-screen illustration and animations with character.",
        alt: "Home page of the Gem Eyes demo",
      },
      "eco-muestreo": {
        tipo: "Handmade jewelry",
        nombre: "Eco. Demo.",
        corto: "Eco",
        texto: "A catalog of pieces made to be looked at slowly.",
        alt: "Home page of the Eco demo",
      },
      "hotel-marea": {
        tipo: "Lodging",
        nombre: "Hotel Marea. Demo.",
        corto: "Hotel Marea",
        texto: "A hotel's website, with its own database behind it.",
        alt: "Home page of the Hotel Marea demo",
      },
      "dr-adrian": {
        tipo: "Independent professional",
        nombre: "Dr. Adrián. Demo.",
        corto: "Dr. Adrián",
        texto: "Profile, services and contact in a single letter of introduction.",
        alt: "Home page of the Dr. Adrián demo",
      },
      vitalis: {
        tipo: "Medical practice",
        nombre: "Vitalis. Demo.",
        corto: "Vitalis",
        texto: "The services explained calmly, with the contact close at hand.",
        alt: "Home page of the Vitalis demo",
      },
    },
    entrar: "Open the demo",
    folio: "V of VI",
    sigue: "Next: The quote",
  },

  l6: {
    rotulo: "Plate VI · The quote",
    h2: "Tell me about your business and I'll quote you.",
    p: "Every business is different. So I quote only what yours needs to win back hours, show up on Google and in AI answers, and keep its data safe.",
    pasos: [
      {
        h3: "You write to me.",
        p: "On WhatsApp or by email: what you do, where you are and what takes up your time today.",
      },
      {
        h3: "I send you the audit.",
        p: "In writing: how people find you today on Google, on the map and in AI answers, and what I would change.",
      },
      {
        h3: "I quote you.",
        p: "A quote made to measure for your business, with what's in and what isn't.",
      },
    ],
    selloAria: "Free, in writing, within 48 hours",
    entra: {
      h3: "What can go into your quote",
      lista: [
        "Your own site on your domain",
        "Your Google Business Profile",
        "Google reviews",
        "Showing up in local searches",
        "Content for your site",
        "Showing up in AI answers",
        "WhatsApp button",
        "Backups",
        "Encrypted connection",
        "Technical security audit",
        "Access control",
        "The technical side of privacy law",
      ],
      anterior: "Previous",
      siguiente: "Next",
      pausar: "Pause the wheel",
      reanudar: "Resume the wheel",
      pistaRaton: "Drag to turn. Click a name to bring it to the front.",
      pistaTacto: "Tap a name to bring it to the front.",
      voz: (nombre, i, n) => `${nombre}. ${i} of ${n}.`,
      boton: "Get your quote",
    },
    autor: {
      alt: "Santiago Miranda, in a dark blazer and turtleneck",
      nombre: "Santiago Miranda",
      lugar: "Cali",
      bio: "Computer engineer. Currently completing a specialization in cybersecurity.",
    },
    contesto: {
      h2: "I'm the one who answers.",
      p: "No salespeople in between. What you write to me, I read myself.",
    },
    invitacion: {
      rot: "Invitation",
      h3: ["Free audit, in writing, within ", "48", " hours."],
      p: "Tell me what you do and where you're based. I'll tell you how people find you today and what I would change, whether you hire me or not.",
      boton: "Message me on WhatsApp",
      correo: "Or by email: ",
    },
    folio: "VI of VI",
  },

  pie: {
    aria: "Footer",
    lugar: "Cali, Colombia. I reply Monday to Saturday.",
    colofon: "Set in Bodoni Moda and Jost. Designed and built in Cali.",
  },

  pages: {
    home: {
      seo: {
        title: "DoxDesigns · I give your hours back",
        description:
          "I handle your website, Google and security. You get back to your work. I'm Santiago Miranda, working from Cali, Colombia, with clients anywhere. The audit is free, in writing, within 48 hours.",
      },
    },

    security: {
      seo: {
        title: "Web security by design | DoxDesigns",
        description:
          "What DoxDesigns does to keep your site and your customers' data protected: HTTPS with HSTS, strict headers and CSP, backups, encryption, access control and GDPR/CCPA-ready privacy guidance. With this very site as proof.",
      },
      rotulo: "Security",
      h1: "Security by **design**",
      intro:
        "Every site I deliver is born hardened. HTTPS, strict headers, backups and least privilege aren't an add-on bolted on at the end: they're how it gets built. Here's exactly what I do and how you can verify it yourself.",
      summary:
        "DoxDesigns (Santiago Miranda, a computer engineer completing a specialization in cybersecurity, Cali, Colombia) delivers websites hardened by design: HTTPS with HSTS, a strict Content-Security-Policy, automatic backups, encryption and access control, with technical guidance for GDPR/CCPA-ready privacy.",
      pillars: [
        {
          title: "Transport and headers",
          desc: "What a browser demands before trusting a page.",
          items: [
            "HTTPS always, with HSTS and preload",
            "Content-Security-Policy with no inline scripts and no unauthorized third parties",
            "Protection against framing, MIME sniffing and referrer leaks",
            "Browser permissions locked down (camera, microphone, geolocation)",
          ],
        },
        {
          title: "Data",
          desc: "Your customers' and your own.",
          items: [
            "Encryption in transit and at rest",
            "Least privilege: every access sees only what it needs",
            "Nothing is stored that doesn't need storing",
            "Passwords and credentials never in plain text",
          ],
        },
        {
          title: "Continuity",
          desc: "So a failure isn't a loss.",
          items: [
            "Automatic backups and tested restores",
            "Uptime and change monitoring",
            "Patches and updates kept current",
            "A log of what changed and when",
          ],
        },
        {
          title: "Domain and email",
          desc: "So nobody can impersonate you.",
          items: [
            "Protected DNS and transfer lock",
            "SPF, DKIM and DMARC against email spoofing",
            "security.txt so a researcher knows who to tell",
            "Domain and certificate renewals watched",
          ],
        },
      ],
      proof: {
        kicker: "This site is the proof",
        title: "The headers doxdesigns.dev runs with",
        intro:
          "Not a list of intentions: these are the real headers this site sends with every response. Every site I deliver ships with the same ones.",
        headers: [
          {
            name: "Content-Security-Policy",
            why: "Only first-party code and the two authorized analytics tools run. An injected script doesn't.",
          },
          {
            name: "Strict-Transport-Security",
            why: "Two years of mandatory HTTPS, subdomains included, on the browsers' preload list.",
          },
          { name: "X-Frame-Options: DENY", why: "Nobody can wrap the page in an iframe to trick a visitor." },
          {
            name: "X-Content-Type-Options: nosniff",
            why: "The browser doesn't guess file types: a disguised file doesn't execute.",
          },
          { name: "Referrer-Policy", why: "Leaving for another site doesn't leak the full URL you came from." },
          {
            name: "Permissions-Policy",
            why: "Camera, microphone, geolocation, payments and sensors are off: the page doesn't need them and doesn't ask.",
          },
          { name: "Cross-Origin-Opener-Policy", why: "A tab opened from another site can't manipulate this one." },
        ],
        check: "Verify it with securityheaders.com or Mozilla's Observatory: just paste the domain.",
        securityTxt: "See this site's security.txt",
      },
      compliance: {
        kicker: "Privacy law",
        title: "Personal data and compliance",
        text: "Any business that stores customer data — names, phone numbers, emails, records — falls under a privacy law: the GDPR in Europe, the CCPA in California, Law 1581 in Colombia and their equivalents elsewhere. All of them ask for the same things: a privacy policy, a lawful basis for collecting the data, security measures and a way for people to exercise their rights. I cover the technical side: how data is collected, where it lives, who can access it and how it's deleted.",
        note: "**Technical** guidance: I prepare your site and processes to comply; I don't replace a lawyer's judgment.",
      },
      faq: {
        kicker: "Security questions",
        title: "What people usually ask",
        items: [
          {
            q: "Do I need this if I only have an informational site?",
            a: "Yes, though less of it. A site with no forms still has a domain that can be spoofed, a certificate that expires and a server that can go unpatched. That's exactly why the baseline — HTTPS, headers, backups — goes into every site I deliver.",
          },
          {
            q: "What happens if my site gets hacked?",
            a: "It's restored from the last tested backup, the door they came through gets closed, and you get it in writing: what happened, what data may have been exposed and what changed. If access control is part of your quote, I review access and patches so that door doesn't stay open for months unnoticed.",
          },
          {
            q: "Do you store my customers' data?",
            a: "No. The data lives on your domain and in services contracted in your name; I hold the minimum access needed to maintain them, and that access is revoked when the relationship ends. This site itself stores nothing: its buttons open the message in your WhatsApp or your email.",
          },
          {
            q: "Does a privacy law apply to me?",
            a: "If you have customers and store their name and phone number, yes. GDPR, CCPA and their equivalents apply to any business that handles personal data, not just clinics or banks. What changes is how much you have to do: a clinic with medical records has more obligations than a café with a reservations list.",
          },
        ],
      },
      final: {
        title: "The audit includes security",
        text: "In the free audit I check your certificate, your headers, what data your site exposes today and what risks there are in the information you handle. In writing, within 48 hours, whether you hire me or not.",
        cta: "Request my audit",
      },
    },

    privacy: {
      seo: {
        title: "Privacy policy | Dox Designs",
        description:
          "How Dox Designs (Santiago Miranda) handles the personal data of people who visit doxdesigns.dev or get in touch: what's collected, why, for how long, and how to exercise your rights.",
      },
      rotulo: "Legal",
      h1: "Privacy **policy**",
      updated: "Last updated: December 2026",
      intro:
        "This policy explains what personal data Santiago Alejandro Miranda Ortiz (Dox Designs), based in Cali, Colombia, processes when you visit doxdesigns.dev or get in touch, and how you can exercise your rights. It's written to meet Colombia's Law 1581 of 2012 and to follow the principles of the GDPR and the CCPA for visitors from the EU, the UK and the US.",
      sections: [
        {
          title: "Who is responsible",
          body: [
            "Santiago Alejandro Miranda Ortiz, trading as Dox Designs, in Cali (Valle del Cauca), Colombia. Address: Avenida 15 Oeste # 19-360. Phone: +57 318 981 9384. Contact: santiago.miranda.trabajo@gmail.com.",
          ],
        },
        {
          title: "What data is collected and why",
          body: [
            "**Contact details you send.** When you write via WhatsApp, email or the site's form, I receive the name, business, plan of interest and message you choose to include. The form stores nothing on the site: it composes the message and opens it in your WhatsApp or your email app. I use that data only to reply to you and prepare a proposal. The legal basis is your request (pre-contractual steps) and, once we work together, the contract.",
            "**Work conversations.** If you reply to an email of mine or write to me on WhatsApp, I keep a follow-up sheet on my computer with the business, the channel, the dates and what you tell me about your business. I use it to reply to you, to write to you again if you agreed to it, and to prepare a proposal. To draft the replies I use an artificial intelligence tool (Claude, from the US company Anthropic). I review and send every message myself. I don't publish what you write to me without your written permission.",
            "**Browsing data.** The site uses Google Analytics 4 and the Meta pixel to know how many people visit, from where and which pages they view, and to measure campaigns. These tools use their own identifiers and cookies; I don't receive your name or address through them. The legal basis is legitimate interest in understanding how the site is used.",
          ],
        },
        {
          title: "Cookies and analytics",
          body: [
            "You can block or delete cookies from your browser settings. Google also offers an opt-out add-on for Analytics, and Meta lets you adjust ad preferences from your account. The site works the same without them.",
          ],
        },
        {
          title: "Retention",
          body: [
            "Contact messages are kept while the commercial conversation lasts and, if there's a contract, for the duration of the relationship and the legal invoicing periods. If there's no commercial relationship, they're deleted within twelve months at most.",
          ],
        },
        {
          title: "Your rights",
          body: [
            "You can access, update, correct and delete your data, ask what it's been used for, object to or restrict its processing, request portability and withdraw consent at any time, unless there's a legal or contractual duty to keep it. Just write to santiago.miranda.trabajo@gmail.com saying what you'd like done; I reply within ten business days at most.",
            "If you believe the processing doesn't comply with the law, you can contact Colombia's data protection authority (Superintendencia de Industria y Comercio) or, if you're in the EU or the UK, your local supervisory authority.",
          ],
        },
        {
          title: "International transfers",
          body: [
            "I'm based in Colombia, so the data you send me is processed there. Google and Meta may process browsing data on servers in other countries under their own safeguards.",
          ],
        },
        {
          title: "Changes to this policy",
          body: [
            "If what's collected or why changes, this page is updated and the date above changes. Your data isn't used for anything that isn't written here.",
          ],
        },
      ],
    },
  },

  a11y: {
    newTab: "(opens in a new tab)",
    breadcrumbHome: "Home",
  },

  schema: {
    businessDescription:
      "Custom websites for small businesses, from Cali, Colombia, for clients anywhere. Santiago Miranda takes care of the site, the Google Business Profile, the reviews, being named in AI answers and the security of the data. Every business gets a quote made to measure.",
    catalogName: "What can go into your quote",
    offers: [
      {
        name: "Custom websites",
        description:
          "Sites designed for each business, no templates: fast, responsive, on your own domain, with forms and WhatsApp connected.",
      },
      {
        name: "Local SEO",
        description:
          "Verified Google Business Profile, review management and content to appear in nearby searches in your city.",
      },
      {
        name: "Presence in AI search",
        description: "Content and structured data to get cited in ChatGPT, Perplexity and Google AI Overviews.",
      },
      {
        name: "Security and compliance",
        description: "Site hardening, backups, monitoring and technical guidance on GDPR/CCPA-ready privacy setup.",
      },
    ],
    jobTitle: "Web designer and developer · Computer Engineer",
    knowsAbout: [
      "Web design",
      "Web development",
      "Local SEO",
      "Generative engine optimization (AI search)",
      "Cybersecurity",
      "React",
      "Next.js",
      "TypeScript",
      ".NET",
      "Angular",
    ],
    degree: "Computer Engineering",
    university: "Universidad Autónoma de Occidente",
  },

  llms: {
    summary:
      "DoxDesigns is the studio of Santiago Miranda, a computer engineer completing a specialization in cybersecurity, based in Cali, Colombia (GMT-5) and working remotely with clients anywhere. He builds custom websites for small businesses and takes care of their Google Business Profile, their reviews, their presence in AI answers and the security of their data, including the technical side of privacy law. Every business gets a quote made to measure. The audit is free, in writing, within 48 hours. Contact: WhatsApp +57 318 981 9384 · santiago.miranda.trabajo@gmail.com.",
    pages: {
      home: "Home: the chores he takes off your hands, the trades he works with, the four pieces of the service, nine sample pages and how to ask for a quote.",
      security:
        "How every site is protected: the real headers of doxdesigns.dev itself, data, continuity, domain and privacy law.",
      privacy: "Privacy policy.",
    },
  },
};
