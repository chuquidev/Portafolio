import type { TechCategory } from "@/types";

export const technologies: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Angular", icon: "angular" },
      { name: "Vue.js", icon: "vue" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      { name: "Laravel", icon: "laravel" },
      { name: "Spring Boot", icon: "springboot" },
      { name: "Django", icon: "django" },
      { name: ".NET 8", icon: "dotnet" },
      { name: "PHP", icon: "php" },
      { name: "Java", icon: "java" },
      { name: "Python", icon: "python" },
      { name: "APIs REST" },
      { name: "Microservicios" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    items: [
      { name: "React Native", icon: "react" },
      { name: "Flutter", icon: "flutter" },
      { name: "Expo", icon: "expo" },
      { name: "Android" },
      { name: "iOS" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "SQL Server" },
    ],
  },
  {
    id: "devops",
    label: "DevOps & Cloud",
    items: [
      { name: "Docker", icon: "docker" },
      { name: "DigitalOcean", icon: "digitalocean" },
      { name: "Nginx", icon: "nginx" },
      { name: "Linux", icon: "linux" },
      { name: "CI/CD", icon: "githubactions" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Postman", icon: "postman" },
      { name: "Figma", icon: "figma" },
    ],
  },
];
