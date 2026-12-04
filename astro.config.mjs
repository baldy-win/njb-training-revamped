// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://njbtraining.com',
  // Same URLs as the WordPress site: /services/, /about/ ...
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // main.css is small; putting it in each page saves a render-blocking request.
    inlineStylesheets: 'always',
  },
  // Downloaded from Google Fonts at build time and served from our own domain.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Montserrat',
      cssVariable: '--font-montserrat',
      weights: [500, 600, 700, 800],
      styles: ['normal'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Roboto',
      cssVariable: '--font-roboto',
      weights: [400, 500, 700],
      styles: ['normal'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') })],
});
