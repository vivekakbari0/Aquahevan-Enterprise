import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import { once } from 'node:events';
import { mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { pages } from '../src/data/pages.js';

async function startServer(t, { configured = true } = {}) {
  const directory = await mkdtemp(join(tmpdir(), 'aquahevan-test-'));
  const file = join(directory, 'inquiries.json');
  const password = randomBytes(32).toString('hex');
  const child = spawn(process.execPath, ['server/server.js'], {
    env: {
      ...process.env,
      PORT: '0',
      NODE_ENV: 'production',
      AQUAHEVAN_INQUIRIES_FILE: file,
      AQUAHEVAN_ADMIN_PASSWORD_SHA256: configured ? createHash('sha256').update(password).digest('hex') : '',
    },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  const close = once(child, 'close');
  t.after(async () => {
    child.kill();
    await close;
    await rm(directory, { recursive: true, force: true });
  });
  const [line] = await Promise.race([
    once(child.stdout, 'data'),
    close.then(() => { throw new Error('Server exited during startup'); }),
  ]);
  const port = String(line).match(/port (\d+)/)?.[1];
  assert.ok(port);
  return { fetch: (route, options) => fetch(`http://localhost:${port}${route}`, options), file, password };
}

const adminHeader = { 'X-Aquahevan-Admin': '1' };
const post = (body, extra = {}) => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json', ...extra },
  body: JSON.stringify(body),
});
const inquiry = { name: 'Test customer', phone: '+91 9000000000', city: 'Jamnagar', message: '=FormulaMarker' };

test('public intake and restricted inquiry administration', async (t) => {
  const server = await startServer(t);
  for (const endpoint of ['/api/inquiries', '/api/export-inquiries', '/api/test-error', '/api/admin/session']) {
    const response = await server.fetch(endpoint);
    assert.equal(response.status, 401, endpoint);
    assert.match(response.headers.get('cache-control'), /no-store/);
    assert.equal(Object.hasOwn(await response.json(), 'inquiries'), false);
  }
  assert.equal((await server.fetch('/api/inquiries/random', { method: 'DELETE' })).status, 401);
  assert.equal((await server.fetch('/api/health')).status, 200);
  assert.equal((await server.fetch('/api/unknown')).status, 404);

  assert.equal((await server.fetch('/api/inquiries', post({ ...inquiry, phone: 'hello' }))).status, 400);
  assert.equal((await server.fetch('/api/inquiries', post({ ...inquiry, message: { invalid: true } }))).status, 400);
  assert.equal((await server.fetch('/api/inquiries', post({ ...inquiry, message: 'x'.repeat(17000) }))).status, 413);
  const malformed = await server.fetch('/api/inquiries', { ...post(inquiry), body: '{' });
  assert.deepEqual(await malformed.json(), { success: false, error: 'Invalid JSON.' });

  const submitted = await server.fetch('/api/inquiries', post({ ...inquiry, id: 'client-id', admin: true }));
  assert.equal(submitted.status, 201);
  assert.deepEqual(await submitted.json(), { success: true });
  assert.equal((await stat(server.file)).mode & 0o777, 0o600);
  const [saved] = JSON.parse(await readFile(server.file, 'utf8'));
  assert.equal(saved.city, 'Jamnagar');
  assert.notEqual(saved.id, 'client-id');
  assert.equal(Object.hasOwn(saved, 'admin'), false);

  const hostile = await server.fetch('/api/admin/login', {
    method: 'OPTIONS',
    headers: { Origin: 'https://other.example', 'Access-Control-Request-Headers': 'X-Aquahevan-Admin' },
  });
  assert.equal(hostile.headers.get('access-control-allow-origin'), null);
  assert.equal((await server.fetch('/api/admin/login', post({ password: server.password }))).status, 403);
  assert.equal((await server.fetch('/api/admin/login', post({ password: server.password }, {
    ...adminHeader, 'Sec-Fetch-Site': 'cross-site',
  }))).status, 403);
  assert.equal((await server.fetch('/api/admin/login', post({ password: 'invalid' }, adminHeader))).status, 401);
  const signIn = () => server.fetch('/api/admin/login', post({ password: server.password }, adminHeader));
  const login = await signIn();
  assert.equal(login.status, 200);
  const cookie = login.headers.get('set-cookie');
  for (const flag of [/; HttpOnly/i, /; Secure/i, /; SameSite=Strict/i, /; Path=\/api/i, /; Max-Age=1800/i]) {
    assert.match(cookie, flag);
  }
  const auth = { Cookie: cookie.split(';')[0] };
  assert.equal((await server.fetch('/api/admin/session', { headers: auth })).status, 200);
  const records = await server.fetch('/api/inquiries', { headers: auth });
  assert.equal((await records.json()).inquiries[0].id, saved.id);
  const csv = await server.fetch('/api/export-inquiries', { headers: auth });
  assert.equal(csv.status, 200);
  assert.match(csv.headers.get('content-disposition'), /attachment/);
  assert.match(await csv.text(), /"'=FormulaMarker"/);
  assert.equal((await server.fetch('/api/test-error', { headers: auth })).status, 500);

  const recordPath = '/api/inquiries/' + saved.id;
  assert.equal((await server.fetch(recordPath, { method: 'DELETE', headers: auth })).status, 403);
  assert.equal((await server.fetch(recordPath, { method: 'DELETE', headers: { ...auth, ...adminHeader } })).status, 200);
  assert.deepEqual(JSON.parse(await readFile(server.file, 'utf8')), []);

  const nextLogin = await signIn();
  assert.equal(nextLogin.status, 200);
  assert.equal((await server.fetch('/api/admin/session', { headers: auth })).status, 401);
  const nextAuth = { Cookie: nextLogin.headers.get('set-cookie').split(';')[0] };
  const logout = await server.fetch('/api/admin/logout', { method: 'POST', headers: { ...nextAuth, ...adminHeader } });
  assert.equal(logout.status, 204);
  assert.match(logout.headers.get('set-cookie'), /aquahevan_admin=;/);
  assert.equal((await server.fetch('/api/inquiries', { headers: nextAuth })).status, 401);
});

test('admin configuration and login throttling fail closed', async (t) => {
  const server = await startServer(t);
  for (let attempt = 0; attempt < 10; attempt += 1) {
    assert.equal((await server.fetch('/api/admin/login', post({ password: 'invalid' }, adminHeader))).status, 401);
  }
  const throttled = await server.fetch('/api/admin/login', post({ password: server.password }, adminHeader));
  assert.equal(throttled.status, 429);
  assert.ok(Number(throttled.headers.get('retry-after')) > 0);
  assert.equal((await server.fetch('/api/inquiries', post(inquiry))).status, 201);

  const unconfigured = await startServer(t, { configured: false });
  assert.equal((await unconfigured.fetch('/api/admin/login', post({ password: unconfigured.password }, adminHeader))).status, 503);
  assert.equal((await unconfigured.fetch('/api/inquiries', post(inquiry))).status, 201);
  assert.equal((await unconfigured.fetch('/api/inquiries')).status, 401);
  await writeFile(unconfigured.file, 'not JSON', { mode: 0o600 });
  assert.equal((await unconfigured.fetch('/api/inquiries', post(inquiry))).status, 500);
  assert.equal(await readFile(unconfigured.file, 'utf8'), 'not JSON');
});

test('production SEO, canonical routes and private file isolation', async (t) => {
  const server = await startServer(t);
  const site = 'https://aquahevan-enterprise.vercel.app';
  for (const page of Object.values(pages)) {
    const response = await server.fetch(page.path);
    assert.equal(response.status, 200, page.path);
    const html = await response.text();
    assert.equal((html.match(/<h1\b/g) || []).length, 1, page.path);
    assert.ok(html.includes(`<link rel="canonical" href="${site}${page.path}">`), page.path);
    assert.match(html, /name="google-site-verification"/);
    assert.doesNotMatch(html, /replacement guarantee|corrosion proof|IS 319|SS-304/i);
  }
  const redirect = await server.fetch('/products/hand-showers/', { redirect: 'manual' });
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get('location'), '/products/hand-showers');
  for (const url of ['/missing', '/data/inquiries.json', '/assets/index-Bh4A8SEq.js']) {
    const response = await server.fetch(url);
    assert.equal(response.status, 404, url);
    assert.match(await response.text(), /content="noindex, follow"/);
  }
  const sitemap = await (await server.fetch('/sitemap.xml')).text();
  assert.equal((sitemap.match(/<loc>/g) || []).length, Object.keys(pages).length);
  for (const page of Object.values(pages)) assert.ok(sitemap.includes(`<loc>${site}${page.path}</loc>`));
  assert.match(await (await server.fetch('/robots.txt')).text(), /Sitemap: https:\/\/aquahevan-enterprise\.vercel\.app\/sitemap\.xml/);
});
