# Backend verification results

Results were updated on 2026-12-31. Commands that access the configured local database were run without printing its connection string or secrets. No sample account or operator credentials were invented.

## Passed

| Check | Command | Result |
| --- | --- | --- |
| TypeScript validation | `pnpm exec tsc --noEmit` | Passed after generating types and correcting API relationship IDs to PostgreSQL numeric IDs |
| PostgreSQL connection | Direct Node `pg` connection followed by `SELECT 1` | Passed |
| Initial schema migration generation | `pnpm migration:create initial_schema` | Generated `src/migrations/20261231_064104_initial_schema.ts` |
| Schema migration application | `pnpm migration:up` | Passed; created schema in the confirmed empty `public` schema |
| Migration tracking | `pnpm migration:status` | Passed; initial schema migration reports `Ran: Yes` |
| Database CRUD and transaction behavior | `pnpm test:database` | Passed: temporary workstation create/read/update/delete and audit hooks ran in a transaction, then rollback was verified |
| Schema constraints | Read-only PostgreSQL catalog queries | Verified unique indexes for workstation code, booking reference/slot, waiting queue key, session booking/reference, plus 18 relationship foreign keys |
| Backend health | `curl.exe --silent --show-error --include http://localhost:3000/api/health` | `200`; response reported database `connected` |
| API smoke tests | `BASE_URL=http://localhost:3000 pnpm test:api` | Passed health, public workstation API, and cross-origin rejection checks |
| Production application build | In an isolated copy: `pnpm exec payload generate:importmap`, `pnpm exec payload generate:types`, `pnpm exec next build --webpack` | Passed; all app routes compiled and static generation completed. Warnings were emitted for dynamic dependency analysis and files traced outside the temporary workspace through linked dependencies. |
| JavaScript syntax | `node --check scripts/test-integration.mjs`; `node --check scripts/test-api.mjs` | Passed |
| Patch hygiene | `git diff --check` | Passed; only line-ending conversion warnings were reported |

The database was empty before migration and still has no accounts, workstations, bookings, or audit rows after the rollback test. No invented or demonstration inventory was left in the database.

## Failed or not verified

| Check | Result |
| --- | --- |
| Default Payload/Turbopack build script | `pnpm build` was not rerun in-place because a Next dev server is already using the project's `.next` directory. Its isolated-copy attempt could not resolve `next/package.json` through linked `node_modules`; the isolated Webpack production build above succeeded instead. |
| Full authentication/ownership/notification/audit HTTP suite | Not run. `pnpm test:integration` requires a provisioned operator account and explicit write opt-in against a disposable database. None was available. |
| Operator CRUD flows | Not run end-to-end over HTTP; no operator account exists in the configured database. |
| Seed and first-admin bootstrap | Not run. Avoided creating fictitious inventory or inventing CMS credentials. |
| Backup/restore | Procedures are documented but were not exercised against a separate recovery database or backup destination. |
| Production deployment | Not performed; no production site origin or deployment target was provided. |

The local `.env` now has a non-placeholder database URL and a Payload secret meeting the configured minimum. `NEXT_PUBLIC_SITE_URL` is not present there; production builds require it. The installed Node version is `26.13.0`, while the package engine requests `^24.22.3` or `>=26.13.1`.

## Reproduction

```powershell
pnpm exec tsc --noEmit
pnpm migration:status
pnpm test:database
$env:BASE_URL = 'http://localhost:3000'
pnpm test:api
```

For write-heavy integration tests, use a disposable database and a trusted operator account:

```powershell
$env:MELIORA_TEST_ALLOW_WRITE = 'true'
$env:MELIORA_TEST_OPERATOR_EMAIL = '<disposable-operator-email>'
$env:MELIORA_TEST_OPERATOR_PASSWORD = '<disposable-operator-password>'
$env:BASE_URL = 'http://localhost:3000'
pnpm test:integration
```

The integration runner writes test accounts, a workstation, a project, bookings, a notification, and audit records; it intentionally leaves that evidence in the disposable database. Check-in/check-out is skipped unless an available slot is within its permitted check-in window.

For a production build, use a supported Node version, set a real public site origin and the deployment secrets, stop the existing dev server through its owner-controlled process, then run `pnpm build`. Do not overwrite or terminate a running server without confirming ownership.
