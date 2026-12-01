import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/shared/reveal";
import { BrandIcon, LinkedInIcon } from "@/components/ui/brand-icon";
import { ContactForm } from "./contact-form";

export function Contact() {
  return (
    <Section id="contact" index="06" title="Contacto" intro="¿Construimos algo juntos?">
      <div className="grid grid-cols-1 *:min-w-0 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="text-muted leading-relaxed">
            Si tienes una idea, un sistema por construir o quieres sumar a alguien a tu equipo, escríbeme. Estoy
            abierto a colaborar en proyectos web, móviles y de backend.
          </p>
          <ul className="mt-8 space-y-4 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 hover:text-accent">
                <Mail className="size-4 text-muted" aria-hidden="true" /> {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-3 hover:text-accent">
                <Phone className="size-4 text-muted" aria-hidden="true" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-accent">
                <BrandIcon name="whatsapp" className="size-4 text-muted" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-accent">
                <LinkedInIcon className="size-4 text-muted" /> LinkedIn
              </a>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-accent">
                <BrandIcon name="github" className="size-4 text-muted" /> GitHub
              </a>
            </li>
            <li className="inline-flex items-center gap-3 text-muted">
              <MapPin className="size-4" aria-hidden="true" /> {site.location}
            </li>
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
