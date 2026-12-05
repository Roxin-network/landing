const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

test('production discovery and preview indexing safeguards', () => {
  const output = mkdtempSync(join(tmpdir(), 'roxin-seo-'));
  try {
    execFileSync(process.execPath, [
      require.resolve('typescript/bin/tsc'),
      'app/seo.ts', 'app/sitemap.ts', 'app/robots.ts',
      '--outDir', output, '--module', 'commonjs', '--target', 'es2020',
      '--esModuleInterop', '--skipLibCheck',
    ]);
    const check = `
      const assert = require('node:assert/strict');
      const { pageMetadata, siteOrigin, indexablePaths } = require('./seo.js');
      const sitemap = require('./sitemap.js').default();
      const robots = require('./robots.js').default();
      const enabled = process.env.EXPECT_INDEX === 'true';
      for (const path of indexablePaths) {
        const meta = pageMetadata(path, 'Product title', 'Product description');
        assert.equal(meta.robots.index, enabled);
        assert.equal(meta.robots.follow, enabled);
        if (siteOrigin) {
          const url = new URL(path, siteOrigin).href;
          assert.equal(meta.alternates.canonical, url);
          assert.equal(meta.openGraph.url, url);
          if (enabled) assert.ok(sitemap.some(entry => entry.url === url));
        } else {
          assert.equal(meta.alternates, undefined);
        }
      }
      assert.deepEqual(robots.rules, { userAgent: '*', allow: '/' });
      assert.equal(pageMetadata('/updates', '', '').robots.index, false);
      if (enabled) assert.equal(robots.sitemap, 'https://www.roxinlabs.ir/sitemap.xml');
      else { assert.deepEqual(sitemap, []); assert.equal(robots.sitemap, undefined); }
    `;
    for (const [origin, indexing, deployment, expected] of [
      [undefined, undefined, undefined, 'true'],
      ['', '', '', 'true'],
      [undefined, undefined, 'production', 'true'],
      ['https://www.roxinlabs.ir', 'true', 'production', 'true'],
      [undefined, 'false', undefined, 'false'],
      [undefined, 'false', 'production', 'false'],
      [undefined, undefined, 'preview', 'false'],
      [undefined, 'true', 'preview', 'false'],
      [undefined, undefined, 'development', 'false'],
      ['http://www.roxinlabs.ir', 'true', undefined, 'false'],
      ['https://www.roxinlabs.ir/baranak', 'true', undefined, 'false'],
    ]) {
      const env = { ...process.env, EXPECT_INDEX: expected };
      for (const [key, value] of Object.entries({
        ROXIN_SITE_URL: origin,
        ROXIN_ENABLE_INDEXING: indexing,
        VERCEL_ENV: deployment,
      })) {
        if (value === undefined) delete env[key];
        else env[key] = value;
      }
      execFileSync(process.execPath, ['-e', check], {
        cwd: output,
        env,
      });
    }
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});
