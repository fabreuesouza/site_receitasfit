// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ATENÇÃO: troque pela URL definitiva (domínio próprio ou *.pages.dev do Cloudflare Pages).
// Mantenha o mesmo valor em src/config.ts (SITE.url).
const SITE_URL = 'https://receitasfit-362.pages.dev';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory' },
  // A busca é noindex: fora do sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes('/busca/') })],
});
