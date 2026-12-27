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
    '--rootDir', 'app', '--outDir', output, '--module', 'commonjs', '--target', 'es2022',
    '--esModuleInterop', '--resolveJsonModule', '--skipLibCheck',
  ]);
  ({ POST } = require(join(output, 'api/pricing-interest/route.js')));
  catalog = require(join(output, '(company)/pricing/catalog.js'));
});
after(() => { if (output) rmSync(output, { recursive: true, force: true }); });

function validInput() {
  return { phone: '۰۹۱۲۳۴۵۶۷۸۹', planId: 'standard', totalIrr: catalog.findPlan('standard').totalIrr };
}

function request(body = JSON.stringify(validInput()), headers = {}) {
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

test('validates and applies fractional discounts in rial', () => {
  assert.equal(catalog.discountedPrice(10_000_000, 0.15), 8_500_000);
  assert.equal(catalog.discountedPrice(101, 0.125), 88);
  assert.equal(catalog.discountedPrice(101, 0), 101);
  assert.equal(catalog.discountedPrice(101, 1), 0);
  assert.equal(catalog.discountedPrice(null, 0), null);
  for (const [price, discount] of [[-1, 0], [1.5, 0], [100, 15], [100, '0.15'], [null, -0.15]]) {
    assert.throws(() => catalog.discountedPrice(price, discount), /Invalid plan pricing/);
  }
  assert.equal(catalog.findPlan('free').totalIrr, 0);
});

test('normalizes local and international mobile numbers, including Persian and Arabic digits', () => {
  for (const phone of ['09123456789', '+989123456789', '00989123456789', '۰۹۱۲۳۴۵۶۷۸۹', '٠٩١٢٣٤٥٦٧٨٩']) {
    assert.equal(catalog.normalizeMobile(phone), '09123456789');
  }
  for (const phone of [9123456789, '02123456789', '09123\n456789', '09123', '+9809123456789']) {
    assert.equal(catalog.normalizeMobile(phone), null);
  }
});

test('publishes the canonical plan and phone with a server-only credential', async t => {
  useDestination(t, {
    PRICING_NTFY_URL: ' https://notifications.invalid/pricing-leads\n',
    PRICING_NTFY_TOKEN: ' test-only\n',
  });
  const publish = t.mock.method(global, 'fetch', async (url, options) => {
    assert.equal(url.href, 'https://notifications.invalid/pricing-leads');
    assert.equal(options.headers.Authorization, 'Bearer test-only');
    assert.equal(options.redirect, 'error');
    assert.ok(options.signal instanceof AbortSignal);
    assert.match(options.body, /شمارهٔ تماس: 09123456789/);
    assert.match(options.body, /طرح: استاندارد/);
    assert.doesNotMatch(options.body, /ignored/);
    return new Response('{}');
  });
  const findPlan = catalog.findPlan;
  const amount = catalog.discountedPrice(10_000_000, 0.15);
  for (const [totalIrr, expected] of [[null, 'استعلام قیمت'], [amount, '۸۵۰٬۰۰۰ تومان']]) {
    const fixture = t.mock.method(catalog, 'findPlan', id => ({ ...findPlan(id), totalIrr }));
    const input = { ...validInput(), title: 'ignored' };
    const stale = totalIrr === null ? amount : null;
    assert.equal((await POST(request(JSON.stringify({ ...input, totalIrr: stale })))).status, 409);
    const result = await POST(request(JSON.stringify(input)));
    assert.equal(result.status, 200);
    assert.equal(result.headers.get('cache-control'), 'no-store');
    assert.ok(publish.mock.calls.at(-1).arguments[1].body.includes(`قیمت طرح: ${expected}`));
    fixture.mock.restore();
  }
  assert.equal(publish.mock.callCount(), 2);
});

test('rejects unknown plans, Free callbacks, legacy payloads, and malformed requests without delivery', async t => {
  useDestination(t);
  const publish = t.mock.method(global, 'fetch');
  const input = validInput();
  for (const bad of [
    { ...input, phone: '02123456789' },
    { ...input, planId: 'unknown' },
    { ...input, planId: 'free', totalIrr: 0 },
    { ...input, planId: undefined, selection: { modules: ['core'] } },
    { ...input, totalIrr: undefined },
    { ...input, totalIrr: '1000' },
  ]) assert.equal((await POST(request(JSON.stringify(bad)))).status, 400);
  assert.equal((await POST(request('{'))).status, 400);
  assert.equal((await POST(request('x'.repeat(2049)))).status, 413);
  assert.equal((await POST(request(undefined, { Origin: 'https://elsewhere.invalid' }))).status, 403);
  assert.equal((await POST(request(undefined, { 'Content-Type': 'text/plain' }))).status, 415);
  assert.equal(publish.mock.callCount(), 0);
});

test('reports invalid configuration without leaking settings or publishing to a fallback', async t => {
  const publish = t.mock.method(global, 'fetch');
  const log = t.mock.method(console, 'error', () => {});
  const cases = [
    [{ PRICING_NTFY_TOKEN: undefined }, { invalidUrl: false, invalidToken: true }],
    [{ PRICING_NTFY_TOKEN: 'first\nsecond' }, { invalidUrl: false, invalidToken: true }],
    [{ PRICING_NTFY_URL: undefined }, { invalidUrl: true, invalidToken: false }],
    [{ PRICING_NTFY_URL: 'http://notifications.invalid/private' }, { invalidUrl: true, invalidToken: false }],
  ];
  for (const [config, diagnostic] of cases) {
    await t.test(JSON.stringify(diagnostic), async subtest => {
      useDestination(subtest, config);
      const result = await POST(request());
      assert.equal(result.status, 503);
      assert.deepEqual(await result.json(), { ok: false });
      assert.deepEqual(log.mock.calls.at(-1).arguments, [
        '[pricing-interest] Invalid ntfy configuration', diagnostic,
      ]);
    });
  }
  assert.equal(publish.mock.callCount(), 0);
  assert.equal(log.mock.callCount(), cases.length);
});

test('upstream failure never reports success or retries', async t => {
  useDestination(t);
  const log = t.mock.method(console, 'error', () => {});
  const outcomes = [
    [new Response('private failure', { status: 429 }), 'ntfy rejected publish', { status: 429 }],
    [new Error('private network details'), 'ntfy publish failed', { reason: 'transport' }],
    [new DOMException('private timeout details', 'TimeoutError'), 'ntfy publish failed', { reason: 'timeout' }],
  ];
  for (const [outcome, message, diagnostic] of outcomes) {
    const publish = t.mock.method(global, 'fetch', async () => {
      if (outcome instanceof Response) return outcome;
      throw outcome;
    });
    const result = await POST(request());
    assert.equal(result.status, 502);
    assert.deepEqual(await result.json(), { ok: false });
    assert.equal(publish.mock.callCount(), 1);
    assert.deepEqual(log.mock.calls.at(-1).arguments, [`[pricing-interest] ${message}`, diagnostic]);
    publish.mock.restore();
  }
  assert.equal(log.mock.callCount(), outcomes.length);
});
