# Slatehouse

Independent film production studio website built with Next.js App Router, TypeScript, GSAP, Zod, Sharp, FFmpeg, Vitest, and Playwright.

## Identity & Scope

- Brand: Slatehouse (independent working demonstration identity; unrelated to commercial reference branding).
- Visual tokens: Obsidian-charcoal canvas (`#101113`), warm bone ink (`#F3F0E9`), brushed brass accent (`#D6AB72`), Space Grotesk display + Manrope body.
- Content policy: Team members, offices, partners, testimonials, client labels, and career listings are labeled demonstration records. External email sending is not configured; API routes run in documented development mode.
- Media policy: 24 free Unsplash License photographs downloaded locally, deduplicated by SHA-256, and optimized to WebP via Sharp (`research/manifests/assets.json`). Local 8.5s motion reel preview (`public/assets/videos/slatehouse-reel.mp4` and `.webm`) encoded from four authorized stills with WebVTT captions.

## Scripts

```bash
npm run dev          # Local Next.js dev server
npm run typecheck    # TypeScript strict check
npm run lint         # ESLint check
npm test             # Vitest unit tests (content integrity + form schemas)
npm run build        # Production build
npm run start        # Production server preview
npm run assets:fetch # Fetch & optimize Unsplash assets into public/assets/
npm run verify:e2e   # Playwright route, interaction, responsive, axe, and screenshot audit
```

## Key Routes

- Home variants: `/`, `/home/01`, `/home/02`, `/home/03`
- Explorer & System: `/layouts`, `/style-guide`, `/licenses`, `/changelog`
- Portfolio: `/work`, `/work/grid`, `/work/editorial`, `/work/[slug]`
- Journal: `/journal`, `/journal/grid`, `/journal/editorial`, `/journal/[slug]`, `/journal/category/[slug]`
- Company: `/about`, `/team`, `/team/[slug]`, `/services`, `/services/[slug]`, `/careers`, `/careers/[slug]`, `/contact`
- Utility: `/coming-soon`, `/protected` (non-authenticating UI demo), genuine 404 handling
