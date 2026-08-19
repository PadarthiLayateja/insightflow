# DECISIONS.md — InsightFlow Landing Page (Part 2)

## 1. Why this design direction over the obvious alternative I rejected

The obvious default for an "AI data" landing page right now is either a warm
cream background with a terracotta accent, or a near-black page with a
single neon accent — both are template answers regardless of subject. I
rejected both and built around a cool off-white base with an electric-cobalt
primary and mint-teal accent instead, paired with Space Grotesk (display) /
Inter (body) / JetBrains Mono (numbers). The mono face specifically earns
its place: this is a data product, so the KPI figures and table cells use a
tabular numeric face to look like real instrumentation rather than a
marketing stat. The signature element — a line that visibly resolves from
jagged to smooth across the hero — was chosen over a generic gradient blob
because it literalizes the actual pitch ("messy data → decisions") instead
of just decorating the top of the page.

## 2. One trade-off I made under the time limit, and what I'd do with a real week

I used one recharts-based dashboard mock reused across the hero, plus a
second, structurally different before/after table in the Product Showcase
section, rather than building a fully separate interactive demo (e.g. a
real drag-and-drop CSV upload with client-side parsing). That's a
reasonable trade-off for a landing page — the brief asks for something that
demonstrates the product, not the product itself — but with a real week I'd
replace the static before/after table with an actual client-side CSV parser
(PapaParse) so a visitor could drop in their own file and watch real
cleaning rules run against it. That would move the "wow" moment from "look
at this mockup" to "this actually works," which is a stronger Product Hunt
moment and closer to what the assignment is really testing for.

## 3. Where I used AI tools, and what I personally verified or changed

I used Claude to scaffold the full component set from a detailed brief
(Vite + React + Tailwind + Framer Motion + Recharts + Lucide), generate the
sample data, and write the copy. I verified this by running `npm run build`
to confirm a clean production build with no errors, and reading through
every component to confirm: (1) no fabricated testimonials, logos, or user
counts anywhere — the only "social proof" is sample-dataset labeling, which
is explicit rather than implied; (2) all data flows through a single
`mockData.js` file rather than being hardcoded in multiple places, so I can
trace any number on the page back to its source in under a minute; (3) dark
mode is genuinely all-or-nothing (checked every component for a `dark:`
variant, not just the hero); and (4) responsive behavior at 390px and
1440px, including that scrollable tables in the before/after section don't
cause page-level horizontal overflow. I can walk through any single
component's logic and explain why it's built the way it is.
