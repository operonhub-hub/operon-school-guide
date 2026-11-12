# Operon School Guide

Standalone documentation web application for the Operon school-management platform. This repository contains the guide site only; it is not the Operon product application.

Built with Vite, React, TypeScript, Tailwind CSS, and React Router. It is deployable as a Netlify-compatible single-page application.

## Development

```bash
npm install
npm run dev
```

The development server runs on `http://localhost:5173`.

```bash
npm test        # navigation and content-registry integrity checks
npm run typecheck
npm run build
npm run preview # inspect a production build locally
```

`npm run test:navigation` is an optional browser-level navigation check. Start `npm run dev` first; it launches headless Chrome and exercises links and hash scrolling against the local server.

## Repository layout

```text
src/
  app/            application shell and route-level components
  assets/         bundled brand assets used by React
  components/     reusable UI grouped by responsibility
    layout/       header, sidebar, and application layout
    navigation/   search, table of contents, and previous/next controls
    content/      guide-page, section, step, and callout presentation
    media/        image annotation, screenshot, and video viewers
  config/         navigation tree (`navigation.ts`)
  content/        guide definitions organised by product section
  styles/         application stylesheet
  types/          shared TypeScript contracts
public/
  documentation/  public runtime media; URL paths are a compatibility contract
artifacts/        source screenshots, annotations, and visual verification output
scripts/          repository utilities
tests/            Node test-runner checks
```

`operon_video_guide/`, if present, is raw source material. Keep it at the repository root and do not move, rename, or modify it as part of guide-site work.

## Content and navigation

The navigation tree is defined in `src/config/navigation.ts`. It controls section ordering, labels, and the public `/docs/...` route paths.

Guide modules live in `src/content/<section>/`. `src/content/index.ts` exports guides and maintains the content registry used by routing, search, and previous/next links. Preserve existing guide IDs, slugs, and route paths when editing content.

To add a guide:

1. Add the guide module to the appropriate `src/content/<section>/` directory.
2. Export and register it in `src/content/index.ts`.
3. Add its navigation item to `src/config/navigation.ts` in the intended order.
4. Add any finalized media using the conventions below.
5. Run the validation commands before opening a pull request.

## Media conventions

Public runtime assets stay under `public/documentation/`. Their absolute URLs—for example, `/documentation/videos/registration/registration-walkthrough.mp4`—are intentionally unchanged and must remain stable.

Use `artifacts/screenshots/` for raw screenshot source material, `artifacts/annotated/` for annotated counterparts, and `artifacts/verification/` for generated visual verification captures. Guide modules import the source and annotated screenshots from `artifacts/`; they are bundled by Vite. Do not overwrite raw screenshots with annotations.

Use clear, predictable, kebab-case file names for newly created public media. Existing files retain their names to avoid breaking references.

## Collaboration and deployment

Use a feature branch, open a pull request, and require review before merging to `main`. Run `npm test`, `npm run typecheck`, `npm run build`, and `git diff --check` locally before review.

`netlify.toml` and `public/_redirects` provide the SPA deployment configuration. Do not change them when making content-only updates.
