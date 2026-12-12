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

assert.match((await request('/personal-workbench')).headers.get('cache-control'), /no-store/);
await request('/login');
await request('/api/auth/me', { status: 401 });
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
for (const invalid of [{ status: '待办' }, { priority: '普通' }, { status: 'TODO' }, { priority: 'high ' }]) {
  await request('/api/tasks', { cookie: alice, method: 'POST', status: 400, body: { title: '无效枚举', ...invalid } });
}
const task = await post('/api/tasks', { title: '进行中任务', project: project.id, status: 'in_progress', priority: 'high', dueDate: '2031-05-14', dueTime: '12:00' });
const route = `/api/tasks/${task.id}`;
assert.equal(task.status, 'in_progress');
assert.equal(task.priority, 'high');
await request(route, { cookie: bob, method: 'PATCH', status: 404, body: { title: '他人任务', revision: task.revision } });
await request('/api/tasks', { cookie: bob, method: 'POST', status: 404, body: { title: '他人项目', project: project.id } });
const review = await patch(route, { status: 'in_review', revision: task.revision });
assert.equal(review.status, 'in_review');
let changed = await patch(route, { status: 'completed', revision: review.revision });
assert.equal(changed.revision, review.revision + 1);
await request(route, { cookie: alice, method: 'PATCH', status: 409, body: { title: '过期任务', revision: task.revision } });
await request(route, { cookie: alice, method: 'DELETE', status: 409, body: { revision: task.revision } });
assert.equal(changed.statusBeforeCompletion, 'in_review');
assert.equal(changed.completedOn, (await data('/api/workspace', { cookie: alice })).today);
const completedOn = changed.completedOn;
changed = await patch(route, { status: 'completed', revision: changed.revision });
assert.equal(changed.completedOn, completedOn);
changed = await patch(route, { restore: true, dueDate: null, revision: changed.revision });
assert.equal(changed.status, 'in_review');
assert.equal(changed.statusBeforeCompletion, null);
assert.equal(changed.completedOn, null);
assert.equal(changed.dueDate, null);
assert.equal(changed.dueTime, null);
assert.equal(changed.title, task.title);
const other = await post('/api/tasks', { title: '批量任务' });
assert.equal(other.status, 'todo');
assert.equal(other.priority, 'normal');
const batchRoute = '/api/tasks/batch-status';
const current = { id: changed.id, revision: changed.revision };
await request(batchRoute, { cookie: alice, method: 'PATCH', status: 404, body: { items: [current, { id: randomUUID(), revision: 1 }], status: 'completed' } });
const [completed, otherCompleted] = await patch(batchRoute, { items: [current, { id: other.id, revision: other.revision }], status: 'completed' });
assert.equal(completed.status, 'completed');
assert.equal(completed.revision, changed.revision + 1);
await request(batchRoute, { cookie: alice, method: 'PATCH', status: 409, body: { items: [{ id: other.id, revision: otherCompleted.revision }, current], status: 'todo' } });
assert.equal((await data('/api/tasks', { cookie: alice })).find(t => t.id === other.id).status, 'completed');
await request(`/api/projects/${project.id}`, { cookie: alice, method: 'DELETE', status: 204 });
const detached = (await data('/api/tasks', { cookie: alice })).find(t => t.id === task.id);
assert.equal(detached.project, '');
assert.equal(detached.revision, completed.revision + 1);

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
assert.equal(confirmed.revision, interview.revision);
const renamed = await patch(interviewUrl, { title: '只改标题', revision: interview.revision });
assert.equal(renamed.reminderAcknowledged, true);
const moved = await patch(interviewUrl, { dueTime: '16:40', revision: renamed.revision });
assert.equal(moved.reminderAt, interview.reminderAt + 600);
assert.equal(moved.reminderAcknowledged, false);
await ack(interview, alice, 409);
const done = await patch(interviewUrl, { status: 'completed', revision: moved.revision });
await ack(moved, alice, 409);
const clearedReminder = await patch(interviewUrl, { dueDate: null, revision: done.revision });
assert.equal(clearedReminder.reminderMinutes, null);
assert.equal(clearedReminder.reminderAt, null);
await request(interviewUrl, { cookie: alice, method: 'DELETE', status: 204, body: { revision: clearedReminder.revision } });
await ack(moved, alice, 404);

