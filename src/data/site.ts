export const site = {
  name: "Juan Carlos Chuquipoma",
  brand: "chuquidev",
  role: "Software Developer",
  headline: "Full Stack & Mobile Developer",
  tagline:
    "Transformo ideas en soluciones digitales mediante arquitecturas escalables, experiencias intuitivas y tecnología moderna.",
  description:
    "Ingeniero de Sistemas y desarrollador Full Stack y Mobile en Chiclayo, Perú. Aplicaciones web, APIs, microservicios y apps móviles con React, Next.js, Spring Boot, Laravel, Flutter y React Native.",
  location: "Chiclayo, Perú",
  phone: "+51 969 943 657",
  phoneHref: "tel:+51969943657",
  whatsapp:
    "https://wa.me/51969943657?text=Hola%20Juan%20Carlos%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar%20sobre%20un%20proyecto.",
  email: "chuquidev@gmail.com",
  github: "https://github.com/chuquidev",
  linkedin: "https://www.linkedin.com/in/juan-carlos-chuquipoma-jimenez-1667a020b/",
  /** Archivo en /public. El botón de CV solo aparece si el archivo existe. */
  cvFile: "cv-juan-carlos-chuquipoma.pdf",
  /** Solo true si la disponibilidad está confirmada. */
  available: false,
} as const;

export const navLinks = [
  { href: "#top", label: "Inicio" },
  { href: "#about", label: "Sobre mí" },
  { href: "#experience", label: "Experiencia" },
  { href: "#stack", label: "Tecnologías" },
  { href: "#projects", label: "Proyectos" },
  { href: "#contact", label: "Contacto" },
] as const;
