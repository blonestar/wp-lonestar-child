# Contributing

Create a focused branch from the latest `main`, keep the scaffold generic, update `CHANGELOG.md`, and open a pull request. Use conventional commit subjects and include build, PHP lint, and parent/child runtime evidence.

Run `npm ci`, `npm run check`, `npm run browsers`, PHP lint, and `git diff --check` before opening the pull request. Keep the parent-compatible CSS contract: standards-based nesting plus Autoprefixer and WordPress Browserslist targets. Do not add Tailwind, `postcss-import`, or `postcss-nested`.

Version changes belong only to release-preparation branches. Releases use `lonestar-child-vX.Y.Z`, asset `lonestar-child-X.Y.Z.zip`, and ZIP root `lonestar-child/`.
