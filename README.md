# Tsvit

One-page website concept for a psychotherapy practice in Lviv. Ukrainian copy, built mobile first.

**Live:** https://andriiafanasiev.github.io/tsvit-therapy/

## How it is built

The page follows the [taste-skill](https://github.com/leonxlnx/taste-skill) design system (MIT): every section is exactly one or two screens tall, every block sits on one 12-column grid with equal edges, and motion is limited to three layers:

1. the hero enters once on load,
2. one scroll moment: pinned-chapters (the first steps hold on screen while each step opens),
3. hover and press feedback on every link, button and linked photo.

Nothing fades in on scroll, there is no smooth-scroll library and no parallax. With reduced motion the page is static.

Sections: a framed photo hero, a hover list of requests that swaps the room photo, the first-session steps, an open FAQ with crisis lines, a booking form.

The crisis lines in the FAQ and footer (112 and Lifeline Ukraine 7333) are real public services and stay on any version of the site.

## Stack

Plain HTML and CSS with the kit's own scripts, no build step. The files in `assets/` are the taste-skill kit, copied unchanged; `page.css` holds the few rules specific to this page. Type: Onest from Google Fonts. Photos: Unsplash.

```
index.html     the page
page.css       page-specific rules
assets/        taste-skill kit (system, motion, layout, moments)
favicon.svg
```

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Notes

This is a concept: prices and opening hours are placeholders marked with `data-assumed` in the markup, the booking form sends to a `.example` address, and the photographs stand in for the client's own.
