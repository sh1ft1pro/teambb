import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://sh1ft1pro.github.io',
  base: '/ShiftHQ', // Замени на имя своего нового репозитория, если оно будет другим
  integrations: [tailwind()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
    },
  },
});
