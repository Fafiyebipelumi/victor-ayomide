# Victor Ayomide Awesu | Portfolio

Portfolio site for Victor Ayomide Awesu, product designer. Built with Next.js 16, Tailwind CSS v4 and Framer Motion.

## Develop

```bash
npm install
npm run dev
```

## Editing content

All copy lives in [`lib/data.ts`](lib/data.ts): profile, social links, projects, experience, capabilities and tools.

- **Featured projects** (`projects`): the first one is shown full-width. Any project with a `caseStudy` gets its own page at `/work/<slug>`; others link out (`external: true`).
- **More projects** (`moreProjects`): text-only rows for work without public visuals.
- Images live in `public/work/` and `public/images/`.

## Résumé / CV

The CV source is [`cv/cv.html`](cv/cv.html). After editing it, regenerate the PDF the site links to (`public/Victor-Ayomide-Awesu-CV.pdf`) with:

```bash
npm run cv
```

(Uses Google Chrome in headless mode; the script assumes the default macOS install path.)