const racing = await post('/api/tasks', { title: '并发任务', dueDate: '2020-05-14', dueTime: '16:30', reminderMinutes: 0 });
const racingUrl = `/api/tasks/${racing.id}`;
const [, renamedDuringAck] = await Promise.all([ack(racing), patch(racingUrl, { title: '并发修改', revision: racing.revision })]);
const afterRace = (await data('/api/tasks', { cookie: alice })).find(t => t.id === racing.id);
assert.equal(afterRace.reminderAcknowledged, true);
assert.equal(afterRace.revision, renamedDuringAck.revision);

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
await request(`/api/entries/${entry.id}`, { cookie: bob, method: 'DELETE', status: 404 });
await request(`/api/entries/${entry.id}`, { cookie: alice, method: 'DELETE', status: 204 });
await request(attachmentPath, { cookie: alice, status: 404 });
assert.ok(!(await data('/api/workspace', { cookie: alice })).workspace.files.some(item => item.id === entry.id));

await request('/api/appointments', { cookie: alice, method: 'POST', status: 400, body: { title: '无效时间', date: '2031-05-14', time: '11:00', endTime: '10:00' } });
const participants = ['参会人 张三', 'Alex'];
const appointment = await post('/api/appointments', { title: '日程', date: '2031-05-14', time: '10:00', endTime: '11:00', scope: 'team', participants });
assert.deepEqual((await data('/api/appointments', { cookie: alice })).find(row => row.id === appointment.id)?.participants, participants);
assert.ok(!(await data('/api/appointments', { cookie: bob })).some(row => row.id === appointment.id));
await request(`/api/appointments/${appointment.id}`, { method: 'PATCH', cookie: bob, status: 404, body: { participants: [] } });
await request(`/api/appointments/${appointment.id}`, { method: 'PATCH', cookie: alice, status: 400, body: { participants: ['Alex', ' Alex '] } });
await request(`/api/appointments/${appointment.id}`, { method: 'PATCH', cookie: alice, status: 400, body: { participants: Array.from({ length: 21 }, (_, i) => `Person ${i}`) } });
assert.deepEqual((await patch(`/api/appointments/${appointment.id}`, { participants: [] })).participants, []);
assert.deepEqual((await data('/api/appointments', { cookie: alice })).find(row => row.id === appointment.id)?.participants, []);
const message = await post('/api/messages', { text: '讨论' });
await request(`/api/messages/${message.id}/like`, { cookie: bob, method: 'PUT', body: { liked: true }, status: 404 });
for (let i = 0; i < 2; i++) assert.equal((await data(`/api/messages/${message.id}/like`, { cookie: alice, method: 'PUT', body: { liked: true } })).liked, true);
const settings = { name: '验收工作台', compact: true, notifications: { tasks: true, messages: false, email: false }, startInCalendar: true };
assert.deepEqual(await data('/api/settings', { method: 'PUT', cookie: alice, body: settings }), settings);
const resetName = { ...settings, name: '' };
assert.deepEqual(await data('/api/settings', { method: 'PUT', cookie: alice, body: resetName }), resetName);
assert.equal((await data('/api/workspace', { cookie: alice })).workspace.name, '');

const separate = (await data('/api/workspace', { cookie: bob })).workspace;
assert.equal(separate.tasks.length + separate.projects.length + separate.files.length + separate.schedule.length + separate.messages.length, 0);
await request('/api/auth/logout', { method: 'POST', cookie: alice, status: 204 });
await request('/api/auth/me', { cookie: alice, status: 401 });
console.log('Workbench HTTP: authentication, account isolation, task transitions, batch rollback, attachments, records and logout passed.');
