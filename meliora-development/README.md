# MELIORA

MELIORA is a Next.js application backed by Payload CMS and PostgreSQL. The frontend provides student and operator workflows for laboratory workstations, projects, bookings, sessions, waiting lists, reports, notifications, and management.

## Local development

Requirements: Node.js version allowed by `package.json`, pnpm 9 or later, and PostgreSQL 18 (or a compatible supported PostgreSQL release).

1. Check out `feature/backend-database` and enter `meliora-development/`.
2. Install dependencies:
   ```sh
   pnpm install --frozen-lockfile
   ```
3. Create a local PostgreSQL role and database. Connect as a PostgreSQL administrator and run:
   ```sql
   CREATE ROLE meliora_app LOGIN;
   \password meliora_app
   CREATE DATABASE meliora_db OWNER meliora_app;
   ```
   `\password` prompts for the role password without putting it in shell history.
4. Copy `.env.example` to `.env` and set `DATABASE_URL`, `PAYLOAD_SECRET`, and `NEXT_PUBLIC_SITE_URL`. Use a private, randomly generated `PAYLOAD_SECRET` with at least 32 characters. Keep `.env` out of version control.
5. Create and apply a first schema migration:
   ```sh
   pnpm migration:create initial_schema
   pnpm migration:up
   ```
   Check its status with `pnpm migration:status`. Review generated migration files before applying them to a persistent database. Do not enable Payload schema push in production.
6. To provision the initial CMS administrator, inject `ALLOW_PAYLOAD_ADMIN_BOOTSTRAP=true`, `PAYLOAD_ADMIN_EMAIL`, and a unique `PAYLOAD_ADMIN_PASSWORD` (16-128 characters) from a local secret manager, then run `pnpm bootstrap-admin`. The script only works when the `admins` collection is empty; it has no default account or password. Remove the temporary variables after it succeeds. This account can provision operators in the CMS.
7. Optionally add the example workstations to a development database:
   ```powershell
   $env:ALLOW_MELIORA_SEED = 'true'
   pnpm seed
   Remove-Item Env:ALLOW_MELIORA_SEED
   ```
   Seeding is rejected in production and skips workstation codes that already exist. Review `docs/seed-workstations.json` first.
8. Start the app and check its database health:
   ```sh
   pnpm dev
   ```
   Open `http://localhost:3000/api/health`, then use `/`, `/student/overview`, `/staff/sign-in`, and `/admin`.

The health endpoint issues a database query, so a successful response verifies more than Payload configuration initialization. No mock data is substituted when the database is unavailable.

## Configuration and deployment

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection URI used by Payload |
| `PAYLOAD_SECRET` | Yes | Payload signing/encryption secret; minimum 32 characters |
| `NEXT_PUBLIC_SITE_URL` | Yes for deployed environments | Public origin used for browser and server-action origin checks |
| `ALLOW_MELIORA_SEED` | Only for a deliberate development seed run | Must equal `true`; ignored in production where seeding is rejected |

Use separate PostgreSQL databases, credentials, and Payload secrets for development, staging, and production. Provide secrets through the deployment platform's secret manager, not a checked-in file or Next.js client configuration. The production process is `pnpm build` followed by `pnpm start`; apply reviewed migrations as a release step before serving traffic.

For backup and restore, see [docs/DATABASE_OPERATIONS.md](docs/DATABASE_OPERATIONS.md). API contracts and access rules are in [docs/BACKEND_API.md](docs/BACKEND_API.md).

## Data and accounts

Payload collections define accounts, roles, workstations, projects, bookings, sessions, waiting requests, reports, maintenance, notifications, appropriate-use reports, and immutable audit records. Students can sign up with a name, USN, email, and password of at least 12 characters. Enrollment and email ownership are not externally verified.

There is no default operator account. A trusted Payload administrator provisions operator accounts; their app role does not grant Payload CMS administrator access. Do not place administrator credentials in the seed file or source code.

The database schema and example inventory are source-controlled; real student data and production inventory are not. Booking slots are constrained to the laboratory schedule. Unique database constraints protect workstation/time holds, and session records are created and checked out as part of the corresponding booking transaction lifecycle.

## Known external dependencies

- Production PostgreSQL provisioning, credentials, TLS/network policy, backup storage, and recovery testing are deployment responsibilities.
- Email verification and delivery, password reset, camera QR support on client devices, and physical workstation access control are not implemented.
- `@payloadcms/figma` remains for generated image/admin compatibility; backend initialization no longer calls `buildFigmaConfig()` or requires `FIGMA_EID`.

## Validation commands

```sh
pnpm exec tsc --noEmit
pnpm migration:status
pnpm test:api
pnpm test:integration
pnpm build
```

`pnpm test:integration` writes data and must only target a disposable database; see [docs/TEST_RESULTS.md](docs/TEST_RESULTS.md) for its explicit opt-in and credentials. Database-dependent commands require a reachable PostgreSQL database and valid local environment variables. Do not interpret a skipped or blocked database command as a passing test.
