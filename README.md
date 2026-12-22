# kelvinabella.com

My personal portfolio. Next.js (App Router), React, TypeScript and Tailwind CSS, run with Bun.

```bash
bun install
bun dev          # http://localhost:3000
bun run build
bun run type-check
```

- Personal facts and nav: `src/content.ts`
- Blog posts: markdown files in `_posts/`
- Cheatsheets: markdown files in `_cheatsheets/`. Frontmatter `group` puts a sheet under that group on `/cheatsheets`; each `## heading` becomes one block on the sheet's own page
- Colours and type: `src/app/globals.css`, documented in `DESIGN.md`
- Google Analytics: set `NEXT_PUBLIC_GA_ID` to a GA4 measurement ID (`G-…`); nothing loads without it.
- Design context for [impeccable](https://github.com/pbakaus/impeccable): `PRODUCT.md`, `DESIGN.md`
