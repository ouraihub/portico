import { existsSync, readdirSync, unlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';
import { groups } from './src/gallery/catalog.js';

const chunkName = /^[\w-][\w.-]*\.js$/;

function escape(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

export function galleryBuild(): Plugin {
  return {
    name: 'portico-gallery',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const ids = new Set<string>();
        const sections = groups.map(group => {
          const entries = group.cases.map(item => {
            if (ids.has(item.id) || !existsSync(fileURLToPath(new URL(`./src/gallery/cases/${item.id}.svelte`, import.meta.url)))) {
              throw new Error(`Duplicate catalog entry or missing demo: ${item.id}`);
            }
            ids.add(item.id);
            const commands = item.commands.length ? `<pre class="gallery-source"><code>${escape(item.commands.join('\n'))}</code></pre>` : '<p>使用案例中的 Tailwind CSS 工具类。</p>';
            const config = item.viteConfig ? `<p>使用 Vite 库模式时，将以下选项合并到 <code>vite.config.ts</code>。</p><pre class="gallery-source wrapped"><code>${escape(item.viteConfig)}</code></pre>` : '';
            return `<li><details><summary>${escape(item.name)}</summary><p>${escape(item.description)}</p>${commands}${config}<a class="gallery-link" href="${escape(item.docs)}">官方用法与依赖</a></details></li>`;
          });
          return `<details><summary>${escape(group.name)}（${entries.length}）</summary><ul>${entries.join('\n')}</ul></details>`;
        });
        if (ids.size !== 66) throw new Error(`Expected 66 gallery cases, found ${ids.size}`);

        for (const [name, output] of Object.entries(bundle)) {
          if (name !== 'app.js' && name !== 'licenses.txt' && !(output.type === 'chunk' && name.startsWith('chunks/'))) {
            throw new Error(`Asset has no Zig route: ${name}`);
          }
        }
        this.emitFile({ type: 'asset', fileName: 'catalog.html', source: `<section class="gallery-fallback" aria-label="组件目录与安装方式">${sections.join('\n')}</section>\n` });
        const assets = Object.keys(bundle).filter(name => name.startsWith('chunks/')).sort();
        const entries = assets.map(name => {
          const basename = name.slice('chunks/'.length);
          if (!chunkName.test(basename)) throw new Error(`Unexpected gallery chunk: ${name}`);
          return `    .{ "${basename}", @embedFile("${name}") },`;
        });
        const source = 'const std = @import("std");\n\npub const chunks = std.StaticStringMap([]const u8).initComptime(.{\n' + entries.join('\n') + '\n});\n';
        this.emitFile({ type: 'asset', fileName: 'chunks.zig', source });
      },
    },
    writeBundle(_, bundle) {
      const directory = new URL('../src/assets/chunks/', import.meta.url);
      for (const file of readdirSync(directory)) {
        if (chunkName.test(file) && !bundle[`chunks/${file}`]) unlinkSync(new URL(file, directory));
      }
    },
  };
}
