# Functional Verification Report

Executed against production preview server (`http://127.0.0.1:3000`, Next.js 16.5.3 Turbopack build).

## Automated Unit Tests (`vitest run`)

- `tests/unit/content.test.ts`: 4/4 passed (unique slugs/IDs, valid category/author links, existing local image files).
- `tests/unit/schemas.test.ts`: 4/4 passed (inquiry, newsletter, and career application Zod validation).
- Total: 8/8 passed.

## Static Code Quality

- `npm run typecheck` (`tsc --noEmit`): 0 errors.
- `npm run lint` (`eslint .`): 0 errors, 0 warnings.
- Em/en dash check across `src/`: 0 matches.
- Native `<select>` check across `src/`: 0 matches.

## Playwright Browser E2E (`scripts/testing/verify-app.mjs`)

- Routes returning HTTP 200 with 1 `<h1>` and 0 broken images: 27/27.
- Unknown route HTTP 404 check (`/this-route-does-not-exist`): passed (HTTP 404).
- Expanded navigation drawer open + Escape close: passed.
- Showreel video modal open + Escape close: passed.
- Portfolio category filter (`/work`, Documentary): passed (`before=6, after=2`).
- Office carousel tab switch (London) + FAQ accordion expand (`/about`): passed.
- Contact form custom ARIA combobox/listbox selection + validation + dev-mode POST (`/api/inquiry`): passed.
- Reduced-motion reveal visibility check (`prefers-reduced-motion: reduce`): passed.
- Responsive horizontal overflow across 320, 390, 768, 1024, 1440, 1920px on `/`, `/work`, `/contact`, `/about`, `/style-guide`: 0 overflows.
- Console errors: 0 on valid routes (2 expected 404 resource logs strictly on `/this-route-does-not-exist`).
