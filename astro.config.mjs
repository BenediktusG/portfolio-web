import { defineConfig } from 'astro/config';

// Fully static output. No UI framework, so the page ships plain HTML, CSS and one small script.
export default defineConfig({
  build: { inlineStylesheets: 'always' },
});
