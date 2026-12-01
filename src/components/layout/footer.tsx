import { site } from "@/data/site";
import { BrandIcon, LinkedInIcon } from "@/components/ui/brand-icon";
import { Logo } from "@/components/shared/logo";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 gutter sm:flex-row sm:items-center">
        <div>
          <Logo tagline className="h-12 w-auto text-fg" />
          <p className="mt-3 text-sm text-muted">
            © {new Date().getFullYear()} {site.name} · {site.location}
          </p>
        </div>
        <div className="flex items-center gap-4 text-muted">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-fg">
            <BrandIcon name="github" className="size-5" />
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-fg">
            <LinkedInIcon className="size-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
