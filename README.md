# Rodrigo Guimarães — Public Portfolio

Bilingual (EN/PT) Swiss-editorial static portfolio built with **Astro** and **Tailwind CSS**, featuring a fixed sidebar navigation and focused, short pages instead of an endless scroll. Deployed automatically to **GitHub Pages** (`https://ratopythonista.github.io`).

## Routes

| Section | English (default) | Portuguese |
|---|---|---|
| Overview | `/` | `/pt/` |
| Case Studies | `/cases/` | `/pt/cases/` |
| Case Detail | `/cases/<slug>/` | `/pt/cases/<slug>/` |
| Open Source | `/projects/` | `/pt/projects/` |
| Services | `/services/` | `/pt/services/` |
| Contact | `/contact/` | `/pt/contact/` |

## Local development

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Contact form

Connected directly to Formspree (`FORMSPREE_ENDPOINT` in `src/data/site.ts`).

## Content hygiene

All case studies contain anonymized employer descriptions and sanitized aggregate metrics only. Proprietary code, internal documentation, credentials, and private references are excluded.
