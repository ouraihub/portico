import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

const base = process.argv[2] ?? 'http://127.0.0.1:8086';
const suffix = randomUUID();
const password = `WorkBench-${suffix}`;
let alice = '', bob = '';

async function request(path, { method = 'GET', body, cookie, origin = base, status = 200 } = {}) {
  const headers = {};
  if (method !== 'GET') headers.Origin = origin;
  if (cookie) headers.Cookie = cookie;
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const response = await fetch(base + path, { method, headers, redirect: 'manual', body: body === undefined ? undefined : JSON.stringify(body) });
  assert.equal(response.status, status, `${method} ${path}: ${response.status === status ? '' : await response.text()}`);
  return response;
}
async function data(path, opts) {
  return (await (await request(path, opts)).json()).data;
}
async function account(name) {
  const email = `${name}-${suffix}@example.test`;
  const username = `${name}-${suffix}`;
  const response = await request('/api/auth/register', { method: 'POST', status: 201, body: { name: username, email, password } });
  const header = response.headers.get('set-cookie');
  assert.ok(header.includes('HttpOnly') && header.includes('SameSite=Lax'));
  assert.equal((await response.json()).data.email, email);
  return [header.split(';')[0], email, username];
}

assert.equal((await request('/personal-workbench', { status: 303 })).headers.get('location'), '/login');
await request('/api/workspace', { status: 401 });
const a = await account('alice');
alice = a[0];
[bob] = await account('bob');
await request('/personal-workbench', { cookie: alice });
await request('/api/auth/login', { method: 'POST', status: 401, body: { email: a[1], password: 'wrong-password' } });
const login = await request('/api/auth/login', { method: 'POST', cookie: alice, body: { email: a[1].toUpperCase(), password, remember: true } });
assert.ok(login.headers.get('set-cookie').includes('Max-Age=604800'));
await request('/api/auth/me', { cookie: alice, status: 401 });
alice = login.headers.get('set-cookie').split(';')[0];
assert.equal((await data('/api/auth/me', { cookie: alice })).email, a[1]);
const byName = await request('/api/auth/login', { method: 'POST', cookie: alice, body: { identifier: ` ${a[2]} `, password } });
alice = byName.headers.get('set-cookie').split(';')[0];
assert.equal((await data('/api/auth/me', { cookie: alice })).email, a[1]);
await request('/api/auth/login', { method: 'POST', status: 401, body: { identifier: a[2], password: 'wrong-password' } });
await request('/api/auth/register', { method: 'POST', status: 409, body: { email: `other-${suffix}@example.test`, name: a[2], password } });
await request('/api/auth/register', { method: 'POST', status: 400, body: { email: `other-${suffix}@example.test`, name: a[1], password } });
await request('/api/projects', { cookie: alice, method: 'POST', body: { name: '拒绝跨来源写入' }, origin: 'https://elsewhere.example.test', status: 403 });

const post = (path, body, cookie = alice) => data(path, { method: 'POST', status: 201, body, cookie });
const patch = (path, body, cookie = alice) => data(path, { method: 'PATCH', body, cookie });
const project = await post('/api/projects', { name: '项目' });
const task = await post('/api/tasks', { title: '进行中任务', project: project.id, status: '进行中', dueDate: '2031-05-14', dueTime: '12:00' });
const route = `/api/tasks/${task.id}`;
assert.equal(task.status, '进行中');
await request(route, { cookie: bob, method: 'PATCH', status: 404, body: { title: '他人任务' } });
await request('/api/tasks', { cookie: bob, method: 'POST', status: 404, body: { title: '他人项目', project: project.id } });
let changed = await patch(route, { status: '已完成' });
assert.equal(changed.statusBeforeCompletion, '进行中');
assert.equal(changed.completedOn, (await data('/api/workspace', { cookie: alice })).today);
assert.equal((await patch(route, { status: '已完成' })).completedOn, changed.completedOn);
changed = await patch(route, { restore: true, dueDate: null });
assert.equal(changed.status, '进行中');
assert.equal(changed.dueDate, null);
assert.equal(changed.dueTime, null);
assert.equal(changed.title, task.title);
await request('/api/tasks/batch-status', { cookie: alice, method: 'PATCH', status: 404, body: { ids: [task.id, randomUUID()], status: '已完成' } });
assert.equal((await data('/api/tasks', { cookie: alice })).find(t => t.id === task.id).status, '进行中');
await request(`/api/projects/${project.id}`, { cookie: alice, method: 'DELETE', status: 204 });
assert.equal((await data('/api/tasks', { cookie: alice })).find(t => t.id === task.id).project, '');

