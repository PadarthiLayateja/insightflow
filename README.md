# InsightFlow — Landing Page

A premium landing page for **InsightFlow**, a fictional AI-powered data
analytics product. Built with React, Vite, and Tailwind CSS. No backend —
all data shown is clearly-labeled sample data.

## Project structure

```
insightflow/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # sticky nav, mobile menu, dark mode toggle
│   │   ├── Hero.jsx             # headline + CTAs + dashboard entrance
│   │   ├── FlowLine.jsx         # signature SVG (noisy → smooth line)
│   │   ├── DashboardMock.jsx    # KPI cards + charts (used in Hero)
│   │   ├── ProductShowcase.jsx  # before/after data-cleaning demo
│   │   ├── Features.jsx         # 4-feature grid
│   │   ├── HowItWorks.jsx       # 3-step process
│   │   ├── AIInsights.jsx       # chat-style AI demo with typing effect
│   │   ├── Pricing.jsx          # 3-tier pricing
│   │   ├── CTASection.jsx       # closing CTA
│   │   ├── Footer.jsx
│   │   └── EasterEgg.jsx        # Konami code toast (↑↑↓↓←→←→ba)
│   ├── hooks/
│   │   ├── useDarkMode.js
│   │   └── useKonamiCode.js
│   ├── data/
│   │   └── mockData.js          # all sample figures, in one place
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
└── package.json
```

## Run locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Build

```bash
npm run build
```

Outputs static assets to `dist/`. Verified with `npm run preview` at both
390px and 1440px viewport widths.

## Deploy to Vercel

**Option A — CLI**
```bash
npm i -g vercel
vercel
```
Accept the defaults (Vercel auto-detects Vite). Framework preset: **Vite**,
build command `npm run build`, output directory `dist`.

**Option B — Git integration**
1. Push this repo to GitHub.
2. Import it at vercel.com/new.
3. Vercel auto-detects the Vite framework preset — no config needed.
4. Deploy.

## Design & technical decisions (for the follow-up interview)

See `DECISIONS.md` for the 1-page summary. In short:

- **Visual direction**: cool off-white base, electric-cobalt primary,
  mint-teal accent, Space Grotesk/Inter/JetBrains Mono type stack —
  deliberately avoided the generic cream+terracotta and near-black+neon
  "AI landing page" defaults.
- **Signature element**: the `FlowLine` component — one SVG path that
  visibly resolves from a jagged line into a smooth curve, literalizing the
  product's "messy data → decisions" pitch instead of a decorative gradient.
- **Honesty constraint**: no fabricated testimonials, logos, or user counts
  anywhere. All dashboard/KPI numbers live in one file (`mockData.js`) and
  are labeled "sample dataset" in the UI itself, not just in a footnote.
- **State/animation**: dark mode uses a class on `<html>` toggled via a
  small hook, not CSS-only media queries, so the toggle in the navbar
  actually works. All animation respects `prefers-reduced-motion`.
- **No backend**: this is a static SPA. "Try InsightFlow" and "Sign in"
  are anchor links / placeholders — there's no auth or real upload flow,
  which matches the assignment scope (landing page, not the product).
