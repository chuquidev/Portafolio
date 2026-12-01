# Portafolio · Juan Carlos Chuquipoma (chuquidev)

Next.js 16 (App Router) · React 19 · TypeScript estricto · Tailwind CSS 4 · Motion · Lucide.

```bash
npm install
cp .env.example .env.local   # ajusta NEXT_PUBLIC_SITE_URL y FORMSPREE_ENDPOINT
npm run dev                  # http://localhost:3000
npm run build && npm start   # producción
npm run lint && npm run typecheck
```

## Dónde editar contenido
- `src/data/site.ts` — nombre, enlaces, correo, disponibilidad (`available`), nombre del CV.
- `src/data/projects.ts` — proyectos (agrega `image`, `demoUrl`, `repoUrl` y `detail` con datos reales).
- `src/data/experience.ts` — experiencia y formación (solo datos confirmados).
- `src/data/technologies.ts` y `src/data/specialties.ts`.
- CV: coloca `public/cv-juan-carlos-chuquipoma.pdf` y el botón aparece solo.

La versión anterior en Angular quedó respaldada en `_angular-legacy/`.
