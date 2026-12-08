// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Portable build settings.
 *
 * BASE_PATH  Path the site is served from. Default "/d3x-website/" (GitHub Pages project site).
 *            Use "/" for root hosting (e.g. Hostinger public_html).
 * SITE_URL   Public origin, used for canonical URLs, Open Graph, sitemap and robots.txt.
 *            The GitHub Pages workflow sets it from actions/configure-pages, so no host is hard-coded here.
 */
const rawBase = process.env.BASE_PATH ?? '/d3x-website/';
const base = ('/' + rawBase.replace(/^\/+|\/+$/g, '') + '/').replace(/\/+/g, '/');
const site = (process.env.SITE_URL ?? 'http://localhost:4321').replace(/\/+$/, '');

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  devToolbar: { enabled: false },
});
