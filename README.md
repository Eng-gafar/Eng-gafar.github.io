# Portfolio template

A bilingual (Arabic/English, RTL/LTR) React + Vite portfolio with dark and light themes, reduced-motion support, a canvas constellation, and GitHub Pages deployment.

## Personalize it

1. **Identity and portrait:** edit `src/data/portfolioConfig.js`. Change `brand.initials`, the portrait URL/path, and the Arabic/English image descriptions. Replace `public/jaafar-portrait.jpg` with your own image (or point the config at another file under `public/`). The CSS `object-fit: cover` crop can be adjusted in `src/components/Hero.jsx` with `object-position`.
2. **Colors:** change the values under `portfolioConfig.themes.light` and `.dark` in the same file. These control the page backgrounds, surfaces, borders, text, accent, glow and constellation star/line colors; the theme switch remains available. The shipped palette uses warm ivory with muted bronze in light mode and neutral near-black with restrained champagne gold in dark mode.
3. **Copy, services, skills and contact:** edit the `ar` and `en` objects in `src/data/portfolioData.js`. Keep both language objects structurally aligned. Update `socials` and `contactInfo` there too.
4. **Projects and stack:** duplicate an entry in `projectsList` in `src/data/portfolioData.js`; provide both Arabic and English strings, a category, image, tags and optional live/repository URLs. Replace the sample project content before using the template publicly.
5. **Motion and sections:** adjust shared motion presets in `src/lib/motion.js`; page sections are components in `src/components/`. The constellation's density is in `src/components/ConstellationBackground.jsx`; its colors are set with the theme tokens in `src/data/portfolioConfig.js`.

The contact form uses a `mailto:` draft because this static GitHub Pages site has no server-side form endpoint. It does not claim to deliver messages to a database. For production form delivery, connect a trusted form service/backend and configure its endpoint; do not put private API keys in this client-side repository.

## Local development and checks

```sh
npm install
npm run dev
npm run lint
npm run build
```

## Publish

Push to `main`; `.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub Pages. Configure the repository's Pages source as **GitHub Actions**. The Vite base path is configured in `vite.config.js` for this repository; update it if publishing under a different project-repository URL.
