// File operations for build-app.bat. All paths are relative to workbench-desktop.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  closeSync, copyFileSync, cpSync, lstatSync, mkdirSync, openSync,
  readFileSync, unlinkSync, writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const { RELEASE_TEMP: temp, WEBVIEW2_SDK: sdk, ZIG_EXE: zig } = process.env;
const release = 'zig-out/portico-release/bin';
const acceptance = 'zig-out/portico-acceptance/bin';
const exe = 'workbench-desktop.exe';
const loader = 'WebView2Loader.dll';
const license = 'WebView2-LICENSE.txt';
const guide = 'data/README-setup.txt';
const zip = 'workbench-desktop-windows-x64.zip';
const binaries = [exe, loader, license];
const entries = [...binaries, guide];
const obsolete = ['personal-workbench.exe', 'personal-workbench-windows-x64.zip'];
const loaderHash = '37996d81f0f3a13e93549f74f722fce25d70b00e93e4a470c34b75d7231bfd1d';

function directory(path) {
  const stat = lstatSync(path, { throwIfNoEntry: false });
  if (!stat) mkdirSync(path);
  else if (!stat.isDirectory()) throw new Error(`Not a regular directory: ${path}`);
}

// Refuse junctions, links and directories in place of managed output files.
function outputExists(path) {
  const stat = lstatSync(path, { throwIfNoEntry: false });
  if (!stat) return false;
  if (!stat.isFile() || stat.nlink !== 1) throw new Error(`Unsafe output: ${path}`);
  return true;
}

function bytes(path) {
  const stat = lstatSync(path);
  if (!stat.isFile() || stat.size === 0) throw new Error(`Empty or invalid file: ${path}`);
  return readFileSync(path);
}

function verify(path, expected) {
  if (digest(path) !== expected) {
    throw new Error(`SHA-256 mismatch: ${path}`);
  }
}

function digest(path) {
  return createHash('sha256').update(bytes(path)).digest('hex');
}

function prepare() {
  if (Number(process.versions.node.split('.')[0]) < 24) throw new Error('Use Node.js 24 or newer.');
  const version = execFileSync(zig, ['version'], { encoding: 'utf8' }).trim();
  if (version !== '0.17.1') throw new Error(`Use Zig 0.17.1, got ${version} from ${zig}`);
  const manifest = readFileSync(join(sdk, 'Microsoft.Web.WebView2.nuspec'), 'utf8');
  if (!/<version>\s*1\.0\.4370\.26\s*<\/version>/.test(manifest)) {
    throw new Error(`Use WebView2 SDK 1.0.4370.26: ${sdk}`);
  }
  verify(join(sdk, 'runtimes/win-x64/native', loader), loaderHash);
  console.log(`Zig ${version}; Node ${process.version}; WebView2 SDK: ${sdk}`);
  directory('.zig-cache');
  directory('zig-pkg');
  mkdirSync(temp);
}

function toolchain() {
  const actual = readFileSync(join(temp, 'pnpm-version.txt'), 'utf8').trim();
  const { packageManager } = JSON.parse(readFileSync('frontend/package.json', 'utf8'));
  if (`pnpm@${actual}` !== packageManager) throw new Error(`Use ${packageManager}, got pnpm@${actual}`);
  console.log(packageManager);
  // Resolve Scoop and other shims via Zig itself, not the location of the shim.
  const env = execFileSync(zig, ['env'], { encoding: 'utf8' });
  const match = /\.zig_exe = ("(?:[^"\\]|\\.)*")/.exec(env);
  if (!match) throw new Error('Could not locate zig_exe in zig env.');
  const home = dirname(JSON.parse(match[1]));
  cpSync(join(home, 'lib'), join(temp, 'lib'), { recursive: true, dereference: true });
}

