// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Change this to your real address once the site is online (e.g. https://farrajo.com)
  site: 'https://farrajo-blog.netlify.app',
  integrations: [sitemap()],
});
