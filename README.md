# marcelobruzetti.com

Personal website of Marcelo Bruzetti: profile, professional experience, engineering projects, and engineering notes.

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com) as a fully static site, with no client-side JavaScript.

## Requirements

- Node.js `>=22.12.0`

## Commands

| Command             | Action                                             |
| :------------------ | :------------------------------------------------- |
| `npm install`       | Install dependencies                               |
| `npm run dev`       | Start the dev server at `localhost:4321`           |
| `npm run check`     | Type-check Astro, TypeScript, and content schemas  |
| `npm run build`     | Build the production site to `./dist/`             |
| `npm run preview`   | Preview the production build locally               |

## Project structure

```text
public/                 Static assets (favicon, Open Graph image, robots.txt)
src/
├── components/
│   ├── layout/         Header, navigation, footer
│   ├── presentation/   Rows and entries for projects, notes, and experience
│   └── ui/             Small UI pieces (social icons)
├── content/
│   ├── notes/          Engineering notes (Markdown)
│   └── projects/       Projects and experiments (Markdown)
├── data/               Site metadata and professional experience
├── layouts/            Base HTML layout with SEO and Open Graph tags
├── pages/              Routes
├── styles/global.css   Design tokens and all site styles
└── utils/              Content queries, date formatting, reading time
```

## Content

Content collections and their schemas are defined in `src/content.config.ts`.

### Projects and experiments

Add a Markdown file to `src/content/projects/`. Key frontmatter fields:

- `kind`: `project` (listed under Selected Work) or `experiment`
- `order`: position within its list
- `hasDetailPage`: `true` renders the Markdown body at `/projects/<id>`
- `repositoryUrl` / `liveUrl`: shown as external links (on rows without a detail page, and on the detail page)
- `draft: true`: hides the entry everywhere

### Engineering notes

Add a Markdown file to `src/content/notes/`. Notes with `draft: true` are only visible in development.

While no note is published, the Notes link is hidden from the navigation and the About page, and `/notes/` is excluded from the sitemap and marked `noindex`. Publishing the first note turns all of that back on automatically.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: type-check, build, internal link check, then `rsync` of `dist/` to the production server over SSH.

Required repository secrets: `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_SSH_KEY`.
