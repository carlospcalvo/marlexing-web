// Copy is intentionally conservative. Team contacts and the Robit logo were
// supplied by the company. Confirm representation wording and roles before launch.
export type Lang = "es" | "en";

export interface Service {
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  phone: string;
  phoneHref: string;
  email: string;
}

export interface Content {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    services: string;
    team: string;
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
  heritage: {
    statement: string;
  };
  about: {
    title: string;
    paragraphs: string[];
    quote: string;
    imageAlt: string;
  };
  services: {
    title: string;
    items: Service[];
  };
  accessories: {
    title: string;
    lead: string;
    body: string;
    benefits: string[];
    brandAlt: string;
  };
  team: {
    title: string;
    members: TeamMember[];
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
    navLabel: string;
    contactLabel: string;
    locationsLabel: string;
    rights: string;
  };
}

const team = {
  email: {
    gabriel: "gabrielpaganini@marlexing.com",
    nonny: "nonnyrizzi@marlexing.com",
    billy: "billyzeballos@marlexing.com",
    marcela: "marcelacalvo@marlexing.com",
  },
  phone: {
    gabriel: { display: "+54 9 11 3036-2673", href: "+5491130362673" },
    nonny: { display: "+54 9 11 4035-3790", href: "+5491140353790" },
    billy: { display: "+54 9 2966 508434", href: "+5492966508434" },
    marcela: { display: "+54 9 11 3786-9331", href: "+5491137869331" },
  },
};

