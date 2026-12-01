export type ProjectCategory = "E-commerce" | "Plataforma web" | "Corporativo" | "Landing + cotizador";

export type CoverKey = "dolmar" | "ligo" | "birds" | "wjl" | "monarcacore" | "arrmare" | "reichs";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  /** Ruta bajo /public. Si falta, se muestra un marcador tipográfico. */
  image?: string;
  imageAlt?: string;
  /** Ilustración representativa usada cuando no hay captura real. */
  cover?: CoverKey;
  category: ProjectCategory;
  stack: string[];
  year?: number;
  featured?: boolean;
  /** Dominio a mostrar en el marco de navegador. */
  domain?: string;
  /** El sitio incluye panel administrativo. */
  adminPanel?: boolean;
  /** Código de cliente que no puede publicarse. */
  privateCode?: boolean;
  demoUrl?: string;
  repoUrl?: string;
  /** Si existe, el proyecto tiene página propia en /projects/[slug]. */
  detail?: {
    problem: string;
    solution: string;
    architecture?: string;
  };
}

export interface TechItem {
  name: string;
  /** Clave en lib/brand-icons.ts */
  icon?: string;
}

export interface TechCategory {
  id: string;
  label: string;
  items: TechItem[];
}

export interface ExperienceItem {
  organization: string;
  role: string;
  period?: string;
  summary?: string;
  responsibilities?: string[];
  contributions?: string[];
  stack: string[];
}

export interface EducationItem {
  title: string;
  institution?: string;
  period?: string;
}

export interface Specialty {
  id: string;
  title: string;
  description: string;
  icon: "layers" | "server" | "smartphone" | "blocks" | "database" | "cloud";
  tags: string[];
}
