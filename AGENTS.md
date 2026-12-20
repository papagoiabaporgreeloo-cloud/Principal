# AGENTS.md

## Project

A single-page legal centre for **Ágora**, a 16+ app that combines culture, social media, journalism and e-commerce. It is built on TanStack Start (React 19, Tailwind CSS 4, shadcn/ui) and deployed on Netlify. There is no backend, database or auth.

## Key files

- `src/content/policies.ts` — **all legal copy**: constants (app name, company, emails, version, minimum age) and a `sections` array of typed blocks (`p`, `h`, `list`, `note`). Edit the text here, not in the components.
- `src/routes/index.tsx` — the page: masthead, hero with the 16+ age stamp, four product pillars, a sticky table of contents (desktop) or chip nav (mobile) that highlights the active section using an IntersectionObserver, and the rendered sections.
- `src/routes/__root.tsx` — `<head>` metadata and Google Fonts (Fraunces for headings, Instrument Sans for body text).
- `src/styles.css` — warm "paper and ink" theme variables, grain texture, `rise` entrance animation, print styles (`.no-print`).

## Conventions

- Use theme classes (`bg-primary`, `text-muted-foreground`) rather than raw colours.
- To add a policy section, append an object to `sections`. The table of contents and numbering update automatically.
- Text contains bracketed placeholders that the operator must fill in. Keep them visible rather than inventing legal entities.
- The minimum age is `MIN_AGE` (16). Seller and adult-content rules deliberately require 18+.
