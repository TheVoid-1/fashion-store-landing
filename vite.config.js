import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { config } from './src/shop-details.js';
import { render } from './src/render.js';

const renderPage = {
  name: 'render-from-config',
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      const manifest = JSON.parse(readFileSync(new URL('./src/images.json', import.meta.url)));
      return html
        .replace('%TITLE%', `${config.brand} clothing store`)
        .replace('%DESCRIPTION%', config.description)
        .replace('<!--app-->', render(manifest));
    },
  },
};

export default defineConfig({ plugins: [renderPage] });
