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

const selection = { term: 6, modules: ['core', 'accounting', 'hr'], support: 'gold', baranak: true };
const input = { selection, phone: '۰۹۱۲۳۴۵۶۷۸۹', totalIrr: 69_450_000 };
const freeSelection = { term: 1, modules: ['core', 'accounting', 'hr'], support: 'standard', baranak: true };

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

test('applies the 30% discount to all paid module terms and preserves free terms and support prices', () => {
  assert.deepEqual(catalog.terms, [1, 3, 6, 12]);
  assert.deepEqual(catalog.modules.map(({ originalPrices }) => Object.values(originalPrices)), [
    [0, 11_500_000, 22_000_000, 44_000_000],
    [0, 7_200_000, 13_500_000, 24_000_000],
    [0, 14_000_000, 28_000_000, 54_500_000],
    [30_000_000, 80_000_000, 140_000_000, 250_000_000],
  ]);
  assert.deepEqual(catalog.modules.map((module) => catalog.terms.map((term) => catalog.modulePrice(module, term))), [
    [0, 8_050_000, 15_400_000, 30_800_000],
    [0, 5_040_000, 9_450_000, 16_800_000],
    [0, 9_800_000, 19_600_000, 38_150_000],
    [21_000_000, 56_000_000, 98_000_000, 175_000_000],
  ]);
  assert.deepEqual(catalog.support.map(({ annualPrice }) => annualPrice), [0, 50_000_000, 100_000_000]);
  assert.equal(catalog.quote(selection).totalIrr, input.totalIrr);
  assert.equal(catalog.quote({ ...freeSelection, modules: [] }).totalIrr, 0);
  const trial = catalog.quote(freeSelection);
  assert.equal(trial.totalIrr, 0);
  for (const id of ['core', 'accounting', 'hr']) {
    const item = trial.items.find((line) => line.id === id);
    assert.equal(item.period, '۱ ماه');
    assert.equal(item.price, 0);
  }
});

test('applies the package term to every selected module and prorates support to match', () => {
  const expectedPrices = [
    [0, 4_166_670, 8_333_330],
    [0, 12_500_000, 25_000_000],
    [0, 25_000_000, 50_000_000],
    [0, 50_000_000, 100_000_000],
  ];
  for (const [index, term] of catalog.terms.entries()) {
    for (const [tierIndex, { id }] of catalog.support.entries()) {
      const receipt = catalog.quote({ ...selection, term, support: id });
      assert.equal(receipt.supportTerm, term);
      assert.deepEqual(receipt.supportOptions.map(({ price }) => price), expectedPrices[index]);
      const item = receipt.items.find((line) => line.id === id);
      assert.equal(item.period, catalog.termLabel(term));
      assert.equal(item.price, expectedPrices[index][tierIndex]);
      for (const module of catalog.modules.filter(({ id }) => selection.modules.includes(id))) {
        const line = receipt.items.find(({ id }) => id === module.id);
        assert.equal(line.period, item.period);
        assert.equal(line.price, catalog.modulePrice(module, term));
      }
    }
  }
  const empty = catalog.quote({ ...freeSelection, modules: [] });
  assert.equal(empty.supportTerm, undefined);
  assert.deepEqual(empty.supportOptions.map(({ price }) => price), [0, null, null]);
});

