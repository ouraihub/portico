// Exercise the staged server using a private SQLite database and loopback port.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const desktop = process.argv[3] === 'desktop';
const executable = resolve(process.argv[2]);
const host = '127.0.0.1';

// The desktop acceptance server reports its bound port. The independent
// web example takes its port from the environment instead.
async function freePort() {
  const server = createServer().listen(0, host);
  await once(server, 'listening');
  const { port } = server.address();
  await new Promise((done) => server.close(done));
  return port;
}

let port = desktop ? 0 : await freePort();
const cwd = await mkdtemp(join(tmpdir(), 'workbench-smoke-'));
const env = { ...process.env, PORTICO_TEST_DATA_DIR: cwd, PORTICO_TEST_PORT: '0',
  PORTICO_PREVIEW_PORT: String(port), PORTICO_DB_PATH: 'workbench.db' };
delete env.PORTICO_ORIGIN;
delete env.PORTICO_SECURE_COOKIE;
delete env.PORTICO_UTC_OFFSET_MINUTES;
const child = spawn(executable, desktop ? ['--serve-only'] : [], {
  cwd, env, windowsHide: true, stdio: ['ignore', 'ignore', 'pipe'],
});
let startup = '';
let failure;
child.on('error', error => { failure = error; });
child.stderr.on('data', chunk => {
  startup = (startup + chunk).slice(-4096);
  if (!port) port = Number(/listening_port=(\d+)\r?\n/.exec(startup)?.[1] ?? 0);
});
const closed = new Promise(done => child.once('close', done));
try {
  const deadline = Date.now() + 15000;
  for (;;) {
    if (failure) throw failure;
    if (child.exitCode !== null) throw Error(`Server exited ${child.exitCode}: ${startup}`);
    if (Date.now() >= deadline) throw Error(`Server startup timeout: ${startup}`);
    if (port) {
      const response = await fetch(`http://${host}:${port}/login`, {
        redirect: 'error', signal: AbortSignal.timeout(3000),
      }).catch(error => {
        if (error.cause?.code !== 'ECONNREFUSED') throw error;
      });
      if (response) {
        if (!response.ok || !(await response.text()).includes('id="personal-workbench"')) {
          throw Error(`Unexpected workbench login response: ${response.status}`);
        }
        break;
      }
    }
    await delay(100);
  }
  console.log('Isolated workbench /login smoke passed.');
} finally {
  if (child.exitCode === null && child.pid) child.kill();
  await closed;
  await rm(cwd, { recursive: true, force: true, maxRetries: 3 });
}
