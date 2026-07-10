# Lonestar Child Agent Guide

- This repository is a reusable child-theme boilerplate and fixture for the `lonestar` parent framework.
- The canonical public repository is `blonestar/wp-lonestar-child`; the installed theme folder remains `lonestar-child`.
- Keep client content and integrations out of this repository.
- The required parent folder and `Template` value are both `lonestar`.
- Child blocks may use `blocks/acf`, `blocks/native`, or `blocks/php-only`; the parent owns their discovery and child-over-parent priority.
- Requirements are Node.js 22.12+, npm 10+, WordPress 7.0+, and PHP 8.2+.
- Use standards-based CSS nesting through `postcss-nesting`; Autoprefixer targets the WordPress Browserslist profile. Use `npm run browsers` to inspect it.
- Vite handles CSS imports. Do not add `postcss-import`, Sass-like `postcss-nested`, or Tailwind packages/configuration/directives/utilities.
- Run `npm ci`, `npm run check`, PHP lint, and `git diff --check` before handoff.
- Keep `dist/` tracked and include it in release packages.
- Do not add runtime auto-update code; `Update URI: false` protects downstream forks.
- Do not commit, push, tag, publish, or activate themes unless explicitly requested.
