import { readdirSync, writeFileSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const output = fileURLToPath(new URL('../src/assets/', import.meta.url));
const mime = {
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
};
const files = readdirSync(output, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => relative(output, join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
  .sort();
if (!files.includes('index.html') || !files.includes('bridge.js')) {
  throw new Error('Incomplete desktop SPA output');
}
const entries = files.filter(name => name !== 'index.html').map(name => {
  const type = mime[extname(name)];
  const immutable = /^_app\/immutable\/(?:[\w-]+\/)*[\w.-]+\.(js|css)$/.test(name);
  if (!type || (!immutable && !['bridge.js', '_app/version.json', '_app/env.js'].includes(name))) {
    throw new Error(`No embedded route for ${name}`);
  }
  return `    .{\n        .path = "/${name}",\n        .mime = "${type}",\n        .bytes = @embedFile("${name}"),\n        .cache_control = ${immutable ? 'immutable' : '"no-store"'},\n    },`;
});
writeFileSync(`${output}/chunks.zig`, [
  '// Generated from SvelteKit adapter-static output. Do not edit.',
  'const Asset = @import("portico_desktop").Asset;',
  'const immutable = "public, max-age=31536000, immutable";',
  'pub const chunks = [_]Asset{', ...entries, '};', '',
].join('\n'));
