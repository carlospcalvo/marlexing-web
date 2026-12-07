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
    skip: string;
  };
  hero: {
    title: string;
    titleAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  brands: {
    label: string;
    items: string[];
  };
  about: {
    title: string;
    paragraphs: string[];
    quote: string;
    imageAlt: string;
  };
  services: {
    title: string;
    intro: string;
    items: Service[];
  };
  sectors: {
    title: string;
    items: Sector[];
  };
  contact: {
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
      privacy: string;
      errors: {
        name: string;
        email: string;
        message: string;
        captcha: string;
        network: string;
        config: string;
      };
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
      skip: "Saltar al contenido",
    },
    hero: {
      title: "Equipos y repuestos",
      titleAccent: "para la minería.",
      subtitle:
        "Comercialización, representación y soporte de equipos para minería de superficie y subterránea, y construcción civil pesada.",
      primaryCta: "Contactar",
      secondaryCta: "Ver servicios",
      imageAlt: "Equipo de minería en una galería subterránea",
    },
    brands: {
      label: "Trayectoria con marcas líderes",
      items: ["Sandvik", "Normet", "Rammer", "Movax", "Sleipner", "Euromecc"],
    },
    // TODO: confirm the founding year and the current status of each brand
    // representation before publishing a timeline or "representative" claim.
    about: {
      title: "Una empresa familiar, una nueva etapa.",
      paragraphs: [
        "Marlexing comercializa equipos y accesorios para la industria minera de superficie y subterránea, y para la construcción civil pesada.",
        "A lo largo de su trayectoria, la empresa representó marcas internacionales y acompañó operaciones en Uruguay y Argentina, desde la provisión de equipos hasta los repuestos y el soporte técnico.",
        "Hoy iniciamos una nueva etapa con el mismo enfoque: equipos confiables, respaldo técnico y una relación directa con cada cliente.",
      ],
      quote: "Acompañamos al cliente desde el inicio del proyecto.",
      imageAlt: "Operario de minería en una galería subterránea",
    },
    services: {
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
        privacy: "Usaremos sus datos únicamente para responder su consulta.",
        errors: {
          name: "Ingrese su nombre (mínimo 2 caracteres).",
          email: "Ingrese un email válido.",
          message: "Cuéntenos un poco más (mínimo 10 caracteres).",
          captcha: "La verificación venció. Vuelva a intentarlo.",
          network:
            "No pudimos enviar la consulta. Revise su conexión o escriba a info@marlexing.com.",
          config:
            "El formulario no está configurado todavía. Escriba a info@marlexing.com.",
        },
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
      skip: "Skip to content",
    },
    hero: {
      title: "Equipment and parts",
      titleAccent: "for mining.",
      subtitle:
        "Equipment sales, brand representation and support for surface and underground mining, and heavy civil construction.",
      primaryCta: "Contact us",
      secondaryCta: "Our services",
      imageAlt: "Mining equipment inside an underground tunnel",
    },
    brands: {
      label: "Experience with leading brands",
      items: ["Sandvik", "Normet", "Rammer", "Movax", "Sleipner", "Euromecc"],
    },
    about: {
      title: "A family company, a new chapter.",
      paragraphs: [
        "Marlexing supplies equipment and accessories for the surface and underground mining industry, and for heavy civil construction.",
        "Throughout its history, the company has represented international brands and supported operations in Uruguay and Argentina, from equipment supply to parts and technical support.",
        "Today we begin a new chapter with the same focus: reliable equipment, technical backing and a direct relationship with every customer.",
      ],
      quote: "We support the customer from the start of the project.",
      imageAlt: "Mining worker inside an underground tunnel",
    },
    services: {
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
          description: "Solutions for infrastructure works and earthmoving.",
        },
      ],
    },
    contact: {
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
        success:
          "Thank you. We received your inquiry and will get back to you shortly.",
        privacy: "We will only use your details to respond to your inquiry.",
        errors: {
          name: "Please enter your name (at least 2 characters).",
          email: "Please enter a valid email address.",
          message: "Please tell us a little more (at least 10 characters).",
          captcha: "The verification expired. Please try again.",
          network:
            "We couldn't send your inquiry. Check your connection or email info@marlexing.com.",
          config:
            "The form is not configured yet. Please email info@marlexing.com.",
        },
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
