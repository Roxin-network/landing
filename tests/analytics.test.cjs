const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

test('GA production gating, initialization, navigation ownership and confirmed leads', () => {
  const output = mkdtempSync(join(tmpdir(), 'roxin-analytics-'));
  try {
    execFileSync(process.execPath, [
      require.resolve('typescript/bin/tsc'),
      'app/google-analytics.tsx', 'app/analytics.ts', 'app/demo-form.tsx',
      '--outDir', output, '--module', 'commonjs', '--target', 'es2020',
      '--jsx', 'react-jsx', '--esModuleInterop', '--skipLibCheck',
    ]);
    const check = `
      const assert = require('node:assert/strict');
      const { runInNewContext } = require('node:vm');
      const GoogleAnalytics = require('./google-analytics.js').default;
      for (const [mode, deployment, id] of [
        ['development', 'production', 'G-ABC123'],
        ['production', 'preview', 'G-ABC123'],
        ['production', 'development', 'G-ABC123'],
        ['production', 'production', ''],
        ['production', 'production', "G-ABC';alert(1)//"],
        ['production', 'production', 'UA-123'],
      ]) {
        process.env.NODE_ENV = mode;
        process.env.VERCEL_ENV = deployment;
        process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = id;
        assert.equal(GoogleAnalytics(), null);
      }
      process.env.NODE_ENV = 'production';
      delete process.env.VERCEL_ENV;
      delete process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
      assert.equal(GoogleAnalytics().props.children[1].props.src,
        'https://www.googletagmanager.com/gtag/js?id=G-8JQNGXN7N6');
      process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = 'G-ABC123';
      for (const deployment of ['production', undefined]) {
        if (deployment) process.env.VERCEL_ENV = deployment;
        else delete process.env.VERCEL_ENV;
        const scripts = GoogleAnalytics().props.children;
        assert.equal(scripts.length, 2);
        for (const script of scripts) assert.equal(script.props.strategy, 'afterInteractive');
        assert.equal(scripts[1].props.src, 'https://www.googletagmanager.com/gtag/js?id=G-ABC123');
        const browser = {};
        browser.window = browser;
        runInNewContext(scripts[0].props.children, browser);
        const events = JSON.parse(JSON.stringify(browser.dataLayer.map(args => [...args])));
        assert.equal(events[0][0], 'js');
        assert.deepEqual(events[1], ['config', 'G-ABC123', {
          allow_google_signals: false, allow_ad_personalization_signals: false,
        }]);
        assert.equal(events.length, 2, 'GA owns page views; do not send duplicate manual events');
      }

      const { trackDemoRequest } = require('./analytics.js');
      assert.doesNotThrow(trackDemoRequest, 'SSR is safe');
      global.window = {};
      assert.doesNotThrow(trackDemoRequest, 'missing or blocked GA is safe');
      window.gtag = () => { throw new Error('analytics unavailable'); };
      assert.doesNotThrow(trackDemoRequest, 'telemetry failure cannot fail a demo request');

      const React = require('react');
      React.useRef = value => ({ current: value });
      React.useState = () => [false, () => {}];
      const DemoForm = require('./demo-form.js').default;
      global.FormData = class { get(field) { return 'private-' + field; } };
      const { renderToStaticMarkup } = require('react-dom/server');
      for (const variant of ['demo', 'contact']) {
        const markup = renderToStaticMarkup(DemoForm({ variant }));
        for (const field of ['name', 'phone']) assert.ok(markup.includes('name="' + field + '"'));
        assert.equal(markup.includes('name="message"'), variant === 'contact');
        for (const field of ['place', 'topic']) assert.equal(markup.includes('name="' + field + '"'), variant === 'demo');
        if (variant === 'contact') assert.match(markup, /<textarea[^>]*required=""[^>]*maxLength="1000"/);
      }
      (async () => {
        for (const variant of ['demo', 'contact']) {
          for (const outcome of [200, 400, 502, new Error('offline')]) {
            const events = [];
            const statuses = [];
            const state = [];
            let stateIndex = 0;
            React.useState = initial => {
              const index = stateIndex++;
              if (!(index in state)) state[index] = initial;
              return [state[index], value => { state[index] = value; statuses.push(value); }];
            };
            window.gtag = (...args) => events.push(args);
            let submission;
            global.fetch = async (url, options) => {
              submission = { url, payload: JSON.parse(options.body) };
              if (outcome instanceof Error) throw outcome;
              return { ok: outcome === 200 };
            };
            let resets = 0;
            await DemoForm({ variant }).props.onSubmit({
              preventDefault() {}, currentTarget: { reset() { resets++; } },
            });
            assert.equal(submission.url, '/api/demo');
            assert.deepEqual(submission.payload, variant === 'contact'
              ? { name: 'private-name', phone: 'private-phone', kind: 'contact', message: 'private-message' }
              : { name: 'private-name', phone: 'private-phone', place: 'private-place', topic: 'private-topic' });
            assert.deepEqual(events, outcome === 200 && variant === 'demo' ? [['event', 'generate_lead']] : []);
            assert.equal(resets, outcome === 200 ? 1 : 0);
            stateIndex = 0;
            const rendered = renderToStaticMarkup(DemoForm({ variant }));
            assert.equal(rendered.includes('data-success="true"'), outcome === 200);
            stateIndex = 0;
            DemoForm({ variant }).props.onChange();
            stateIndex = 0;
            assert.ok(!renderToStaticMarkup(DemoForm({ variant })).includes('data-success'));
            assert.ok(statuses.includes(outcome === 200
              ? (variant === 'contact' ? 'پیام شما ارسال شد.' : 'درخواست مشاوره ارسال شد.')
              : 'ارسال درخواست تأیید نشد. اطلاعات شما حفظ شده است؛ لطفاً دوباره تلاش کنید.'));
          }
        }
      })().catch(error => { console.error(error); process.exitCode = 1; });
    `;
    assert.doesNotThrow(() => execFileSync(process.execPath, ['-e', check], {
      cwd: output,
      env: { ...process.env, NODE_PATH: join(process.cwd(), 'node_modules') },
      stdio: 'pipe',
    }));
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});
