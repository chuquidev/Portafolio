import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Specialties } from "@/components/sections/specialties";
import { Stack } from "@/components/sections/stack";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { JsonLd } from "@/components/shared/json-ld";

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <Hero />
      <TechMarquee />
      <About />
      <Specialties />
      <Experience />
      <Stack />
      <Projects />
      <Contact />
    </>
  );
}
