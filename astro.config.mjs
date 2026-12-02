import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://yaka-tea.github.io',
  integrations: [mdx()],
});