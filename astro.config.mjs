import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Keep CSS in external files so the Content-Security-Policy needs no inline allowance.
  build: { inlineStylesheets: 'never' },
  // No inlined scripts or data: URLs either, for the same reason.
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
