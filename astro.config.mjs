import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://logo3d.vn',
  integrations: [sitemap()],
});
