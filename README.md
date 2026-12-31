# Deekshith Rajpurohit — Developer Portfolio

A responsive personal portfolio built with React, TypeScript and Vite. The hero features interactive typography with reduced-motion and touch support.

## Local development

Requirements: Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. To build and preview the production site:

```sh
npm run build
npm run preview
```

## Project structure

```text
src/
  content.ts        Portfolio text, links, projects and education
  main.tsx          Page sections, navigation and case studies
  NameStage.tsx     Interactive name typography
  styles.css        Shared styles and theme tokens
  name-stage.css    Hero typography and interaction styles
public/             Static assets
.github/workflows/  GitHub Pages deployment
```

## Customize

Edit `src/content.ts` to update the bio, links, CGPA, skills, education and project details. Add or remove objects in `projects` to manage the showcase. Add screenshots under `public/images/` and set `image` to a path such as `/images/chronokids.png` with descriptive `imageAlt` text.

Theme variables are at the top of `src/styles.css`. The name interaction lives in `src/NameStage.tsx` and `src/name-stage.css`.

## GitHub Pages

The workflow builds and deploys on pushes to `main`. In the repository’s **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. The workflow can also be started manually from the Actions tab.

The expected site address is https://im-deekshith.github.io/PORTFOLIO/ once deployment succeeds.
