# Adhavan T S B — Portfolio

A six-panel horizontal portfolio for Adhavan T S B, built with Next.js 16,
React 19, TypeScript and hand-written CSS.

The visual language follows the original NextFolio design by Adithya Pai B:
a rotated native scroll rail, full-viewport panels, one royal-blue accent,
large geometric display type, flat vector illustrations and CSS-built
decorative circles that continue across panel boundaries.

## Structure

```text
src/
  app/
    layout.tsx        metadata, self-hosted fonts, skip link
    page.tsx          static page plus Person JSON-LD
    globals.css       reference-faithful layout, panels and responsive rules
    icon.svg          favicon
  components/
    Portfolio.tsx     scroll, hash, keyboard and active-section handling
    Icons.tsx         inline Bootstrap Icons
    art/              original NextFolio SVGs as typed React components
    sections/         Hero, About, Skills, Work, Experience, Connect
  content/
    site.ts           single source of truth for portfolio content
public/
  img/goals.svg       original About illustration
  Adhavan_TSB_Resume.pdf
  licenses/           Jost and Montserrat OFL licences
  THIRD_PARTY_NOTICES.md
```

## Interaction

- Desktop and laptop use a rotated native scroll rail. Wheel and trackpad
  input move continuously; proximity snapping aligns a panel only when the
  gesture ends near it. There is no slideshow logic, autoplay or next/previous
  control.
- Phones use a native horizontal touch rail. Panels with content taller than
  the viewport scroll vertically inside the panel.
- Keyboard: Arrow keys, Page Up/Down, Home, End and Space. A skip link and
  focus-visible section navigation provide keyboard access.
- Deep links work for every section (`/#work`, `/#connect`).
- Reduced motion stops the rotating artwork and cursor blink.

## Content

All personal content lives in `src/content/site.ts`. The resume download is
`public/Adhavan_TSB_Resume.pdf`.

The contact form composes an email in the visitor's mail client; there is no
form backend or tracking. Project and volunteering content is limited to
verified information from the existing portfolio. Confirm any new claims
before publishing.

## Assets and licences

- The code and illustrations from
  [adithyapaib/nextfolio](https://github.com/adithyapaib/nextfolio) are used
  under the MIT licence. The required notice is in
  `public/THIRD_PARTY_NOTICES.md`.
- Jost and Montserrat are self-hosted under the SIL Open Font License. Their
  licence files are in `public/licenses/`.
- The original repository's Adam display font is marked all rights reserved
  and is not redistributed. Jost is used as the licensed display substitute.
- No photographs, stock imagery or generated artwork are used.

## Local commands

```bash
npm install
npm run dev
npm run build
npm run start
```

## Deployment

GitHub Pages deploys automatically from `main` through
`.github/workflows/deploy.yml`. Set `GITHUB_PAGES=true` for a static export;
`basePath` is derived from `GITHUB_REPOSITORY`.

Production URL: https://adhavantsb.github.io/adhavan-Swissroll/
