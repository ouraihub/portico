import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const tar = join(process.env.SystemRoot, 'System32/tar.exe');
const script = join(import.meta.dirname, '../scripts/release-files.mjs');
const root = mkdtempSync(join(tmpdir(), 'workbench-zip-'));
const bin = join(root, 'zig-out/portico-release/bin');
const guide = 'data/README-setup.txt';
const entries = ['workbench-desktop.exe', 'WebView2Loader.dll', 'WebView2-LICENSE.txt', guide];
const zip = 'workbench-desktop-windows-x64.zip';

function install(extra = [], corrupt = false) {
  const temp = mkdtempSync(join(root, '.zig-cache/portico-'));
  const archive = join(temp, zip);
  execFileSync(tar, ['-acf', archive, '-C', bin, ...entries, ...extra]);
  if (corrupt) {
    const bytes = readFileSync(archive);
    // Flip a payload byte after the first ZIP local header, filename and extra field.
    const offset = 30 + bytes.readUInt16LE(26) + bytes.readUInt16LE(28);
    bytes[offset] ^= 0xff;
    writeFileSync(archive, bytes);
    const listing = execFileSync(tar, ['-tf', archive], { encoding: 'utf8' });
    assert.deepEqual(listing.trimEnd().split(/\r?\n/), entries);
  }
  const result = spawnSync(process.execPath, [script, 'install'], {
    cwd: root, env: { ...process.env, RELEASE_TEMP: temp }, encoding: 'utf8',
  });
  if (result.error) throw result.error;
  return { ...result, temp, archive };
}

try {
  mkdirSync(join(root, '.zig-cache'));
  mkdirSync(join(bin, 'data'), { recursive: true });
  mkdirSync(join(root, 'docs'));
  for (const name of entries) writeFileSync(join(bin, name), name);
  writeFileSync(join(root, 'docs/README-setup.md'), guide);
  writeFileSync(join(bin, 'extra.txt'), 'unexpected');

  const extra = install(['extra.txt']);
  assert.equal(extra.status, 1);
  assert.match(extra.stderr, /Unexpected ZIP contents/);
  assert.equal(existsSync(join(extra.temp, 'verify')), false);

  const damaged = install([], true);
  assert.equal(damaged.status, 1);
  assert.ok(existsSync(join(damaged.temp, 'verify')));

  writeFileSync(join(bin, guide), guide.toUpperCase());
  const wrong = install();
  assert.equal(wrong.status, 1);
  assert.match(wrong.stderr, /SHA-256 mismatch: .*README-setup\.txt/);
  assert.equal(existsSync(join(root, 'dist')), false);

  writeFileSync(join(bin, guide), guide);
  const good = install();
  assert.equal(good.status, 0, good.stderr);
  for (const name of entries) assert.equal(readFileSync(join(root, 'dist', name), 'utf8'), name);
  assert.deepEqual(readFileSync(join(root, 'dist', zip)), readFileSync(good.archive));
} finally {
  rmSync(root, { recursive: true, force: true });
}
