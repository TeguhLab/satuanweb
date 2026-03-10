import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://your-username.github.io',
  base: '/melastomataceae-archive',
  integrations: [
    tailwind({
      configFile: './tailwind.config.mjs',
      applyBaseStyles: false
    }),
    mdx()
  ],
  output: 'static',
  build: {
    format: 'directory'
  },
  markdown: {
    shikiConfig: {
      theme: 'github-light'
    }
  }
});
