# Design

A modern, dense developer portfolio: light grey page, bold tight headlines, blue pill labels, rounded buttons and images, hairline structure. The layout began as a study of impeccable.style; Kelvin then chose this bolder, rounder variant.

## Colour
Neutrals with no hue and one blue, used for labels and status dots. Tokens in `src/app/globals.css` (oklch).

| Token | Light | Dark | Use |
|---|---|---|---|
| `bg` | `0.975 0 0` | `0.17 0 0` | page |
| `surface` | `1 0 0` | `0.22 0 0` | hover fill, quiet tags, toggle |
| `fg` | `0.2 0 0` | `0.95 0 0` | text, primary button |
| `muted` | `0.45 0 0` | `0.72 0 0` | secondary text |
| `line` | `0.89 0 0` | `0.3 0 0` | hairlines, borders |
| `tag` / `tag-ink` | `0.56 0.2 262` / `1 0 0` | `0.62 0.19 262` / same | blue labels, selection |
| `live` | `0.56 0.2 262` | `0.72 0.15 262` | active-nav dot, "Open to work" dot |

Dark is `.dark` on `<html>`, set from the saved choice or the system setting.

## Type
- Albert Sans only. Headlines (`.display`): weight 700, tracking -0.035em, line-height 1.04. Name up to 68px; section headings 40px; page titles 48px, ending with a full stop. Small headings: 20px semibold.
- Text: 16px, relaxed leading. Wordmark: 14px semibold, uppercase, 0.22em tracking.

## Layout
- Wide shell: `max-w-[86rem]`, 56px side padding on large screens. Bordered header and footer run full width.
- Home: portrait with blue stack callouts on the left, name and actions on the right; then Selected work as hairline-separated rows (square-cornered screenshot, then name, description and tech pills, then a GitHub link); then background and contact bands.
- Inner pages: thin display title, then `Section` bands (16rem heading column, content right), 28px vertical padding.
- Rounded: portraits 24px, buttons and labels fully round; project screenshots are square-cornered. Lists are hairline rows.

## Components
- `.tag`: blue pill label for tech and callouts. `.tag-quiet`: neutral outlined variant for the long Projects list.
- `.btn-primary`: solid `fg` pill with an arrow that nudges right on hover. `.btn`: text button with a `surface` hover.
- `.link`: 1px underline in `line`, turning `fg` on hover.
- Portraits are shown in greyscale with a 1px border.

## Motion
- One entrance: page content fades up 8px over 0.5s. Off under reduced motion. Project screenshots scale 2% on hover.
