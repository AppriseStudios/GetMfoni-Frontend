# GetMfoni Frontend

A Next.js App Router starter using TypeScript and the `src/` directory.

## Getting started

```bash
npm install
cp .env.example .env.local   # URL of the backend, http://localhost:8000 by default
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project structure

```text
src/
  app/                 # Routes, layouts, loading/error states, and global styles
  components/           # Shared UI components
    ui/                 # Reusable low-level UI primitives
  features/             # Feature-specific components, hooks, and data access
  hooks/                # Shared React hooks
  lib/                  # Shared utilities and integrations
  types/                # Shared TypeScript types
public/                 # Static assets served from the site root
```

Keep route files in `src/app`. Put code shared across features in `components`,
`hooks`, `lib`, or `types`; keep feature-specific code together under
`features/<feature-name>`.

## Backend

Start the backend first (see `../backend/README.md`). Its `FRONTEND_ORIGINS` must
contain this app's URL, or the browser blocks every request.

- `src/lib/api.ts`: every backend call
- `src/lib/session.ts`: the signed-in user and token
- `src/hooks/useApi.ts`: loading and polling

The video flow is: add audio and cover art, choose a style, preview and choose a
format, pay and download. The clips, editor and export screens are still in
`src/components` but are not linked, because the backend has nothing behind them.
