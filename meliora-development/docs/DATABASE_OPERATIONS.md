# PostgreSQL backup and restore

These procedures use PostgreSQL's native custom-format tools. Store backups in access-controlled, encrypted storage separate from the database host. Never commit backup files or connection strings. Test recovery in a separate database before relying on a backup.

## Backup

Set `DATABASE_URL` in the current PowerShell process from the approved secret store or local `.env` without printing it. Then:

```powershell
$backupDirectory = 'D:\MelioraBackups'
New-Item -ItemType Directory -Force -Path $backupDirectory | Out-Null
$backupPath = Join-Path $backupDirectory ("meliora-{0}.dump" -f (Get-Date -Format 'yyyyMMdd-HHmmss'))
pg_dump --format=custom --no-owner --file=$backupPath $env:DATABASE_URL
if ($LASTEXITCODE -ne 0) { throw 'PostgreSQL backup failed.' }
pg_restore --list $backupPath | Select-Object -First 20
```

Apply the organization's retention policy to encrypted copies and keep the encryption key separately. For production, schedule backups and enable provider-supported point-in-time recovery where available.

## Restore to a separate database

1. Stop application writes or choose a separate recovery target.
2. Provision an empty PostgreSQL database and set `DATABASE_URL` to that target. Verify the target carefully before proceeding.
3. Inspect the archive and restore it:

   ```powershell
   pg_restore --list 'D:\MelioraBackups\meliora-YYYYMMDD-HHMMSS.dump'
   pg_restore --no-owner --exit-on-error --dbname=$env:DATABASE_URL 'D:\MelioraBackups\meliora-YYYYMMDD-HHMMSS.dump'
   if ($LASTEXITCODE -ne 0) { throw 'PostgreSQL restore failed.' }
   ```

4. Verify the restored database with `pnpm migration:status`, `pnpm dev`, `GET /api/health`, and read-only checks of expected collection counts.
5. Run CRUD and integration checks in the recovery environment before directing application traffic to it.

Do not use `pg_restore --clean` against a live or unverified database. A recovery exercise should document archive checksum, restore duration, validation results, and any missing external assets. PostgreSQL backups do not include media stored outside PostgreSQL; back up the configured media storage separately if it is enabled.

## Migration and recovery policy

- Create migrations with `pnpm migration:create <name>` and review the generated files.
- Apply pending migrations with `pnpm migration:up`; check state with `pnpm migration:status`.
- Take a verified backup before production schema changes. Prefer forward fixes over rollback when a migration has already altered production data.
- `pnpm migration:down`, `pnpm payload migrate:refresh`, `pnpm payload migrate:reset`, and `pnpm payload migrate:fresh` can remove or reverse schema/data. Do not run these against production without an approved recovery plan and target verification.
- Record the application release, migration status, backup identifier, and restore test evidence for each production release.
