# Dennis Osagiede — 3D Portfolio

A responsive personal portfolio built with React, TypeScript, Vite, Three.js, and React Three Fiber.

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

Do not open `index.html` with Live Server. Vite must compile the React and TypeScript files.

## Main files

- `src/App.tsx` — portfolio copy, sections, skills, projects, and contact information
- `src/components/HeroScene.tsx` — interactive 3D hero scene
- `src/index.css` — complete visual design, animation, and responsive layout
- `public/Dennis-Osagiede-Resume.pdf` — downloadable résumé

## Personalize it

Update the placeholder GitHub and LinkedIn URLs in `src/App.tsx` when your public profile links are ready. Replace or expand the project objects near the top of `src/App.tsx` with your real project names, descriptions, technologies, and links.

## Build for deployment

```bash
npm run build
npm run preview
```

The production files will be created in `dist/` and can be deployed to Vercel, Netlify, or another static hosting platform.
