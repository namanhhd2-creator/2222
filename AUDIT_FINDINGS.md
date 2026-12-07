# Preliminary security audit (incomplete)

Source: https://github.com/miuuyy/codex-chatgpt-web
Source commit: `e32d3989bc26e84bc65d4397a318609acb21dfb2`
Target branch: `security-audit`

## Scope / status

This is a **partial source import**, NOT a complete mirror and NOT a certified-clean build. At present, 23 upstream source files have been imported for examination; the upstream tree has 357 blob files. No source code or installers have been executed as part of this review.

## Review priorities

1. **Automatic updates:** `launcher/electron/update.cjs` queries upstream GitHub releases and downloads/install assets. Verify checksum validation, signature model, redirect restrictions, asset origin and whether updates are enabled by default. A checksum hosted on the same release does not prove independence from a compromised publisher.
2. **Authenticated browser profile:** `launcher/electron/browser-host.cjs` reads/sets ChatGPT cookies during session and browser operations. Review all consumers and any paths that serialize, transmit or log these cookies.
3. **Remote code execution boundaries:** `launcher/electron/main.cjs`, `launcher/electron/update.cjs`, `launcher/electron/runtime-supervisor.cjs` and scripts can spawn processes. Review arguments, environment variables, downloaded binaries and shell use.
4. **Proxy settings:** `launcher/electron/tunnel-proxy.cjs` respects proxy environment variables; verify there are no unintended third-party endpoints or logging of credentials.
5. **Electron webviews:** `browser-host.cjs` explicitly configures `contextIsolation: true` and `nodeIntegration: false` in inspected sections; inspect remaining navigation, IPC, preload and partition logic.
6. **Build & release:** review `.github/workflows/` and all installer scripts before distributing binaries.

## Conclusions

No confirmed malware based on this limited static review, but no claim of safety is warranted. Do not authenticate your primary ChatGPT account or run installers from this snapshot pending full import, dependency analysis, isolation tests and follow-up review.
