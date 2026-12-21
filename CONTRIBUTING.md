# Contribute and release

## Local verification

Run all commands from the repository root.
Run `bin/check-local` before you open a pull request.

```sh
bin/check-local
```

`bin/check-local` installs dependencies with `npm ci`, lints with `npx ray lint`, builds with `npx ray build -e dist`, type-checks with `npx tsc --noEmit`, and runs `bun test`.

## Release to the Raycast Store

Raycast Store submissions run interactively through the Raycast CLI rather than automated GitHub Actions workflows.
This repository keeps GitHub Actions off for non-release CI.

Test a release locally without publishing:

```sh
bin/release-local --dry-run
```

Publish from a clean `main` branch that matches `origin/main`:

```sh
bin/release-local
```

`bin/release-local` verifies the branch state, runs `bin/check-local`, and invokes `npm run publish` to run `npx @raycast/api@latest publish`.
