import type { Project } from "@/types";

/**
 * Sitios en producción, cada uno con su panel administrativo.
 * Agregar uno = un objeto más. `image` ausente muestra un marco con la marca;
 * `detail` (problema/solución) habilita la página propia /projects/[slug].
 */
export const projects: Project[] = [
  {
    slug: "dolmar-bikes",
    image: "/projects/dolmar-bikes.webp",
    imageAlt: "Portada de Dolmar Bike con el catálogo de bicicletas y la barra de búsqueda",
    cover: "dolmar",
    title: "Dolmar Bikes",
    domain: "dolmarbike.com",
    summary:
      "La vitrina digital de una bicicletería de Chiclayo con venta por mayor y por menor. Catálogo con guía de tallas y preguntas frecuentes, y un panel administrativo para que el equipo cargue productos —con código, stock y precio— uno a uno o de golpe con un Excel.",
    category: "E-commerce",
    stack: ["Laravel", "Vue.js", "PostgreSQL", "Nginx", "DigitalOcean"],
    adminPanel: true,
    featured: true,
    privateCode: true,
    demoUrl: "https://dolmarbike.com",
  },
  {
    slug: "ligo-bikes",
    image: "/projects/ligo-bikes.webp",
    imageAlt: "Portada de Ligo Bikes con la campaña Black Week de bicicletas, patines y autos a batería",
    cover: "ligo",
    title: "Ligo Bikes",
    domain: "ligobikes.com",
    summary:
      "El mismo motor de Dolmar con otra identidad: una segunda tienda de bicicletas, repuestos y accesorios para consultar precios y disponibilidad. Un código base, varios clientes: cada sitio con su marca, su dominio y su panel, sobre contenedores Docker detrás de Nginx.",
    category: "E-commerce",
    stack: ["Laravel", "Vue.js", "PostgreSQL", "Docker", "Nginx"],
    adminPanel: true,
    featured: true,
    privateCode: true,
    demoUrl: "https://ligobikes.com",
  },
  {
    slug: "birds",
    image: "/projects/birds.webp",
    imageAlt: "Portada de Birds Florería con el catálogo de rosas y el botón de pedir por WhatsApp",
    cover: "birds",
    title: "Birds Perú",
    domain: "carta.birds.pe",
    summary:
      "Carta digital y sistema de pedidos de una florería de Chiclayo especializada en flores naturales y preservadas. El catálogo se comparte con un enlace y el equipo gestiona productos y pedidos desde su panel administrativo, en producción sobre un VPS propio.",
    category: "E-commerce",
    stack: ["DigitalOcean", "Nginx"],
    adminPanel: true,
    privateCode: true,
    demoUrl: "https://carta.birds.pe",
  },
  {
    slug: "wjl",
    image: "/projects/wjl.webp",
    imageAlt: "Portada de Turismo WJL: transporte de pasajeros y encomiendas entre Huarmaca, Olmos, Chiclayo y Lima",
    cover: "wjl",
    title: "WJL · Uniendo Familias",
    domain: "turismowjl.com",
    summary:
      "Presencia web de una empresa de transporte interprovincial de pasajeros, giros y encomiendas, con salidas diarias entre Huarmaca, Olmos, Chiclayo y Lima. Un sitio público claro con rutas y horarios, y un panel administrativo para operar el servicio.",
    category: "Plataforma web",
    stack: ["Vue 3", "Vite", "DigitalOcean", "Nginx"],
    adminPanel: true,
    privateCode: true,
    demoUrl: "https://turismowjl.com",
  },
  {
    slug: "monarcacore",
    image: "/projects/monarcacore.webp",
    imageAlt: "Portada de Monarca Core, software a medida que escala contigo",
    cover: "monarcacore",
    title: "Monarcacore",
    domain: "monarcacore.com",
    summary:
      "La casa de software a medida de ARRMARE GROUP en Chiclayo: «Software que transforma negocios». El sitio presenta su stack —Laravel, Django, Spring Boot, React, Vue y Angular— y se administra desde su propio panel.",
    category: "Corporativo",
    stack: ["DigitalOcean", "Nginx"],
    adminPanel: true,
    privateCode: true,
    demoUrl: "https://monarcacore.com",
  },
  {
    slug: "arrmare-group",
    image: "/projects/arrmare-group.webp",
    imageAlt: "Portada de ARRMARE Group, holding empresarial peruano",
    cover: "arrmare",
    title: "ARRMARE GROUP",
    domain: "arrmaregroup.com",
    summary:
      "Sitio institucional de un holding peruano que reúne empresas de floricultura, tecnología, imprenta, rosas, salud y consultoría bajo el lema «Orden que Trasciende». Es la puerta de entrada al grupo, hecha en React y con panel administrativo.",
    category: "Corporativo",
    stack: ["React", "DigitalOcean", "Nginx"],
    adminPanel: true,
    privateCode: true,
    demoUrl: "https://arrmaregroup.com",
  },
  {
    slug: "reichs-branding-lab",
    image: "/projects/reichs-branding-lab.webp",
    imageAlt: "Portada de Reichs Branding Lab, imprenta y piezas gráficas",
    cover: "reichs",
    title: "Reichs Branding Lab",
    domain: "reichs.arrmaregroup.com",
    summary:
      "Landing editorial para una imprenta y estudio creativo, en azul marino, marfil y dorado. Seis líneas de servicio, portafolio y un cotizador que arma el mensaje del cliente y lo envía directo a WhatsApp. Con panel administrativo.",
    category: "Landing + cotizador",
    stack: ["React", "Nginx", "DigitalOcean"],
    adminPanel: true,
    privateCode: true,
    demoUrl: "https://reichs.arrmaregroup.com",
  },
];

export const projectsWithDetail = projects.filter((p) => p.detail);
