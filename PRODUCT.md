# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Confirmed by Kelvin: all three audiences — recruiters and hiring managers evaluating him for a role, prospective freelance clients, and fellow developers. All arrive from a link (GitHub, LinkedIn, a CV) and skim to answer: who is this, what does he build, how do I reach him.

## Product Purpose
Kelvin Abella's personal portfolio at kelvinabella.com. It introduces him, shows his projects, hosts a small blog and his cheatsheets, and gives ways to contact him. Success is a visitor opening a project or getting in touch.

## Capabilities and Constraints
- Routes: home, about, projects (pulled from the GitHub API, non-fork repos, newest first), blog (markdown files in `_posts/`), cheatsheets (markdown files in `_cheatsheets/`, grouped by topic, one page per sheet), contact.
- Kelvin is not open to work (`openToWork: false` in `src/content.ts`, confirmed 2026-12-22).
- Light and dark themes with a manual toggle.
- Google Analytics is kept; the old Universal Analytics ID is dead and a GA4 measurement ID is still to be supplied.
- Removed in the 2026 rebuild: Sentry, PWA service worker, AMA placeholder page.
- Personal facts come from Kelvin's GitHub profile README and live in `src/content.ts`; the nickname "Kelvs" and the LinkedIn URL carry over from the old site. Do not invent others.

## Brand Commitments
- Name "Kelvin Abella", nickname "Kelvs" (the old wordmark read KELVS).
- Voice in the existing copy: first person, plain, friendly.

## Evidence on Hand
- Project screenshots: `public/images/projects/*.png` (2020).
- Portrait: `public/images/kelvs.jpg` (formal ID-style photo).
- One blog post: `_posts/hello-world.md`.
- Live GitHub repo list. No testimonials, metrics or case studies exist; do not fabricate any.

## Product Principles
- Facts come from Kelvin; nothing about his career is invented.
- The work and the way to reach him are findable within seconds.
- One place to edit personal content.
