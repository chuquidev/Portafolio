import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/shared/reveal";
import { CodeWindow } from "./code-window";

const focus = [
  ["Full Stack", "Del modelo de datos a la interfaz, con criterio en cada capa."],
  ["Aplicaciones móviles", "Apps multiplataforma que consumen APIs reales."],
  ["Arquitectura", "Estructuras modulares y fáciles de mantener."],
  ["Integración de servicios", "APIs, pagos, correo y servicios externos conectados con cuidado."],
  ["Soluciones empresariales", "Sistemas administrativos y de gestión comercial."],
  ["Resolución de problemas", "Entender el problema antes de elegir la herramienta."],
] as const;

export function About() {
  return (
    <Section id="about" index="01" title="Sobre mí" intro="Ingeniero de Sistemas que construye software de punta a punta.">
      <div className="grid grid-cols-1 *:min-w-0 gap-12 sm:grid-cols-12">
        <Reveal className="space-y-5 text-muted leading-relaxed sm:col-span-6 sm:col-start-4">
          <p>
            Soy Ingeniero de Sistemas y desarrollador de software con orientación Full Stack y Mobile. Me interesa
            que lo que construyo resuelva un problema concreto y siga siendo claro de mantener meses después.
          </p>
          <p>
            Trabajo con React, Angular y Vue en el frontend; Laravel, Spring Boot, Django y .NET en el backend; y
            Flutter o React Native para móvil. Despliego en servidores propios con Docker y Nginx.
          </p>
        </Reveal>
        <Reveal delay={0.05} className="sm:col-span-9 sm:col-start-4">
          <CodeWindow />
        </Reveal>
        <Reveal delay={0.1} className="sm:col-span-9 sm:col-start-4">
          <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {focus.map(([title, text]) => (
              <li key={title} className="bg-bg p-5">
                <h3 className="text-sm font-medium">{title}</h3>
                <p className="mt-1.5 text-sm text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
