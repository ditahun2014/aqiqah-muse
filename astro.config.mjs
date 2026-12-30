// @ts-check
import { defineConfig } from 'astro/config';
import { baseUrl } from './src/data/base.mjs';

// Diarahkan ke PageSpeed 100: output statis murni, semua CSS di-inline
// ke HTML, HTML dikompresi, dan tidak ada JavaScript yang dikirim.
export default defineConfig({
  site: baseUrl,
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
});