export const content: Record<Lang, Content> = {
  es: {
    meta: {
      title: "Marlexing | Productos y accesorios para minería",
      description:
        "Comercialización y representación de productos y accesorios para minería de superficie y subterránea, y construcción civil pesada. Uruguay y Argentina.",
    },
    nav: {
      about: "Empresa",
      services: "Servicios",
      team: "Equipo",
      contact: "Contacto",
      cta: "Hablemos",
      menu: "Menú",
      close: "Cerrar",
      language: "English",
      home: "Marlexing, inicio",
      skip: "Saltar al contenido",
    },
    hero: {
      title: "Productos y accesorios",
      titleAccent: "para la minería.",
      subtitle:
        "Comercialización y representación de productos y accesorios para minería de superficie y subterránea, y construcción civil pesada.",
      primaryCta: "Contactar",
      secondaryCta: "Ver servicios",
      imageAlt: "Equipo de minería en una galería subterránea",
    },
    heritage: {
      statement:
        "Una trayectoria forjada a través de la comercialización de marcas líderes en el mercado.",
    },
    about: {
      title: "Una empresa familiar, una nueva etapa.",
      paragraphs: [
        "Marlexing comercializa productos y accesorios para la industria minera de superficie y subterránea, y para la construcción civil pesada.",
        "A lo largo de su trayectoria, la empresa representó marcas internacionales y acompañó operaciones en Uruguay y Argentina, desde la provisión de equipos hasta los repuestos y el soporte técnico.",
        "Hoy iniciamos una nueva etapa con el mismo enfoque: productos confiables, respaldo profesional y técnico y una relación directa con cada cliente.",
      ],
      quote: "Acompañamos al cliente desde el inicio del proyecto.",
      imageAlt: "Operario de minería en una galería subterránea",
    },
    services: {
      title: "Representación y repuestos.",
      items: [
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
      ],
    },
    accessories: {
      title: "Accesorios de perforación que marcan la diferencia",
      lead: "Tecnología + calidad · Resistencia + alto rendimiento",
      body: "Consumibles que hacen posible el mejor resultado de perforación.",
      benefits: ["Más rendimiento", "Más metros", "Mayor eficiencia"],
      brandAlt: "Robit",
    },
    team: {
      title: "Equipo",
      members: [
        {
          name: "Gabriel Paganini",
          role: "Ing. de Minas QP, Ingeniería de Proyectos Mineros",
          phone: team.phone.gabriel.display,
          phoneHref: team.phone.gabriel.href,
          email: team.email.gabriel,
        },
        {
          name: "Nonny Rizzi",
          role: "Área Comercial y Comunicación, impulsora de este proyecto",
          phone: team.phone.nonny.display,
          phoneHref: team.phone.nonny.href,
          email: team.email.nonny,
        },
        {
          name: "Billy Zeballos",
          role: "Especialista en Perforación y Operación en Mina, Instructor",
          phone: team.phone.billy.display,
          phoneHref: team.phone.billy.href,
          email: team.email.billy,
        },
        {
          name: "Marcela Calvo",
          role: "Gestión y Logística",
          phone: team.phone.marcela.display,
          phoneHref: team.phone.marcela.href,
          email: team.email.marcela,
        },
      ],
    },
    contact: {
      title: "Hablemos de su operación.",
      intro:
        "Respondemos consultas sobre productos, accesorios, repuestos y representaciones.",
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
          "Cuéntenos qué producto, repuesto o accesorio necesita.",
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
      navLabel: "Navegación",
      contactLabel: "Contacto",
      locationsLabel: "Presencia",
      rights: "© 2026 Marlexing. Todos los derechos reservados.",
    },
  },
  en: {
    meta: {
      title: "Marlexing | Mining products and accessories",
      description:
        "Sales and representation of products and accessories for surface and underground mining, and heavy civil construction. Uruguay and Argentina.",
    },
    nav: {
      about: "Company",
      services: "Services",
      team: "Team",
      contact: "Contact",
      cta: "Get in touch",
      menu: "Menu",
      close: "Close",
      language: "Español",
      home: "Marlexing, home",
      skip: "Skip to content",
    },
    hero: {
      title: "Products and accessories",
      titleAccent: "for mining.",
      subtitle:
        "Sales and representation of products and accessories for surface and underground mining, and heavy civil construction.",
      primaryCta: "Contact us",
      secondaryCta: "Our services",
      imageAlt: "Mining equipment inside an underground tunnel",
    },
    heritage: {
      statement:
        "A track record built by bringing leading brands to the market.",
    },
    about: {
      title: "A family company, a new chapter.",
      paragraphs: [
        "Marlexing supplies products and accessories for the surface and underground mining industry, and for heavy civil construction.",
        "Throughout its history, the company has represented international brands and supported operations in Uruguay and Argentina, from equipment supply to parts and technical support.",
        "Today we begin a new chapter with the same focus: reliable products, professional and technical backing, and a direct relationship with every customer.",
      ],
      quote: "We support the customer from the start of the project.",
      imageAlt: "Mining worker inside an underground tunnel",
    },
    services: {
      title: "Representation and parts.",
      items: [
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
      ],
    },
    accessories: {
      title: "Drilling accessories that make the difference",
      lead: "Technology + quality · Durability + high performance",
      body: "Consumables that make the best drilling results possible.",
      benefits: ["More performance", "More meters", "Greater efficiency"],
      brandAlt: "Robit",
    },
    team: {
      title: "Team",
      members: [
        {
          name: "Gabriel Paganini",
          role: "Mining Engineer QP, Mining Project Engineering",
          phone: team.phone.gabriel.display,
          phoneHref: team.phone.gabriel.href,
          email: team.email.gabriel,
        },
        {
          name: "Nonny Rizzi",
          role: "Commercial and Communications, project promoter",
          phone: team.phone.nonny.display,
          phoneHref: team.phone.nonny.href,
          email: team.email.nonny,
        },
        {
          name: "Billy Zeballos",
          role: "Drilling and Mine Operations Specialist, Instructor",
          phone: team.phone.billy.display,
          phoneHref: team.phone.billy.href,
          email: team.email.billy,
        },
        {
          name: "Marcela Calvo",
          role: "Management and Logistics",
          phone: team.phone.marcela.display,
          phoneHref: team.phone.marcela.href,
          email: team.email.marcela,
        },
      ],
    },
    contact: {
      title: "Let's talk about your operation.",
      intro:
        "We answer questions about products, accessories, parts and representation.",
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
          "Tell us which product, part or accessory you need.",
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
      navLabel: "Navigation",
      contactLabel: "Contact",
      locationsLabel: "Presence",
      rights: "© 2026 Marlexing. All rights reserved.",
    },
  },
};
