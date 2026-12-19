const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

let POST;
let output;
before(() => {
  output = mkdtempSync(join(tmpdir(), 'roxin-demo-'));
  execFileSync(process.execPath, [
    require.resolve('typescript/bin/tsc'), 'app/api/demo/route.ts',
    '--outDir', output, '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck',
  ]);
  ({ POST } = require(join(output, 'route.js')));
});
after(() => { if (output) rmSync(output, { recursive: true, force: true }); });

const valid = { name: 'Test request', place: 'Test playhouse', phone: '۰۹۱۲۳۴۵۶۷۸۹', topic: 'reports' };
const contact = { kind: 'contact', name: 'Contact test', phone: '+989123456789', message: '  پرسشی دربارهٔ محصولات\nخط دوم پیام  ' };
function request(body = JSON.stringify(valid), headers = {}) {
  return new Request('https://www.roxinlabs.ir/api/demo', {
    method: 'POST', body,
    headers: { Host: 'www.roxinlabs.ir', Origin: 'https://www.roxinlabs.ir', 'Content-Type': 'application/json', ...headers },
  });
}

test('sends validated fields to the fixed ntfy topic and confirms acceptance', async t => {
  const publish = t.mock.method(global, 'fetch', async (url, options) => {
    assert.equal(url, 'https://ntfy.sh/taranak');
    assert.equal(options.method, 'POST');
    assert.equal(options.redirect, 'error');
    assert.equal(options.headers.Cache, 'no');
    assert.ok(options.signal instanceof AbortSignal);
    assert.ok(options.body.includes('نام: Test request'));
    assert.ok(options.body.includes('خانهٔ بازی: Test playhouse'));
    assert.ok(options.body.includes('شمارهٔ تماس: ۰۹۱۲۳۴۵۶۷۸۹'));
    assert.ok(options.body.includes('موضوع: داشبورد و گزارش‌ها'));
    assert.ok(!options.body.includes('ignored-secret'));
    return new Response('{}');
  });
  const response = await POST(request(JSON.stringify({ ...valid, extra: 'ignored-secret' })));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(publish.mock.callCount(), 1);
});

test('accepts each supported topic and Persian, Arabic and ASCII phone digits', async t => {
  const publish = t.mock.method(global, 'fetch', async () => new Response('{}'));
  for (const topic of ['', 'reception', 'reports', 'team', 'programs']) {
    for (const phone of ['09123456789', '+989123456789', '۰۹۱۲۳۴۵۶۷۸۹', '٠٩١٢٣٤٥٦٧٨٩']) {
      assert.equal((await POST(request(JSON.stringify({ ...valid, topic, phone })))).status, 200);
    }
  }
  assert.equal(publish.mock.callCount(), 20);
});

test('delivers contact messages to the same topic without requiring demo fields', async t => {
  const publish = t.mock.method(global, 'fetch', async (url, options) => {
    assert.equal(url, 'https://ntfy.sh/taranak');
    assert.equal(options.headers.Title, 'Roxin contact message');
    assert.equal(options.headers.Cache, 'no');
    assert.equal(options.body, 'پیام تماس با روکسین لبز\nنام: Contact test\nشمارهٔ تماس: +989123456789\nپیام:\nپرسشی دربارهٔ محصولات\nخط دوم پیام');
    return new Response('{}');
  });
  const response = await POST(request(JSON.stringify(contact)));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(publish.mock.callCount(), 1);
});

test('rejects invalid contact fields and unknown request kinds without publishing', async t => {
  const publish = t.mock.method(global, 'fetch', async () => { throw new Error('must not send'); });
  for (const input of [
    { ...contact, message: undefined }, { ...contact, message: 123 },
    { ...contact, message: ' \n\t' }, { ...contact, message: 'x'.repeat(1001) },
    { ...contact, message: 'bad\u0000message' }, { ...contact, message: 'bad\u0085message' },
    { ...contact, name: ' ' }, { ...contact, name: 'Injected\nname' },
    { ...contact, phone: '123' }, { ...contact, phone: '09123456789\n' },
    { ...valid, kind: 'unknown' }, { ...valid, kind: null },
    { name: contact.name, phone: contact.phone, message: contact.message },
  ]) assert.equal((await POST(request(JSON.stringify(input)))).status, 400);
  assert.equal(publish.mock.callCount(), 0);
});

