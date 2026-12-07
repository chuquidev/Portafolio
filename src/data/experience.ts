import type { EducationItem, ExperienceItem } from "@/types";

/** Fuente: CV actualizado. Los campos opcionales vacíos no se muestran. */
export const experience: ExperienceItem[] = [
  {
    organization: "ADyL Consulting",
    role: "Desarrollador móvil",
    period: "Oct 2026 – Dic 2026",
    responsibilities: [
      "Desarrollo móvil de una aplicación en producción (Android, iOS y Huawei): creación de nuevos componentes e interfaces, en un equipo ágil con entregas por sprints.",
      "Desarrollo full stack con Flutter, Node.js y Angular: nuevos componentes, interfaces y funcionalidades para el módulo de agentes de seguridad de una plataforma.",
    ],
    stack: ["Flutter", "Node.js", "Angular"],
  },
  {
    organization: "Monarca Technology S.A.C.",
    role: "Desarrollador Full Stack",
    period: "Ene 2026 – Ago 2026",
    responsibilities: [
      "Desarrollo de plataformas e-commerce y landing pages con Angular, Spring Boot y PostgreSQL, integrando funcionalidades para la gestión de ventas y servicios de delivery.",
      "Desarrollo de un sistema administrativo de delivery y una PWA para motorizados: gestión de empresas, solicitudes, pedidos, asignaciones y entregas.",
      "Desarrollo e implementación de microservicios con Java y Spring Boot: APIs REST seguras con autenticación JWT, comunicación entre servicios con OpenFeign y WebClient, servicios con Eureka Server y enrutamiento centralizado con Spring Cloud Gateway, con persistencia en PostgreSQL.",
    ],
    stack: ["Java", "Spring Boot", "Angular", "PostgreSQL", "JWT", "Spring Cloud Gateway"],
  },
  {
    organization: "Incanatoapps Soluciones Tecnológicas E.I.R.L.",
    role: "Analista Programador",
    period: "Ago 2025 – Dic 2025",
    responsibilities: [
      "Desarrollo de sistemas web a medida para la gestión empresarial: un sistema de gestión de pagos para una urbanización, construido con Laravel y Vue.",
      "Sistema de mantenimiento de flotas, desarrollado con Django, Vue y PostgreSQL.",
    ],
    stack: ["Laravel", "Vue.js", "Django", "PostgreSQL"],
  },
];

export const education: EducationItem[] = [
  { title: "Ingeniero de Sistemas", institution: "Universidad Señor de Sipán" },
  { title: "Inglés · formación bajo el estándar TOEIC, nivel Intermedio 3" },
  { title: "Get Connected · Cisco Networking Academy", period: "2021" },
];
