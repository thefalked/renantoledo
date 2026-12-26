# Renan Toledo Advogado

Portfolio website for Renan Toledo Advogado. The site presents the professional profile, practice areas, career path, and published work.

Live site: [renantoledoadv.com](https://renantoledoadv.com)

## Overview

This is a single-page React site in Portuguese. Visitors can read about the practice, browse the career timeline, watch featured media, and reach the contact section.

The page is built for desktop and mobile. Motion is handled with smooth scrolling and section reveals. A 3D stage sits behind the hero.

## Stack

- React 19
- TypeScript
- Vite+
- TanStack Router
- Tailwind CSS v4 and Tailwind Variants
- Three.js with React Three Fiber
- GSAP and Lenis
- Bun

## Requirements

- [Bun](https://bun.sh) 1.4.5 or later

## Getting started

Install dependencies:

```bash
bun install
```

Start the local server:

```bash
bun run dev
```

Build the site:

```bash
bun run build
```

Preview the production build:

```bash
bun run preview
```

## Scripts

| Task | Command |
| --- | --- |
| Development server | `bun run dev` |
| Production build | `bun run build` |
| Preview build | `bun run preview` |
| Typecheck | `bun run typecheck` |
| Lint | `bun run lint` |
| Format | `bun run fmt` |
| Tests | `bun run test` |
| Lint, format, and tests | `bun run validate` |
| Rebuild brand assets | `bun run assets` |

`bun run assets` needs the original logo file at `imgs/logo.jpeg`. The generated files already live in `public/`, so a normal install and build do not need that source image.

## Project layout

```text
src/            Application code
src/routes/     Page routes
src/components/ UI sections
src/data/       Site content
public/         Static files, icons, and photos
scripts/        Brand asset generation
```

## Deploy

Pushes to `main` run GitHub Actions. The workflow validates the project, builds it, and publishes the result to GitHub Pages.

The custom domain is set in `public/CNAME`.
