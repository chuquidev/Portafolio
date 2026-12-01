import type { Specialty } from "@/types";

export const specialties: Specialty[] = [
  {
    id: "fullstack",
    title: "Full Stack Development",
    description: "Aplicaciones completas, del modelo de datos a la interfaz, pensadas para mantenerse y crecer.",
    icon: "layers",
    tags: ["React", "Next.js", "Laravel"],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    description: "APIs REST y servicios con reglas de negocio claras, validación y seguridad desde el diseño.",
    icon: "server",
    tags: ["Spring Boot", "Laravel", "Django", ".NET 8"],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    description: "Apps Android e iOS multiplataforma que consumen APIs y se sienten nativas.",
    icon: "smartphone",
    tags: ["Flutter", "React Native", "Expo"],
  },
  {
    id: "architecture",
    title: "Software Architecture",
    description: "Estructuras modulares y microservicios con separación de responsabilidades.",
    icon: "blocks",
    tags: ["Microservicios", "Clean Code"],
  },
  {
    id: "database",
    title: "Database Engineering",
    description: "Modelado relacional y consultas eficientes sobre motores SQL.",
    icon: "database",
    tags: ["PostgreSQL", "MySQL", "SQL Server"],
  },
  {
    id: "devops",
    title: "Cloud & DevOps",
    description: "Despliegue en servidores propios con contenedores, proxy inverso y automatización.",
    icon: "cloud",
    tags: ["Docker", "Nginx", "DigitalOcean", "CI/CD"],
  },
];
