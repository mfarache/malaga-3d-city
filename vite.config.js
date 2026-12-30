import { defineConfig } from 'vite';

// Relative base so the built app works under any subpath
// (GitHub Pages serves it at /<repo>/).
export default defineConfig({
  base: './',
});
