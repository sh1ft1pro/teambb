import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://github.io',
  base: '/teambb',
  integrations: [tailwind()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
    },
  },
});