test('removing Core clears add-ons and paid support without changing the term or Baranak opt-out', () => {
  const withCore = { ...selection, baranak: false };
  const withoutCore = { ...withCore, modules: [], support: 'standard' };
  assert.deepEqual(catalog.toggleModule(withCore, 'core', false), withoutCore);
  assert.deepEqual(catalog.toggleModule(withoutCore, 'accounting', true), withoutCore);
  const coreOnly = catalog.toggleModule(withoutCore, 'core', true);
  assert.deepEqual(coreOnly, { ...withoutCore, modules: ['core'] });
  assert.deepEqual(catalog.toggleModule(coreOnly, 'accounting', true).modules, ['core', 'accounting']);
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
  useDestination(t, {
    PRICING_NTFY_URL: ' https://notifications.invalid/pricing-leads\n',
    PRICING_NTFY_TOKEN: ' test-only\n',
  });
  const publish = t.mock.method(global, 'fetch', async (url, options) => {
    assert.equal(url.href, 'https://notifications.invalid/pricing-leads');
    assert.equal(options.headers.Authorization, 'Bearer test-only');
    assert.equal(options.redirect, 'error');
    assert.ok(options.signal instanceof AbortSignal);
    for (const text of ['09123456789', 'مدیریت خانهٔ بازی (۶ ماه): ۱٬۵۴۰٬۰۰۰ تومان',
      'حسابداری (۶ ماه): ۹۴۵٬۰۰۰ تومان', 'امور پرسنلی (۶ ماه): ۱٬۹۶۰٬۰۰۰ تومان',
      'پشتیبانی طلایی (۶ ماه): ۲٬۵۰۰٬۰۰۰ تومان', 'انتشار در بارانک (بدون هزینهٔ عضویت): ۰ تومان',
      'جزئیات پشتیبانی: رفع مشکل حداکثر تا ۱۲ ساعت پس از ثبت تیکت', 'جمع بسته: ۶٬۹۴۵٬۰۰۰ تومان', '۱۰٪ کارمزد']) {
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

test('defaults to including Baranak but honors an explicit opt-out', async t => {
  useDestination(t);
  const publish = t.mock.method(global, 'fetch', async (_url, { body }) => {
    assert.match(body, /پشتیبانی عادی \(رایگان\): ۰ تومان/);
    assert.match(body, /جزئیات پشتیبانی: چت‌بات هوش مصنوعی و رفع خطاهای نرم‌افزار/);
    assert.match(body, /جمع بسته: ۰ تومان/);
    return new Response('{}');
  });
  for (const baranak of [undefined, true, false]) {
    const result = await POST(request(JSON.stringify({
      ...input, totalIrr: 0, selection: { term: 12, modules: [], support: 'standard', baranak },
    })));
    assert.equal(result.status, 200);
  }
  assert.equal(publish.mock.callCount(), 3);
  const bodies = publish.mock.calls.map(({ arguments: [, { body }] }) => body);
  for (const body of bodies.slice(0, 2)) {
    assert.match(body, /انتشار در بارانک/);
    assert.match(body, /بارانک: ۱۰٪ کارمزد/);
  }
  assert.doesNotMatch(bodies[2], /بارانک/);
});

test('quotes VIP for the selected term and describes its SLA as initial response only', async t => {
  useDestination(t);
  const publish = t.mock.method(global, 'fetch', async (_url, { body }) => {
    assert.match(body, /پشتیبانی VIP \(۳ ماه\): ۲٬۵۰۰٬۰۰۰ تومان/);
    assert.match(body, /پاسخ اولیه حداکثر تا ۱ ساعت است\. زمان رفع مشکل تضمین نمی‌شود/);
    assert.match(body, /جمع بسته: ۳٬۳۰۵٬۰۰۰ تومان/);
    return new Response('{}');
  });
  const vip = { ...input, totalIrr: 33_050_000, selection: { ...selection, term: 3, modules: ['core'], support: 'vip' } };
  assert.equal((await POST(request(JSON.stringify(vip)))).status, 200);
  assert.equal(publish.mock.callCount(), 1);
});

test('sends the three free one-month modules at no charge', async t => {
  useDestination(t);
  const publish = t.mock.method(global, 'fetch', async (_url, { body }) => {
    assert.match(body, /مدیریت خانهٔ بازی \(۱ ماه\): ۰ تومان/);
    assert.match(body, /حسابداری \(۱ ماه\): ۰ تومان/);
    assert.match(body, /امور پرسنلی \(۱ ماه\): ۰ تومان/);
    assert.match(body, /جمع بسته: ۰ تومان/);
    return new Response('{}');
  });
  const trial = { ...input, selection: freeSelection };
  assert.equal((await POST(request(JSON.stringify({ ...trial, totalIrr: 7_600_000 })))).status, 409);
  assert.equal(publish.mock.callCount(), 0);
  assert.equal((await POST(request(JSON.stringify({ ...trial, totalIrr: 0 })))).status, 200);
  assert.equal(publish.mock.callCount(), 1);
});

test('does not discount payroll twice and rejects totals from before the discount was extended', async t => {
  useDestination(t);
  const publish = t.mock.method(global, 'fetch', async (_url, { body }) => {
    assert.match(body, /حقوق و دستمزد \(۳ ماه\): ۵٬۶۰۰٬۰۰۰ تومان/);
    assert.match(body, /جمع بسته: ۶٬۴۰۵٬۰۰۰ تومان/);
    return new Response('{}');
  });
  const payroll = { ...input, selection: { ...selection, term: 3, modules: ['core', 'payroll'], support: 'standard' } };
  assert.equal((await POST(request(JSON.stringify({ ...payroll, totalIrr: 67_500_000 })))).status, 409);
  assert.equal(publish.mock.callCount(), 0);
  assert.equal((await POST(request(JSON.stringify({ ...payroll, totalIrr: 64_050_000 })))).status, 200);
  assert.equal(publish.mock.callCount(), 1);
});

test('rejects unknown, stale, empty or incompatible packages and invalid requests without delivery', async t => {
  useDestination(t);
  const publish = t.mock.method(global, 'fetch');
  for (const bad of [
    { ...input, phone: '02123456789' },
    { ...input, selection: { ...selection, modules: ['core', 'crm'] } },
    { ...input, selection: { ...selection, modules: ['payroll'] } },
    { ...input, selection: { ...selection, term: 2 } },
    { ...input, selection: { ...selection, term: undefined } },
    { ...input, selection: { ...selection, modules: { core: 1, accounting: 3 } } },
    { ...input, selection: { ...selection, modules: ['core', 'core'] } },
    { ...input, selection: { ...selection, support: 'cip' } },
    { ...input, selection: { ...selection, support: 'unknown' } },
    { ...input, selection: { ...selection, baranak: 'false' } },
    { ...input, selection: { ...selection, modules: [] }, totalIrr: 0 },
    { ...input, selection: { ...selection, modules: [], support: 'vip' }, totalIrr: 0 },
    { ...input, selection: { support: 'standard' } },
  ]) assert.equal((await POST(request(JSON.stringify(bad)))).status, 400);
  assert.equal((await POST(request(JSON.stringify({ ...input, totalIrr: 0 })))).status, 409);
  assert.equal((await POST(request(JSON.stringify({ ...input, totalIrr: 70_440_000 })))).status, 409);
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
