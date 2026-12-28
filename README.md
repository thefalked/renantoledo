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

- [Bun](https://bun.sh) 1.5.0 or later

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

| Task                           | Command             |
| ------------------------------ | ------------------- |
| Development server             | `bun run dev`       |
| Production build               | `bun run build`     |
| Preview build                  | `bun run preview`   |
| Typecheck                      | `bun run typecheck` |
| Lint                           | `bun run lint`      |
| Format                         | `bun run fmt`       |
| Tests                          | `bun run test`      |
| Lint, format, and tests        | `bun run validate`  |
| Rebuild brand assets           | `bun run assets`    |
| Build and deploy to Cloudflare | `bun run deploy`    |

`bun run assets` needs the original logo file at `imgs/logo.jpeg`. The other source photos also live in `imgs/`. The generated files already live in `public/`, so a normal install and build do not need those source images.

## Project layout

```text
src/            Application code
src/routes/     Page routes
src/components/ UI sections
src/data/       Site content
imgs/           Source photos for brand assets and site images
public/         Static files, icons, and photos
scripts/        Brand asset generation
```

## Deploy

The site is a static Worker on Cloudflare. `cloudflare.config.ts` serves `dist/` and attaches `renantoledoadv.com` and `www.renantoledoadv.com`.

Build and deploy from a machine that is logged in with `cf auth login`:

```bash
bun run deploy
```

Pushes to `main` also run GitHub Actions. That workflow validates the project and builds it. After the repository is connected to Workers Builds, a push to `main` also updates the live site.
