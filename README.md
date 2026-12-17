# BBE — Development workspace project

This repository is a small project for developing and testing BBE workspace diagnostics.
Each developer opens a personal GitHub Codespace associated with this repository; the
environment belongs to that developer's own GitHub account.

## Start developing

- Open the repository in GitHub Codespaces and review its machine and billing settings.
- In the terminal, run `npm test` to execute the project's tests.
- Run `npm run inspect` to inspect the local development runtime.
- Edit `src/workspace.mjs` and add tests under `tests/`.

The dev container uses Debian and Node.js 24 with no third-party dependencies, background
services, external network probes, or public forwarded ports. The post-create step only
runs tests. Stop the Codespace when you finish; personal GitHub free usage is limited,
and chargeable usage depends on the account's billing settings.

Codespaces is for development and testing of this project, not general-purpose hosting
or network tunneling. Do not enter credentials into the repository.
