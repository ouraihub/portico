import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  plugins: [svelte()],
  build: {
    outDir: 'generated',
    lib: { entry: 'dialog/mount.ts', formats: ['es'], fileName: () => 'delete-dialog.js' },
    minify: true,
    license: { fileName: 'licenses.md' },
    rolldownOptions: {
      output: { postBanner: '/* See /users/assets/delete-dialog-licenses.txt for license notices. */' },
    },
  },
});
