# Flux

Flux is a pnpm workspace managed by Turborepo. S00 establishes only the executable
foundation; database schema, migrations, and product functionality are intentionally
deferred to their dedicated specs.

## Supported toolchain

- Node.js 22 LTS only (`.nvmrc` and `engines` are authoritative).
- pnpm 10.15.1 only, activated through Corepack.
- One root `pnpm-lock.yaml`; workspace lockfiles are forbidden.

```powershell
corepack enable
pnpm --version
pnpm install --frozen-lockfile
pnpm verify
```

The `pnpm --version` command must report `10.15.1`. Do not use a globally installed
pnpm to generate or update the lockfile.

## Development

```powershell
pnpm dev
pnpm --filter @flux/web dev
pnpm --filter @flux/api dev
```

The API health check is available at `http://localhost:3001/health` and returns
`{"status":"ok"}`.

The API uses Nest 12's ESM packages through Node 22's `--experimental-require-module`
flag in its production start script; Node 22 is therefore a hard requirement.

## Dependencies and workspace rules

Run every installation from the repository root. Never run package-manager commands
inside `apps/*` or `packages/*`.

```powershell
pnpm --filter @flux/web add <package>
pnpm --filter @flux/api add -D <package>
pnpm --filter @flux/web remove <package>
```

Workspace packages must be referenced with `workspace:*`; package names must never be
resolved through the registry or a physical relative path. A dependency change requires
an intentional, reviewed root lockfile update in the same PR.

## Pull-request gate

Before opening a PR, rebase onto current `origin/main`, install with the frozen lockfile,
and run `pnpm verify`. The required GitHub Actions checks are `quality gate` and
`security gate`. `main` must require both checks, one approval, an up-to-date branch,
and no direct pushes; repository administrators must configure these branch-protection
settings in GitHub because they cannot be represented by repository files.
