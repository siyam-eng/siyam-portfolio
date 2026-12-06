# Use Astro static generation with typed MDX Content Collections

---
status: accepted
---

We chose Astro static generation with typed MDX Content Collections deployed statically to GitHub Pages (`siyam.tech`) rather than Next.js or a headless CMS. The portfolio is content-first—long-form Case Studies, Essays, Close Readings, and a printable CV—so shipping zero client JavaScript by default, validating every document frontmatter against a strict schema at build time, and keeping all prose git-versioned in the repository yields faster loads and simpler long-term maintenance.

## Considered Options

- **Next.js (App Router)**: Familiar from earlier projects, but adds React runtime overhead and server-rendering complexity unnecessary for an editorial site without user accounts or server mutations.
- **Headless CMS**: Separates prose from code and introduces external service dependencies and API keys for a single-author site.
- **Astro + MDX Content Collections (Chosen)**: Static-first HTML output, native TypeScript schema validation for content, seamless component islands where interactivity helps (filtering, theme toggle), and direct GitHub Actions deployment to GitHub Pages.

## Consequences

- Adding dynamic server-side features later (such as comments or live database queries) would require introducing serverless endpoints or Astro adapters.
- Authoring happens directly in MDX and TypeScript data files in Git rather than a web admin dashboard.
