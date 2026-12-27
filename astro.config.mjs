import { defineConfig } from 'astro/config';

const url = process.env.PUBLIC_URL ?? 'https://qeaengenharia.com.br';

export default defineConfig({
  site: url,
  base: new URL(url).pathname.replace(/\/?$/, '/'),
  build: { inlineStylesheets: 'always' },
});
