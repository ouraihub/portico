import type { Component } from 'svelte';

const examples = import.meta.glob<Component>('./cases/*.svelte', { import: 'default' });
const sources = import.meta.glob<string>('./cases/**/*.{svelte,ts}', { query: '?raw', import: 'default' });

export function loadExample(id: string) {
  return examples[`./cases/${id}.svelte`]();
}

export function listSourceFiles(id: string) {
  const main = `./cases/${id}.svelte`;
  return [main, ...Object.keys(sources).filter(path => path.startsWith(`./cases/${id}/`))];
}

export function loadSource(path: string) {
  return sources[path]();
}
