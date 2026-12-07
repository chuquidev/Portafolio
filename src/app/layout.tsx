import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { site } from "@/data/site";
import { getCvUrl } from "@/lib/cv";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

const title = `${site.name} · ${site.role} | ${site.headline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: `${site.name} · ${site.brand}`,
  authors: [{ name: site.name, url: siteUrl }],
  keywords: ["Software Developer", "Full Stack Developer", "Mobile Developer", "React Developer", "Next.js Developer", "Backend Developer", "Ingeniero de Sistemas", "Chiclayo"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "es_PE", url: siteUrl, siteName: site.name, title, description: site.description },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const cvUrl = getCvUrl();
  return (
    <html lang="es" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <ThemeProvider>
          <a href="#main" className="sr-only z-[60] rounded bg-accent px-3 py-2 text-accent-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
            Saltar al contenido
          </a>
          <ScrollProgress />
          <Navbar cvUrl={cvUrl} />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
