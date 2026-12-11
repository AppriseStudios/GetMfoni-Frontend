# GetMfoni Frontend

A Next.js App Router starter using TypeScript and the `src/` directory.

## Getting started

```bash
npm install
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
