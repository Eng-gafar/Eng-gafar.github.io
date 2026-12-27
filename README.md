# Jaafar Idris Portfolio

A bilingual Arabic/English portfolio built with React 19 and Next.js App Router, exported as static files for GitHub Pages. The visual identity uses matte black, royal blue and a restrained neon-orange glow. Scrolling uses the browser's native scrolling rather than a JavaScript animation loop; hero movement is CSS-led, honors reduced-motion settings and keeps the original portrait pixels untouched.

## Local development

```sh
npm ci
npm run dev
npm run lint
npm run build
```

`npm run build` exports the production website to `out/`. To preview that folder locally, use any static file server, for example `npx serve out`.

## Personalize

- Identity, image path and palettes: `src/data/portfolioConfig.js`.
- Arabic and English content, projects, skills and contact details: `src/data/portfolioData.js`.
- Page components: `src/components/`; global tokens and light CSS: `src/index.css`.

Replace `public/jaafar-portrait.png` to use a different image. The image is displayed at its supplied aspect ratio without AI edits or a lossy conversion.

## Deployment

The GitHub Actions workflow builds a Next.js static export and deploys the `out/` directory to GitHub Pages after pushes to `main`. The existing repository is `Eng-gafar/Eng-gafar.github.io`, so the site uses the account-root URL `https://eng-gafar.github.io/`. No Next.js server runtime or per-request rendering is required by this deployment.

The contact form creates a `mailto:` draft; it does not send messages to a backend.
