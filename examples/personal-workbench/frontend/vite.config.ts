import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  resolve: { alias: { $lib: fileURLToPath(new URL('./src/lib', import.meta.url)) } },
  plugins: [svelte(), {
    name: 'workbench-license-notices',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const licenses = bundle['licenses.txt'];
        if (licenses?.type !== 'asset') return;
        licenses.source = [licenses.source.toString(), ...[
          './src/lib/components/ui/LICENSE', './node_modules/tailwindcss/LICENSE',
        ].map(path => readFileSync(new URL(path, import.meta.url), 'utf8'))].join('\n\n');
      },
    },
  }],
  build: {
    outDir: '../src/assets',
    emptyOutDir: false,
    lib: { entry: 'src/main.ts', formats: ['es'], fileName: () => 'app.js' },
    license: { fileName: 'licenses.txt' },
  },
});
