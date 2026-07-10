# Lonestar Child

Reusable boilerplate child theme for the `lonestar` parent framework. Keep this repository generic; create a project fork for client-specific work.

- Repository: [blonestar/wp-lonestar-child](https://github.com/blonestar/wp-lonestar-child)
- Parent theme: [blonestar/wp-lonestar](https://github.com/blonestar/wp-lonestar)

## Requirements

- WordPress 7.0+
- PHP 8.2+
- Node.js 22.12+
- npm 10+
- installed parent folder `lonestar`

## Development

```bash
npm ci
npm run check
npm run browsers
```

The child has an independent Vite entry and build. Set `LONESTAR_CHILD_VITE_DEV=true` to use the development server on port `3001`.

## CSS toolchain

The boilerplate mirrors the parent CSS contract while remaining independently buildable:

- write native CSS and standards-based nesting;
- `postcss-nesting` flattens nesting before Autoprefixer runs;
- Autoprefixer uses the official WordPress Browserslist profile;
- Vite handles CSS `@import` and production bundling.

`postcss` remains necessary as the plugin runner. `postcss-import` and Sass-like `postcss-nested` are deliberately absent. Tailwind must not be added to this boilerplate or project forks based on it; use `theme.json`, CSS custom properties, block styles, and project CSS instead.

Browserslist controls CSS prefixing. It does not automatically set Vite's JavaScript transform target.

## Framework extension points

- `blocks/acf/` for ACF blocks;
- `blocks/native/` for static or dynamic Gutenberg/JavaScript blocks;
- `blocks/php-only/` for WordPress 7 PHP-only blocks;
- `modules/` for reusable child modules.

A child block with the same registered block name as a parent block wins discovery and registration. See the parent developer guide for the exact block contracts.

`Update URI: false` is intentional: project forks must never be overwritten by boilerplate updates.
