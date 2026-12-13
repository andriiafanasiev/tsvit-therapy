# Tsvit

Demo website for a fictional psychotherapy practice in Lviv. English by default with a Ukrainian switch.

**Live:** https://andriiafanasiev.github.io/tsvit-therapy/

## Features

- Calm light design with floating cards and soft motion
- Request cards that feed a two-question therapist matcher
- Therapist profiles with topics, formats and prices; any profile preselects the booking form
- One-minute box-breathing exercise
- FAQ accordion, booking form with real Ukrainian crisis lines (112, Lifeline Ukraine 7333)
- EN / UA language switch (`?lang=uk` also works)

## Stack

Vite, Tailwind CSS v4, GSAP (ScrollTrigger, SplitText), Lenis. Photos from Unsplash.

```bash
npm install
npm run dev
npm run build
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

This is a portfolio demo: the practice, the therapists and the prices are fictional, and the forms send nothing. The crisis lines are real public services.
