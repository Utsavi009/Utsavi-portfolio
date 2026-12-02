# Utsaviben Kathiriya — Portfolio

A responsive, bilingual (English/German) portfolio built with React, TypeScript and Vite.

## Run locally

1. Install Node.js (LTS).
2. In this folder, run:

   ```bash
   npm install
   npm run dev
   ```

3. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Customise

- Edit portfolio content and translations in `src/App.tsx` (`copy.en` and `copy.de`).
- Update colors, typography and responsive layout in `src/styles.css`.
- Replace or add project case studies when you have project details and screenshots.
- The contact email, LinkedIn and GitHub links are already connected to the details provided.

## Before publishing

- Confirm the preferred spelling of your name and all dates/locations.
- Add project examples, screenshots, and measurable outcomes where available.
- If you want a downloadable CV, add a PDF to `public/` and link it from the hero section.
- Deploy the `dist/` folder to Vercel, Netlify, GitHub Pages or another static host.
