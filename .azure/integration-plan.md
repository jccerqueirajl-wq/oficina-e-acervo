# Integration hand-off — Oficina & Acervo

## Scope guard
- Approved plan is frontend-only. Do not add a backend, database, authentication, inventory, hosting, or payment processing.
- No schema migrations or seed data are applicable.

## Frontend
- Project folder: workspace root.
- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build`
- API seam: `src/api/index.ts` (currently exports the mock catalog).
- Mock implementation to replace when a live catalog is approved: `src/api/mockClient.ts`.
- Shared frontend types: `src/api/types.ts` (relative import; no package alias).
- No mock datasets elsewhere; no preview-state switcher.
- Purchase CTA is a demonstrative alert in `src/App.tsx`; do not connect checkout.

## Backend and API
- Backend project/run command/port/build command/health endpoint: none in approved scope.
- API routes: none.
- Endpoint smoke tests: not applicable.

## Database
- Type, migration tool/directory, and connection environment variables: none.
- Migrations: none; explicitly do not add seed data.

## Services
- Essential: React + TypeScript storefront using Fluent UI v9, with static demonstration catalog.
- Enhancement: none approved.
