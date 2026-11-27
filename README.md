# Tsvit · psychotherapy center website

Two-page website for a fictional psychotherapy center in Lviv. Built mobile first as a portfolio piece for small-business sites.

**Live:** https://andriiafanasiev.github.io/tsvit-therapy/

## Pages

- **Home** (`index.html`): hero, therapist matcher, breathing exercise, how therapy works, team preview, prices, FAQ, booking
- **Therapists** (`team.html`): filterable list with profile dialogs and deep links (`team.html#olena`)

## Highlights

- Therapist matcher: pick the topics that bother you and see who works with them, then book with the therapist pre-selected
- Guided 4-4-6 breathing exercise with a progress ring
- Hero frame that opens to full bleed while scrolling, stacked sticky cards for the process
- Filters by approach, format and topic, profile in a native `<dialog>` (bottom sheet on phones)
- Animated accordion FAQ, crisis line block next to the booking form
- Smooth scrolling (Lenis), heading reveals and scroll-scrubbed text (GSAP + SplitText), `prefers-reduced-motion` respected

## Stack

Vite (multi-page), Tailwind CSS v4, GSAP, Lenis, vanilla JS modules. Font: Commissioner. Photos: Unsplash.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` outputs a static site to `dist/`. Every push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.

## Notes

The center, therapists and prices are made up. The crisis line number (Lifeline Ukraine, 7333) is real. Forms do not send data anywhere. Content is in Ukrainian.
