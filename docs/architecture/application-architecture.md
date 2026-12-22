# Application Architecture

Slatehouse uses Next.js App Router with TypeScript and a typed local content layer (`src/content/data.ts` accessed through `src/lib/content.ts`).

## Layers

- `src/app/`: Route segments, dynamic `generateStaticParams`, metadata, `sitemap.ts`, `robots.ts`, `not-found.tsx`, and development-mode API routes (`/api/inquiry`, `/api/newsletter`, `/api/careers`).
- `src/sections/`: Page-level compositions shared across route aliases (such as `HomeV1View`).
- `src/components/`: Reusable UI, motion, navigation, feedback, portfolio, journal, services, team, and form components.
- `src/styles/`: Single source of truth tokens (`tokens.css`), mobile-first globals (`globals.css`), and component styles (`components.css`).
- `src/types/`: Strict TypeScript domain interfaces.
- `src/lib/`: Zod validation schemas, content selectors, and pure formatting helpers.
- `tokens/design-tokens.json`: Machine-readable mirror of semantic CSS variables.

## CMS Abstraction

All presentation components consume data through `src/lib/content.ts` helpers (`getPublishedProjects`, `getProjectBySlug`, `getPublishedArticles`, `getServiceBySlug`, etc.), allowing a future headless CMS swap without rewriting UI templates.
