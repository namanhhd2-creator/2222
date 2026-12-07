# Security review and build status

## Provenance and completeness

- Source repository: `miuuyy/codex-chatgpt-web`
- Pinned upstream commit: `e32d3989bc26e84bc65d4397a318609acb21dfb2`
- All **357 of 357 upstream files** exist in this repository, including the hash-verified `assets/demo.gif`.
- Before documentation and metadata edits: 344 files matched upstream Git blob SHA, 13 files were intentionally modified.
- This is an independent source fork. It has **not** been certified free of malware or verified with a production ChatGPT login.

## Changes made to reduce risk

- Disable remote update checks and installation in `launcher/electron/update.cjs`.
- Disable executing downloaded updater jobs in `launcher/electron/update-worker.cjs`.
- Disable original remote installer helpers: `scripts/install.sh`, `scripts/install-launcher.sh`, and `scripts/install-launcher.ps1`.
- Prevent `launcher/electron/browser-host.cjs` from importing external-browser cookies or storage through `installPasskeyLogin`. This changes passkey-transfer behavior.
- Disable automatic release publication through `.github/workflows/release.yml`.
- Remove direct links to upstream binary downloads from translated README files.
- Replace CI with read-only verification and unsigned Windows package build. GitHub checkout does not retain credentials. The one-off GitHub write-capable workflow used for importing a GIF was removed.

## Checks actually performed

The `security-audit` GitHub Actions verification on commit `8893d6fb90286e7138dc5dcea434486b0686acbe` ran:

- Root and launcher TypeScript typechecks — successful.
- Root runtime bundle build — successful.
- Launcher UI build — successful.
- Selected core and launcher smoke unit tests — successful.

The original full launcher test command failed because existing legacy tests assert that disabled update, installer and passkey transfer features still work. Those obsolete tests have **not** been rewritten and should not be represented as passing.

The Windows packaging job successfully produced an NSIS Windows .exe in the first run, but its artifact upload failed because CI looked in `launcher/release` while the packager writes to `launcher/artifacts`. The workflow has been corrected to upload `launcher/artifacts/*.exe`. The actual uploaded artifact must be verified in the latest workflow run:
https://github.com/namanhhd2-creator/2222/actions

## Risks / limitations

- Regular authenticated ChatGPT sessions and cookies are still necessarily handled by the app; eliminating all cookie access would prevent signed-in use.
- Proxy, tunnel-client, local runtime process spawning, browser automation, and network connectivity remain because they are intrinsic to the app and have not been exhaustively audited.
- Dependency vulnerability audit, sandboxed adversarial testing, complete data-flow review, Windows installation smoke tests, and signed binary verification have not been completed.
- A successful build or selected unit tests does **not** demonstrate absence of backdoors.
- Windows package artifacts are **unsigned test builds**. Do not use a primary or sensitive account for initial experimentation.

## How to build from source

Bun `1.4.0` is pinned. Start in a separate test environment:

```bash
git clone https://github.com/namanhhd2-creator/2222.git
cd 2222
bun install --frozen-lockfile --ignore-scripts
bun run typecheck
bun run build
```

For the launcher, install its dependencies and then build the renderer:

```bash
cd launcher
bun install --frozen-lockfile
bun run build
```

The Electron desktop package needs a platform-specific runtime and packaging step; see the checked CI workflow for the Windows process. Do not assume a successful build means a functional login/session or tested executable.