function patch() {
  const std = join(temp, 'lib/std');
  const tls = readFileSync(join(std, 'crypto/tls/Client.zig'), 'utf8');
  if (!tls.includes('var client_auth_requested = false;')) throw new Error('Private TLS patch missing.');
  // Only change the Windows TCP bind mapping; other AFD status tables are unrelated.
  const path = join(std, 'Io/Threaded.zig');
  const source = readFileSync(path, 'utf8');
  const bind = /(^fn bindSocketIpAfd\([^\r\n]*\r?\n(?:(?!^\})[^\r\n]*\r?\n)*?^        \.SHARING_VIOLATION => return error\.AddressInUse,)(\r?\n)(        else => \|status\| return windows\.unexpectedStatus\(status\),)/gm;
  if (source.match(bind)?.length !== 1) throw new Error(`Unexpected bind mapping: ${path}`);
  writeFileSync(path, source.replace(bind, '$1$2        .ACCESS_DENIED => return error.AccessDenied,$2$3'));
}

function resetStages() {
  directory('zig-out');
  for (const bin of [release, acceptance]) {
    directory(dirname(bin));
    directory(bin);
    for (const name of [...binaries, 'workbench-desktop.pdb']) {
      const path = join(bin, name);
      if (outputExists(path)) unlinkSync(path);
    }
  }
}

function stage() {
  const licenseHash = digest(join(sdk, 'LICENSE.txt'));
  for (const bin of [release, acceptance]) {
    const file = join(bin, exe);
    const image = bytes(file);
    const pe = image.readUInt32LE(0x3c);
    // PE32+ AMD64, Windows GUI for distribution, console only for acceptance.
    if (image.readUInt16LE(0) !== 0x5a4d || image.readUInt32LE(pe) !== 0x4550 ||
        image.readUInt16LE(pe + 4) !== 0x8664 || image.readUInt16LE(pe + 24) !== 0x20b ||
        image.readUInt16LE(pe + 24 + 68) !== (bin === release ? 2 : 3)) {
      throw new Error(`Wrong Windows x64 executable or subsystem: ${file}`);
    }
    verify(join(bin, loader), loaderHash);
    verify(join(bin, license), licenseHash);
  }
  const pkg = join(temp, 'package');
  mkdirSync(join(pkg, 'data'), { recursive: true });
  copyFileSync('docs/README-setup.md', join(pkg, guide));
}

function install() {
  const archive = join(temp, zip);
  const tar = join(process.env.SystemRoot, 'System32/tar.exe');
  const names = execFileSync(tar, ['-tf', archive], { encoding: 'utf8' }).trimEnd().split(/\r?\n/);
  if (names.length !== entries.length || !entries.every(name => names.includes(name))) {
    throw new Error(`Unexpected ZIP contents: ${names.join(', ')}`);
  }
  const extracted = join(temp, 'verify');
  mkdirSync(extracted);
  execFileSync(tar, ['-xf', archive, '-C', extracted]);
  const sources = new Map(binaries.map(name => [name, join(release, name)]));
  sources.set(guide, 'docs/README-setup.md');
  sources.set(zip, archive);
  const hashes = new Map();
  for (const [name, source] of sources) {
    hashes.set(name, digest(source));
    if (name !== zip) verify(join(extracted, name), hashes.get(name));
  }

  // Preflight every replacement (including the guide) before changing any file.
  directory('dist');
  directory('dist/data');
  for (const name of [...sources.keys(), ...obsolete]) {
    const dest = join('dist', name);
    if (outputExists(dest)) closeSync(openSync(dest, 'r+'));
  }
  for (const [name, source] of sources) {
    const dest = join('dist', name);
    copyFileSync(source, dest);
    verify(dest, hashes.get(name));
  }
  for (const name of obsolete) {
    const dest = join('dist', name);
    if (outputExists(dest)) unlinkSync(dest);
  }
}

try {
  if (dirname(resolve(temp)) !== resolve('.zig-cache')) throw new Error('Invalid private cache path.');
  switch (process.argv[2]) {
    case 'prepare': prepare(); break;
    case 'toolchain': toolchain(); break;
    case 'patch': patch(); break;
    case 'reset-stages': resetStages(); break;
    case 'stage': stage(); break;
    case 'install': install(); break;
    default: throw new Error('Use scripts\\build-app.bat.');
  }
} catch (error) {
  console.error(`ERROR: ${error.message}`);
  process.exitCode = 1;
}
