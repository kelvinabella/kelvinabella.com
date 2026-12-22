---
title: "Rebuilding this site, six years on"
excerpt: "The 2020 version ran on the Pages Router, styled-components and Yarn. Here is what replaced each piece, and what I deleted."
coverImage: "/assets/blog/rebuilding-this-site/cover.png"
date: "2026-12-20T09:00:00.000Z"
tags: next.js, tailwind, bun
---

## Where it started

The last real change to this site was in 2020. It was a Next.js Pages Router app styled with styled-components, installed with Yarn, with Jest snapshot tests, a service worker, and an early version of Sentry wired in by hand.

It still built, but almost every dependency was several major versions behind.

## What replaced what

| 2020 | Now |
|---|---|
| Yarn | Bun |
| Next.js Pages Router | Next.js 16 App Router |
| React 16 | React 19 |
| styled-components | Tailwind CSS 4 |
| `getStaticProps` | async Server Components |
| remark + remark-html | marked |
| timeago.js | `Intl.DateTimeFormat` |

Most pages are Server Components. Only the header (it needs the current path) and the theme toggle ship JavaScript of their own.

## What I deleted

- The service worker and PWA setup. A portfolio does not need to work offline.
- The loading animation that played before the page appeared.
- The snapshot tests. They tested the styled-components output, which no longer exists.
- A "coming soon" page that had been coming soon for six years.

## Where content lives

Everything about me sits in one file, `src/content.ts`. Blog posts are markdown files in `_posts/`, and cheatsheets are markdown files in `_cheatsheets/`, where each `##` heading becomes one block on the page.

The projects page reads my public repositories from the GitHub API and refreshes hourly, so I never update it by hand.

## The design

I went through several directions before settling on this one. The work was done with Claude Code, using the impeccable design skill to deal out options and check the results.

The rule I kept: one typeface, neutral greys, and a single blue for labels.
