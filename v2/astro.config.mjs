import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://tolmachov.dev',
  integrations: [
    sitemap({
      lastmod: new Date(),
      filter: (page) => page !== 'https://tolmachov.dev/work/', // redirects to the home page
    }),
  ],
  build: {
    inlineStylesheets: 'always',
  },
  output: 'static',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
