# Adhavan T S B — Portfolio

A six-panel, horizontally scrolling portfolio for Adhavan T S B, built with
Next.js 16, React 19, TypeScript and hand-written CSS.

The interaction model is inspired by [NextFolio](https://github.com/adithyapaib/nextfolio):
one full-viewport panel per topic, horizontal movement instead of a long
vertical page, a large single accent colour and flat vector illustration.
The layout, copy, illustrations, components and code in this repository are
original to this project. No assets, fonts or personal content from the
reference are used.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production check:

```bash
npm run build
npm run start
```

The contact form and the "Talk about this project" action open the visitor's
mail client. There is no form backend and no third-party tracking.

## Structure

```text
src/
  app/
    layout.tsx        metadata, local fonts, skip link
    page.tsx          server page + Person JSON-LD
    globals.css       design system, panels, responsive rules
    icon.svg          favicon
  components/
    Portfolio.tsx     scroll controller, keyboard, hash routing, project dialog
    Chrome.tsx        header, section HUD, progress rail, full-screen menu
    Art.tsx           original inline SVG illustrations
    Icons.tsx         interface and project icons
    SectionHeading.tsx
    sections/         Hero, About, Skills, Work, Experience, Connect
  content/
    site.ts           single source of truth for all portfolio content
public/
  Adhavan_TSB_Resume.pdf
  licenses/           Jost and Montserrat OFL licences
```

## Interaction

- **Wheel / trackpad** — the desktop rail is a rotated native scroll
  container, so wheel and trackpad input move continuously and can stop
  between panels. CSS proximity snapping aligns a panel only when the
  scroll ends near it; there is no per-gesture jump or cooldown.
- **Touch** — native horizontal scrolling with CSS scroll snapping on phones.
  Panels whose content is taller than a short phone screen scroll vertically.
- **Keyboard** — Arrow keys, Page Up/Down, Home and End. Space advances when
  focus is not on an interactive element. Escape closes the menu or project
  dialog.
- **Navigation** — header links, section ticks in the bottom HUD, the
  full-screen mobile menu, and deep links (`/#work`, `/#connect`) all move to
  the same panels.
- **Reduced motion** — reveals, the cursor blink and the rotating pixel
  ornament are disabled or paused when the OS asks for reduced motion.

## Content and placeholders

All content lives in `src/content/site.ts`. The résumé is served from
`public/Adhavan_TSB_Resume.pdf`; replace that file to update downloads.

The project descriptions intentionally contain no invented metrics, dates or
outcomes. E-Commerce Website and IoT Child Tracker only have the short
descriptions available in the existing portfolio; add verified details before
publishing them as case studies. Only `aval-speak-listen-do` has a confirmed
public repository URL, so project dialogs do not show unverified links.

Community figures (900+ children reached, 450+ volunteers, 25+ initiatives)
are carried over from the existing portfolio and should be confirmed with
Bhumi Chennai before a public launch.

## Assets and licences

- Jost and Montserrat are self-hosted variable fonts under the SIL Open Font
  License; the licence files are in `public/licenses/`.
- Illustrations are original SVG drawings built in `src/components/Art.tsx`.
- No photographs or stock imagery are used.

## Deployment

The project is a standard static Next.js build and can be deployed to Vercel
or any host that serves a Next.js application. Set the production domain in
`src/app/layout.tsx` (`metadataBase` and Open Graph URL) if one is available.