test('accepts a maximum-length Persian contact message within the byte limit', async t => {
  t.mock.method(global, 'fetch', async () => new Response('{}'));
  assert.equal((await POST(request(JSON.stringify({ ...contact, message: 'پ'.repeat(1000) })))).status, 200);
});

test('rejects invalid input without contacting ntfy', async t => {
  const publish = t.mock.method(global, 'fetch', async () => { throw new Error('must not send'); });
  for (const input of [
    null, [], {},
    { ...valid, name: ' ' }, { ...valid, name: 'x'.repeat(101) },
    { ...valid, place: 'Shop\nFake notification' }, { ...valid, place: 1 },
    { ...valid, phone: '123' }, { ...valid, phone: '1'.repeat(23) },
    { ...valid, phone: '09123456789\n' }, { ...valid, phone: 9123456789 },
    { ...valid, topic: '__proto__' }, { ...valid, topic: 'constructor' },
    { ...valid, topic: 'https://attacker.example' },
  ]) assert.equal((await POST(request(JSON.stringify(input)))).status, 400);
  assert.equal((await POST(request('{'))).status, 400);
  assert.equal((await POST(request(new Uint8Array([0xff])))).status, 400);
  assert.equal((await POST(request('x'.repeat(4097)))).status, 413);
  assert.equal(publish.mock.callCount(), 0);
});

test('requires a same-origin JSON submission', async t => {
  const publish = t.mock.method(global, 'fetch', async () => { throw new Error('must not send'); });
  assert.equal((await POST(request(undefined, { Origin: 'https://attacker.example' }))).status, 403);
  assert.equal((await POST(request(undefined, { Origin: '' }))).status, 403);
  assert.equal((await POST(request(undefined, { Host: '' }))).status, 403);
  assert.equal((await POST(request(undefined, { Origin: 'http://www.roxinlabs.ir' }))).status, 403);
  assert.equal((await POST(request(undefined, { 'Content-Type': 'text/plain' }))).status, 415);
  assert.equal((await POST(new Request('https://www.roxinlabs.ir/api/demo', {
    method: 'POST', headers: { Host: 'www.roxinlabs.ir', Origin: 'https://www.roxinlabs.ir', 'Content-Type': 'application/json' },
  }))).status, 400);
  assert.equal(publish.mock.callCount(), 0);
});

test('accepts the public origin when Next.js uses an internal request URL', async t => {
  t.mock.method(global, 'fetch', async () => new Response('{}'));
  const response = await POST(new Request('http://localhost:3000/api/demo', {
    method: 'POST', body: JSON.stringify(valid),
    headers: {
      Host: 'www.roxinlabs.ir', Origin: 'https://www.roxinlabs.ir',
      'X-Forwarded-Proto': 'https', 'Content-Type': 'application/json',
    },
  }));
  assert.equal(response.status, 200);
});

test('caps streamed bytes even without Content-Length', async t => {
  t.mock.method(global, 'fetch', async () => { throw new Error('must not send'); });
  let cancelled = false;
  const body = new ReadableStream({
    start(controller) { controller.enqueue(new Uint8Array(2000)); controller.enqueue(new Uint8Array(2097)); },
    cancel() { cancelled = true; },
  });
  const response = await POST(new Request('https://www.roxinlabs.ir/api/demo', {
    method: 'POST', body, duplex: 'half',
    headers: { Host: 'www.roxinlabs.ir', Origin: 'https://www.roxinlabs.ir', 'Content-Type': 'application/json' },
  }));
  assert.equal(response.status, 413);
  assert.equal(cancelled, true);
});

test('provider rejection, network failure and timeout never report success or retry', async t => {
  for (const outcome of [429, 500, new Error('private upstream detail'), new DOMException('Timed out', 'TimeoutError')]) {
    const publish = t.mock.method(global, 'fetch', async () => {
      if (typeof outcome === 'number') return new Response('private upstream detail', { status: outcome });
      throw outcome;
    });
    for (const input of [valid, contact]) {
      const response = await POST(request(JSON.stringify(input)));
      assert.equal(response.status, 502);
      assert.deepEqual(await response.json(), { error: 'Delivery not confirmed' });
    }
    assert.equal(publish.mock.callCount(), 2);
    publish.mock.restore();
  }
});
