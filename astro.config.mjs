// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/guides/deploy/github/
export default defineConfig({
  site: 'https://dly77915-glitch.github.io',
  base: '/ba_portfolio',
  output: 'static',
  // Only explicitly referenced media routes are published; legacy public/ is not copied.
  publicDir: './public-ui',
  trailingSlash: 'always',
  build: {
    // Ensure assets use base-relative paths
    assets: '_assets',
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'vi'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
