const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

let POST, catalog, output;
before(() => {
  output = mkdtempSync(join(tmpdir(), 'roxin-pricing-'));
  execFileSync(process.execPath, [
    require.resolve('typescript/bin/tsc'), 'app/api/pricing-interest/route.ts',
    '--rootDir', 'app', '--outDir', output, '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck',
  ]);
  ({ POST } = require(join(output, 'api/pricing-interest/route.js')));
  catalog = require(join(output, '(company)/pricing/catalog.js'));
});
after(() => { if (output) rmSync(output, { recursive: true, force: true }); });

const selection = { modules: { core: 6, accounting: 3, hr: 1 }, support: 'gold' };
const input = { selection, phone: '۰۹۱۲۳۴۵۶۷۸۹', totalIrr: 84_100_000 };

function request(body = JSON.stringify(input), headers = {}) {
  return new Request('http://localhost:3000/api/pricing-interest', {
    method: 'POST', body,
    headers: {
      Host: 'www.roxinlabs.ir', Origin: 'https://www.roxinlabs.ir',
      'X-Forwarded-Proto': 'https', 'Content-Type': 'application/json', ...headers,
    },
  });
}

function useDestination(t, overrides = {}) {
  const config = {
    PRICING_NTFY_URL: 'https://notifications.invalid/pricing-leads',
    PRICING_NTFY_TOKEN: 'test-only',
    ...overrides,
  };
  for (const [key, value] of Object.entries(config)) {
    const previous = process.env[key];
    t.after(() => previous === undefined ? delete process.env[key] : process.env[key] = previous);
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}

test('quotes every published term at the current screenshot price, not the crossed-out price', () => {
  assert.deepEqual(catalog.terms, [1, 3, 6, 12]);
  assert.deepEqual(catalog.modules.map(({ prices }) => Object.values(prices)), [
    [5_500_000, 11_500_000, 22_000_000, 44_000_000],
    [2_700_000, 7_200_000, 13_500_000, 24_000_000],
    [4_900_000, 14_000_000, 28_000_000, 54_500_000],
  ]);
  assert.deepEqual(catalog.support.map(({ price }) => price), [0, 50_000_000, 100_000_000, null]);
  assert.equal(catalog.quote(selection).totalIrr, input.totalIrr);
  assert.equal(catalog.quote({ modules: {}, support: 'standard' }).totalIrr, 0);
  assert.equal(catalog.quote({ ...selection, modules: { core: 1, accounting: 3 } }).needsCore, true);
});

test('normalizes local and international mobile formats, including Persian and Arabic digits', () => {
  for (const phone of ['09123456789', '+989123456789', '00989123456789', '۰۹۱۲۳۴۵۶۷۸۹', '٠٩١٢٣٤٥٦٧٨٩']) {
    assert.equal(catalog.normalizeMobile(phone), '09123456789');
  }
  for (const phone of [9123456789, '02123456789', '09123\n456789', '09123', '+9809123456789']) {
    assert.equal(catalog.normalizeMobile(phone), null);
  }
});

test('publishes the canonical package and phone with a server-only credential', async t => {
  useDestination(t);
  const publish = t.mock.method(global, 'fetch', async (url, options) => {
    assert.equal(url.href, 'https://notifications.invalid/pricing-leads');
    assert.equal(options.headers.Authorization, 'Bearer test-only');
    assert.equal(options.redirect, 'error');
    assert.ok(options.signal instanceof AbortSignal);
    for (const text of ['09123456789', 'مدیریت خانهٔ بازی (۶ ماه): ۲٬۲۰۰٬۰۰۰ تومان',
      'حسابداری (۳ ماه): ۷۲۰٬۰۰۰ تومان', 'امور پرسنلی (۱ ماه): ۴۹۰٬۰۰۰ تومان',
      'پشتیبانی طلایی (یک سال): ۵٬۰۰۰٬۰۰۰ تومان', 'انتشار در بارانک (بدون هزینهٔ عضویت): ۰ تومان',
      'زمان پاسخ پشتیبانی: حداکثر ۳ روز کاری', 'جمع بسته: ۸٬۴۱۰٬۰۰۰ تومان', '۱۰٪ کارمزد']) {
      assert.ok(options.body.includes(text), text);
    }
    assert.ok(!options.body.includes('ignored'));
    return new Response('{}');
  });
  const result = await POST(request(JSON.stringify({ ...input, title: 'ignored' })));
  assert.equal(result.status, 200);
  assert.equal(result.headers.get('cache-control'), 'no-store');
  assert.equal(publish.mock.callCount(), 1);
});

test('accepts the free package and always includes Baranak, even if a stale client tries to remove it', async t => {
  useDestination(t);
  const publish = t.mock.method(global, 'fetch', async (_url, { body }) => {
    assert.match(body, /انتشار در بارانک/);
    assert.match(body, /پشتیبانی عادی/);
    assert.match(body, /جمع بسته: ۰ تومان/);
    return new Response('{}');
  });
  const result = await POST(request(JSON.stringify({
    ...input, totalIrr: 0, selection: { modules: {}, support: 'standard', baranak: false },
  })));
  assert.equal(result.status, 200);
  assert.equal(publish.mock.callCount(), 1);
});

test('rejects unknown, stale, empty or incompatible packages and invalid requests without delivery', async t => {
  useDestination(t);
  const publish = t.mock.method(global, 'fetch');
  for (const bad of [
    { ...input, phone: '02123456789' },
    { ...input, selection: { ...selection, modules: { crm: 6 } } },
    { ...input, selection: { ...selection, modules: { core: 2 } } },
    { ...input, selection: { ...selection, modules: { core: 1, accounting: 3 } } },
    { ...input, selection: { ...selection, support: 'cip' } },
    { ...input, selection: { ...selection, support: 'unknown' } },
    { ...input, selection: { support: 'standard' } },
  ]) assert.equal((await POST(request(JSON.stringify(bad)))).status, 400);
  assert.equal((await POST(request(JSON.stringify({ ...input, totalIrr: 0 })))).status, 409);
  assert.equal((await POST(request('{'))).status, 400);
  assert.equal((await POST(request('x'.repeat(2049)))).status, 413);
  assert.equal((await POST(request(undefined, { Origin: 'https://elsewhere.invalid' }))).status, 403);
  assert.equal((await POST(request(undefined, { 'Content-Type': 'text/plain' }))).status, 415);
  assert.equal(publish.mock.callCount(), 0);
});

test('does not send to a fallback topic if the credential is missing', async t => {
  useDestination(t, { PRICING_NTFY_TOKEN: undefined });
  const publish = t.mock.method(global, 'fetch');
  assert.equal((await POST(request())).status, 503);
  assert.equal(publish.mock.callCount(), 0);
});

test('upstream failure never reports success or retries', async t => {
  useDestination(t);
  const publish = t.mock.method(global, 'fetch', async () => new Response('private failure', { status: 429 }));
  const result = await POST(request());
  assert.equal(result.status, 502);
  assert.deepEqual(await result.json(), { ok: false });
  assert.equal(publish.mock.callCount(), 1);
});
