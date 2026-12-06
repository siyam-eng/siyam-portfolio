# Siyam Ahmed — Digital Home

Dual-track personal portfolio, engineering case-study archive, literary writing desk, and printable CV built with Astro, TypeScript, and MDX.

## Local Development

```bash
npm install
npm run dev
```

Run type-checking and production build:

```bash
npm run check
npm run build
npm run preview
```

## Authoring Content

- **Case Studies**: Add or edit `.mdx` files in `src/content/case-studies/` matching the schema in `src/content.config.ts`.
- **Writing (Essays, Close Readings, Field Notes)**: Copy `src/content/writing/starter-template.mdx` to a new filename, update the frontmatter (`track`: `"engineering"` or `"literature"`, `form`: `"essay"`, `"close-reading"`, or `"field-note"`), and set `draft: false` to publish.
- **Project Archive**: Update `src/data/archive.ts`.
- **Reading Shelf**: Update `src/data/reading.ts`.
- **Now Snapshot**: Update `src/data/now.ts`.
- **CV / Resume**: Edit `src/data/cv.ts` to replace `[TODO]` placeholders. Dropping a static PDF at `public/resume.pdf` automatically enables a **Download PDF** link alongside the browser print-to-PDF button on `/cv`.

## Hosting on Vercel

1. Push this repository to GitHub.
2. Import the project in Vercel (framework preset: **Astro**, build command: `npm run build`, output directory: `dist`).
3. Update `site` in `astro.config.mjs` once your production domain or `.vercel.app` URL is finalized.

## Domain Docs

- [GLOSSARY.md](./GLOSSARY.md)
- [docs/adr/0001-astro-static-content-collections.md](./docs/adr/0001-astro-static-content-collections.md)
- [docs/adr/0002-dual-track-editorial-architecture.md](./docs/adr/0002-dual-track-editorial-architecture.md)
