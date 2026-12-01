import { site } from "@/data/site";
import { siteUrl } from "@/lib/seo";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: site.name,
        alternateName: site.brand,
        jobTitle: `${site.role} · ${site.headline}`,
        url: siteUrl,
        email: `mailto:${site.email}`,
        telephone: "+51969943657",
        address: { "@type": "PostalAddress", addressLocality: "Chiclayo", addressCountry: "PE" },
        sameAs: [site.github, site.linkedin],
        knowsAbout: ["Full Stack Development", "React", "Next.js", "Spring Boot", "Laravel", "React Native", "PostgreSQL"],
      },
      { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: `${site.name} · ${site.brand}`, inLanguage: "es-PE", publisher: { "@id": `${siteUrl}/#person` } },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
