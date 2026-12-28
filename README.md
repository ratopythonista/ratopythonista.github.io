# Rodrigo Guimarães — Public Portfolio

Bilingual (EN/PT) static portfolio built with **Astro** and **Tailwind CSS**, deployed automatically to **GitHub Pages** (`https://ratopythonista.github.io`).

## Structure

- `/` — English landing page (default)
- `/pt/` — Portuguese landing page
- `/cases/<slug>/` — Sanitized architecture case studies (EN)
- `/pt/cases/<slug>/` — Sanitized architecture case studies (PT)

## Local development

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Contact form (Formspree)

Update `FORMSPREE_ENDPOINT` in `src/data/site.ts` with your public Formspree form endpoint (`https://formspree.io/f/<id>`). No secret keys are required in the repository.

## Content hygiene

All case studies contain anonymized employer descriptions and sanitized aggregate metrics only. Proprietary code, internal documentation, credentials, and private references are excluded.