const clock = await data('/api/workspace', { cookie: alice });
const utc = (date, time) => Date.parse(`${date}T${time}:00Z`) / 1000 - clock.utcOffsetMinutes * 60;
const ack = (task, cookie = alice, status = 204) => request(`/api/tasks/${task.id}/reminder-ack`, {
  cookie, status, method: 'PUT', body: { version: task.reminderVersion, at: task.reminderAt },
});
assert.ok(Math.abs(clock.serverTime - Date.now() / 1000) < 30);
const dateOnly = await post('/api/tasks', { title: '仅日期', dueDate: '2031-05-14' });
assert.equal(dateOnly.reminderAt, null);
await request('/api/tasks', { cookie: alice, method: 'POST', status: 400, body: { title: '缺少钟点', dueDate: '2031-05-14', reminderMinutes: 0 } });
await request('/api/tasks', { cookie: alice, method: 'POST', status: 400, body: { title: '无效提前量', dueDate: '2032-02-29', dueTime: '00:05', reminderMinutes: 2 } });
const future = await post('/api/tasks', { title: '跨日提醒', dueDate: '2096-02-29', dueTime: '00:05', reminderMinutes: 15 });
assert.equal(future.dueAt, utc('2096-02-29', '00:05'));
assert.equal(future.reminderAt, future.dueAt - 900);
await ack(future, alice, 409);
const interview = await post('/api/tasks', { title: '面试提醒', dueDate: '2020-05-14', dueTime: '16:30', reminderMinutes: 0 });
const interviewUrl = `/api/tasks/${interview.id}`;
assert.equal(interview.reminderAt, utc('2020-05-14', '16:30'));
await ack(interview, bob, 404);
await ack(interview);
await ack(interview);
const confirmed = (await data('/api/workspace', { cookie: alice })).workspace.tasks.find(t => t.id === interview.id);
assert.equal(confirmed.reminderAcknowledged, true);
assert.equal((await patch(interviewUrl, { title: '只改标题' })).reminderAcknowledged, true);
const moved = await patch(interviewUrl, { dueTime: '16:40' });
assert.equal(moved.reminderAt, interview.reminderAt + 600);
assert.equal(moved.reminderAcknowledged, false);
await ack(interview, alice, 409);
await patch(interviewUrl, { status: '已完成' });
await ack(moved, alice, 409);
const clearedReminder = await patch(interviewUrl, { dueDate: null });
assert.equal(clearedReminder.reminderMinutes, null);
assert.equal(clearedReminder.reminderAt, null);
await request(interviewUrl, { cookie: alice, method: 'DELETE', status: 204 });
await ack(moved, alice, 404);

const file = Buffer.alloc(512 * 1024, 0xa7);
const entry = await post('/api/entries', { kind: 'files', title: '归档', fileName: '附件.bin', attachmentBase64: file.toString('base64') });
assert.equal(entry.hasAttachment, true);
assert.ok(!Object.hasOwn(entry, 'attachmentBase64'));
const attachmentPath = `/api/entries/${entry.id}/attachment`;
await request(attachmentPath, { cookie: bob, status: 404 });
await patch(`/api/entries/${entry.id}`, { detail: '只更新元数据' });
let attachment = await request(attachmentPath, { cookie: alice });
assert.match(attachment.headers.get('content-disposition'), /^attachment/);
assert.deepEqual(Buffer.from(await attachment.arrayBuffer()), file);
await request(`/api/entries/${entry.id}`, { cookie: alice, method: 'PATCH', status: 413, body: { fileName: '超限', attachmentBase64: Buffer.alloc(file.length + 1).toString('base64') } });
await patch(`/api/entries/${entry.id}`, { fileName: '替换.bin', attachmentBase64: 'AAE=' });
attachment = await request(attachmentPath, { cookie: alice });
assert.deepEqual(Buffer.from(await attachment.arrayBuffer()), Buffer.from([0, 1]));

await request('/api/appointments', { cookie: alice, method: 'POST', status: 400, body: { title: '无效时间', date: '2031-05-14', time: '11:00', endTime: '10:00' } });
await post('/api/appointments', { title: '日程', date: '2031-05-14', time: '10:00', endTime: '11:00', scope: 'team' });
const message = await post('/api/messages', { text: '讨论' });
for (let i = 0; i < 2; i++) assert.equal((await data(`/api/messages/${message.id}/like`, { cookie: alice, method: 'PUT', body: { liked: true } })).liked, true);
const settings = { name: '验收工作台', compact: true, notifications: { tasks: true, messages: false, email: false }, startInCalendar: true };
assert.deepEqual(await data('/api/settings', { method: 'PUT', cookie: alice, body: settings }), settings);
const resetName = { ...settings, name: '' };
assert.deepEqual(await data('/api/settings', { method: 'PUT', cookie: alice, body: resetName }), resetName);
assert.equal((await data('/api/workspace', { cookie: alice })).workspace.name, '');

const legacy = { projects: [{ id: 'p1', name: '旧项目', detail: '' }], tasks: [{ id: 't1', project: 'p1', title: '旧任务', status: '已完成', priority: '普通', createdOn: '2025-01-01', completedOn: '2025-01-02' }], schedule: [], files: [], reviews: [], notes: [], people: [], name: '旧工作台', compact: false };
const importOptions = { method: 'POST', cookie: alice, body: legacy };
const first = (await data('/api/workspace/import', importOptions)).workspace;
const again = (await data('/api/workspace/import', importOptions)).workspace;
assert.equal(again.tasks.length, first.tasks.length);
assert.equal(first.tasks.find(t => t.title === '旧任务').completedOn, '2025-01-02');
assert.equal(first.tasks.find(t => t.title === '旧任务').project, first.projects.find(p => p.name === '旧项目').id);
await request('/api/workspace/import', { ...importOptions, status: 400, body: { ...legacy, projects: [{ id: 'bad', name: '回滚项目' }], tasks: [{ ...legacy.tasks[0], project: 'bad', dueDate: 'invalid' }] } });
assert.ok(!(await data('/api/projects', { cookie: alice })).some(p => p.name === '回滚项目'));
const separate = (await data('/api/workspace', { cookie: bob })).workspace;
assert.equal(separate.tasks.length + separate.projects.length + separate.files.length + separate.schedule.length + separate.messages.length, 0);
await request('/api/auth/logout', { method: 'POST', cookie: alice, status: 204 });
await request('/api/auth/me', { cookie: alice, status: 401 });
console.log('Workbench HTTP: authentication, account isolation, task transitions, batch rollback, attachments, records, import and logout passed.');
