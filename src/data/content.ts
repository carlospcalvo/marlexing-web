// Copy is intentionally conservative: brands are presented as part of the
// company's history, not as current official representations. Confirm every
// factual claim, contact detail and brand agreement before launch.
export type Lang = "es" | "en";

export interface Service {
  title: string;
  description: string;
}

export interface Sector {
  title: string;
  description: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface Content {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    services: string;
    contact: string;
    cta: string;
    menu: string;
    close: string;
    language: string;
    home: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    sectors: string[];
  };
  brands: {
    label: string;
    note: string;
    items: string[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    quote: string;
    caption: string;
    imageAlt: string;
    facts: Fact[];
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    items: Service[];
  };
  sectors: {
    eyebrow: string;
    title: string;
    items: Sector[];
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    emailLabel: string;
    email: string;
    locationsLabel: string;
    locations: string[];
    note: string;
    form: {
      name: string;
      company: string;
      email: string;
      phone: string;
      optional: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      privacy: string;
    };
  };
  footer: {
    tagline: string;
    navLabel: string;
    contactLabel: string;
    locationsLabel: string;
    rights: string;
    trademarks: string;
  };
}

export const content: Record<Lang, Content> = {
  es: {
    meta: {
      title: "Marlexing | Equipos y repuestos para minería",
      description:
        "Comercialización, representación y soporte de equipos para minería de superficie y subterránea, y construcción civil pesada. Uruguay y Argentina.",
    },
    nav: {
      about: "Empresa",
      services: "Servicios",
      contact: "Contacto",
      cta: "Hablemos",
      menu: "Menú",
      close: "Cerrar",
      language: "English",
      home: "Marlexing, inicio",
    },
    hero: {
      eyebrow: "Equipos · Repuestos · Representaciones",
      title: "Equipos y repuestos",
      titleAccent: "para la minería.",
      subtitle:
        "Comercialización, representación y soporte de equipos para minería de superficie y subterránea, y construcción civil pesada.",
      primaryCta: "Contactar",
      secondaryCta: "Ver servicios",
      imageAlt: "Equipo de minería en una galería subterránea",
      sectors: [
        "Minería subterránea",
        "Minería de superficie",
        "Construcción civil pesada",
      ],
    },
    brands: {
      label: "Trayectoria con marcas líderes",
      note: "Representaciones y equipos que formaron parte de nuestra historia.",
      items: ["Sandvik", "Normet", "Rammer", "Movax", "Sleipner", "Euromecc"],
    },
    // TODO: confirm the founding year and the current status of each brand
    // representation before publishing a timeline or "representative" claim.
    about: {
      eyebrow: "La empresa",
      title: "Una empresa familiar, una nueva etapa.",
      paragraphs: [
        "Marlexing comercializa equipos y accesorios para la industria minera de superficie y subterránea, y para la construcción civil pesada.",
        "A lo largo de su trayectoria, la empresa representó marcas internacionales y acompañó operaciones en Uruguay y Argentina, desde la provisión de equipos hasta los repuestos y el soporte técnico.",
        "Hoy iniciamos una nueva etapa con el mismo enfoque: equipos confiables, respaldo técnico y una relación directa con cada cliente.",
      ],
      quote: "Acompañamos al cliente desde el inicio del proyecto.",
      caption: "Operaciones subterráneas",
      imageAlt: "Operario de minería en una galería subterránea",
      facts: [
        { label: "Oficinas", value: "Montevideo · Buenos Aires" },
        { label: "Especialidad", value: "Minería y construcción" },
        { label: "Enfoque", value: "Equipos, repuestos y soporte" },
      ],
    },
    services: {
      eyebrow: "Qué hacemos",
      title: "Equipos, repuestos y representación.",
      intro:
        "Una estructura comercial y técnica para acompañar su operación, desde la elección del equipo hasta el repuesto que la mantiene en marcha.",
      items: [
        {
          title: "Equipos",
          description:
            "Equipos para minería de superficie y subterránea, y para construcción civil pesada.",
        },
        {
          title: "Representación de marcas",
          description:
            "Acercamos fabricantes internacionales al mercado local, con acompañamiento comercial y técnico.",
        },
        {
          title: "Repuestos y componentes",
          description:
            "Provisión de repuestos, accesorios y componentes para mantener la operación en marcha.",
        },
        {
          title: "Soporte técnico",
          description:
            "Puesta en marcha, capacitación de operadores, asistencia técnica in situ y remota.",
        },
      ],
    },
    sectors: {
      eyebrow: "Dónde trabajamos",
      title: "Minería y construcción civil pesada.",
      items: [
        {
          title: "Minería subterránea",
          description:
            "Equipos auxiliares, repuestos y soporte para operaciones subterráneas.",
        },
        {
          title: "Minería de superficie",
          description:
            "Equipos y componentes para perforación, carga y movimiento de material.",
        },
        {
          title: "Construcción civil pesada",
          description:
            "Soluciones para obras de infraestructura y movimiento de suelos.",
        },
      ],
    },
    // TODO: confirm that info@marlexing.com exists, who monitors it and whether
    // a phone number or street address should be published.
    contact: {
      eyebrow: "Contacto",
      title: "Hablemos de su operación.",
      intro:
        "Respondemos consultas sobre equipos, repuestos, representaciones y soporte técnico.",
      emailLabel: "Email",
      email: "info@marlexing.com",
      locationsLabel: "Presencia",
      locations: ["Montevideo, Uruguay", "Buenos Aires, Argentina"],
      note: "Respondemos consultas comerciales y técnicas. Para envíos de documentación, escríbanos por email.",
      form: {
        name: "Nombre",
        company: "Empresa",
        email: "Email",
        phone: "Teléfono",
        optional: "opcional",
        message: "Mensaje",
        messagePlaceholder:
          "Cuéntenos qué equipo, repuesto o servicio necesita.",
        submit: "Enviar consulta",
        sending: "Enviando…",
        success:
          "Gracias. Recibimos su consulta y le responderemos a la brevedad.",
        error:
          "No pudimos enviar la consulta. Intente nuevamente o escriba a info@marlexing.com.",
        privacy:
          "Usaremos sus datos únicamente para responder su consulta.",
      },
    },
    footer: {
      tagline:
        "Equipos, repuestos y representación para minería y construcción civil pesada.",
      navLabel: "Navegación",
      contactLabel: "Contacto",
      locationsLabel: "Presencia",
      rights: "© 2026 Marlexing S.A. Todos los derechos reservados.",
      trademarks:
        "Las marcas mencionadas pertenecen a sus respectivos titulares.",
    },
  },
  en: {
    meta: {
      title: "Marlexing | Mining equipment and parts",
      description:
        "Equipment sales, brand representation, parts and technical support for surface and underground mining, and heavy civil construction. Uruguay and Argentina.",
    },
    nav: {
      about: "Company",
      services: "Services",
      contact: "Contact",
      cta: "Get in touch",
      menu: "Menu",
      close: "Close",
      language: "Español",
      home: "Marlexing, home",
    },
    hero: {
      eyebrow: "Equipment · Parts · Representation",
      title: "Equipment and parts",
      titleAccent: "for mining.",
      subtitle:
        "Equipment sales, brand representation and support for surface and underground mining, and heavy civil construction.",
      primaryCta: "Contact us",
      secondaryCta: "Our services",
      imageAlt: "Mining equipment inside an underground tunnel",
      sectors: [
        "Underground mining",
        "Surface mining",
        "Heavy civil construction",
      ],
    },
    brands: {
      label: "Experience with leading brands",
      note: "Representations and equipment that are part of our history.",
      items: ["Sandvik", "Normet", "Rammer", "Movax", "Sleipner", "Euromecc"],
    },
    about: {
      eyebrow: "The company",
      title: "A family company, a new chapter.",
      paragraphs: [
        "Marlexing supplies equipment and accessories for the surface and underground mining industry, and for heavy civil construction.",
        "Throughout its history, the company has represented international brands and supported operations in Uruguay and Argentina, from equipment supply to parts and technical support.",
        "Today we begin a new chapter with the same focus: reliable equipment, technical backing and a direct relationship with every customer.",
      ],
      quote: "We support the customer from the start of the project.",
      caption: "Underground operations",
      imageAlt: "Mining worker inside an underground tunnel",
      facts: [
        { label: "Offices", value: "Montevideo · Buenos Aires" },
        { label: "Specialty", value: "Mining and construction" },
        { label: "Focus", value: "Equipment, parts and support" },
      ],
    },
    services: {
      eyebrow: "What we do",
      title: "Equipment, parts and representation.",
      intro:
        "A commercial and technical structure to support your operation, from choosing the right equipment to the part that keeps it running.",
      items: [
        {
          title: "Equipment",
          description:
            "Equipment for surface and underground mining, and heavy civil construction.",
        },
        {
          title: "Brand representation",
          description:
            "We bring international manufacturers closer to the local market, with commercial and technical support.",
        },
        {
          title: "Parts and components",
          description:
            "Supply of parts, accessories and components to keep your operation running.",
        },
        {
          title: "Technical support",
          description:
            "Commissioning, operator training, on-site and remote technical assistance.",
        },
      ],
    },
    sectors: {
      eyebrow: "Where we work",
      title: "Mining and heavy civil construction.",
      items: [
        {
          title: "Underground mining",
          description:
            "Auxiliary equipment, parts and support for underground operations.",
        },
        {
          title: "Surface mining",
          description:
            "Equipment and components for drilling, loading and material handling.",
        },
        {
          title: "Heavy civil construction",
          description:
            "Solutions for infrastructure works and earthmoving.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's talk about your operation.",
      intro:
        "We answer questions about equipment, parts, representations and technical support.",
      emailLabel: "Email",
      email: "info@marlexing.com",
      locationsLabel: "Presence",
      locations: ["Montevideo, Uruguay", "Buenos Aires, Argentina"],
      note: "We reply to commercial and technical inquiries. For document submissions, please email us.",
      form: {
        name: "Name",
        company: "Company",
        email: "Email",
        phone: "Phone",
        optional: "optional",
        message: "Message",
        messagePlaceholder:
          "Tell us which equipment, part or service you need.",
        submit: "Send inquiry",
        sending: "Sending…",
        success: "Thank you. We received your inquiry and will get back to you shortly.",
        error:
          "We couldn't send your inquiry. Please try again or email info@marlexing.com.",
        privacy: "We will only use your details to respond to your inquiry.",
      },
    },
    footer: {
      tagline:
        "Equipment, parts and representation for mining and heavy civil construction.",
      navLabel: "Navigation",
      contactLabel: "Contact",
      locationsLabel: "Presence",
      rights: "© 2026 Marlexing S.A. All rights reserved.",
      trademarks: "Brand names mentioned belong to their respective owners.",
    },
  },
};
