# Design Spec: Team Lunch Poll App Scaffold (Issue #1)

- **Issue:** #1 — Create the Team Lunch Poll app scaffold
- **Date:** 2026-08-27
- **Status:** Ready for implementation planning

## Background

The repository is greenfield: only `README.md`, `PROJECT_BRIEF.md`, and the
`issues/` prompt files exist. Per `PROJECT_BRIEF.md`, Team Lunch Poll is a
small TypeScript web app using local state and browser storage; a backend,
authentication, and deployment are out of first-demo scope. Downstream issues
#2–#10 (data model, create-poll form, voting, results, persistence,
validation, polish, tests, docs) all assume this scaffold exists.

## Requirements

1. A minimal app shell renders: a heading, a short product description, and a
   visually distinct placeholder area where poll creation and results will
   appear.
2. A simple, well-known TypeScript toolchain with a working dev server and a
   working production build.
3. `README.md` documents the commands to install dependencies, run the app
   locally, and run checks (typecheck, lint, build).
4. All documented commands succeed from a clean clone.

**Non-goals:** no poll business logic (placeholder only — logic lands in
#2–#7), no state management or storage access, no test-runner setup, no
backend/authentication/deployment, no design system.

## Decisions

### Toolchain: Vite + React + TypeScript

Selected: a standard Vite React + TypeScript project (equivalent to the
current `create-vite` `react-ts` template), using npm; the generated
`package-lock.json` is committed. Exact dependency versions are the latest
stable releases from the npm registry at implementation time (React 19.x and
current Vite as of writing) and are recorded in `package.json` /
`package-lock.json` — this spec intentionally does not pin exact semver.

Rationale: boring, widely known, TypeScript-native, instant dev server,
standard production build, and the component model matches the UI-heavy
downstream issues (#3–#8).

Alternatives considered:
- **Next.js** — SSR/server features are unneeded for a client-only,
  local-state demo; more moving parts to document and maintain.
- **Create React App** — deprecated and no longer a safe default.
- **Vanilla Vite + TS (no React)** — viable, but the downstream form/voting/
  results UI issues are less ergonomic without components.

### Package scripts

- `npm run dev` — Vite dev server (local URL printed by Vite).
- `npm run build` — production build to `dist/`.
- `npm run typecheck` — `tsc --noEmit`.
- `npm run lint` — ESLint over the project sources.

### File layout

- `index.html` — entry HTML: `<div id="root">` and `<title>Team Lunch Poll</title>`.
- `src/main.tsx` — mounts `<App />` into `#root`, imports `src/index.css`.
- `src/App.tsx` — page layout: `<h1>Team Lunch Poll</h1>`, a short
  description, and the main content area containing the placeholder.
- `src/components/EmptyPollPlaceholder.tsx` — presentational placeholder card
  (e.g., dashed-border box) with helper text explaining that poll creation
  and results will appear here. This is the single component that issue #3
  replaces with the create-poll form and that #5 grows into the results area.
- `src/index.css` — minimal plain CSS: system font stack, centered
  max-width column, simple placeholder styling. No CSS framework.
- `vite.config.ts` — Vite + React plugin only.
- `tsconfig.json` — a single config (simpler than the template's project
  references): `strict: true`, `noEmit: true`, `jsx: "react-jsx"`,
  `moduleResolution: "bundler"`.
- ESLint — flat config (`eslint.config.js`) with `typescript-eslint` and the
  React plugin, matching the current `create-vite` `react-ts` template.
- `.gitignore` — add `node_modules/` and `dist/` to the existing entries.
- `README.md` — add a short "Development" section (see below); keep the
  existing Patchmill demo-workflow content.

### App shell content

- Heading: "Team Lunch Poll".
- Description: 1–2 sentences adapted from the brief, e.g. "A lightweight app
  for deciding what the team eats together: create a lunch poll, add
  options, vote, and see the current winner."
- Placeholder: clearly empty-state, forward-looking text (what will appear
  here and how to get started). No `useState`, no event handlers, no
  `localStorage` access anywhere in the scaffold — state and persistence are
  introduced in #2 and #6.

### README changes

Add a Development section documenting exactly the commands to be verified:

- Install: `npm install`
- Run locally: `npm run dev`
- Checks: `npm run typecheck`, `npm run lint`, `npm run build`

Issue #10 will later expand the README (usage walkthrough, persistence notes);
#1 keeps additions minimal and does not restructure existing sections.

## Verification strategy

Verified from a clean clone (no `node_modules`):

1. `npm install` succeeds and `package-lock.json` is committed and consistent
   (`npm ci` succeeds from it).
2. `npm run dev` serves the app (HTTP 200 on the local Vite URL, with the
   `#root` shell in the response). Because rendering is client-side, the
   heading, description, and placeholder text are verified on the
   JS-rendered page — the same rendered page captured as the reference
   screenshot in the visual-evidence step below.
3. `npm run build` completes without errors and produces `dist/`.
4. `npm run typecheck` exits 0.
5. `npm run lint` exits 0.

Visual evidence: this change is visible UI, so the final PR includes a
committed reference screenshot of the scaffold page, per the
`patchmill-visual-evidence` skill.

Testing value gate: no new automated tests in this issue. The scaffold
introduces no reusable behavior yet (no logic to regress), so the commands
above are direct verification; a test runner is deliberately not added.
Issue #9 adds the core-flow test suite later.

## Downstream notes

- #2 adds the poll/option/vote types; #3 replaces
  `EmptyPollPlaceholder` with the create-poll form; #5 renders results in
  the same main content area; #6 wires local storage; #8 handles responsive
  polish. The scaffold introduces no state or storage that would conflict
  with those changes.
