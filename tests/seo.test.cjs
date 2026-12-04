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
      const { pageMetadata } = require('./seo.js');
      const sitemap = require('./sitemap.js').default();
      const robots = require('./robots.js').default();
      const enabled = process.env.EXPECT_INDEX === 'true';
      for (const path of ['/', '/baranak', '/taranak']) {
        const meta = pageMetadata(path, 'Product title', 'Product description');
        assert.equal(meta.robots.index, enabled);
        assert.equal(meta.robots.follow, enabled);
        if (enabled) {
          const url = new URL(path, 'https://www.roxinlabs.ir').href;
          assert.equal(meta.alternates.canonical, url);
          assert.equal(meta.openGraph.url, url);
          assert.ok(sitemap.some(entry => entry.url === url));
        }
      }
      assert.deepEqual(robots.rules, { userAgent: '*', allow: '/' });
      assert.equal(pageMetadata('/privacy', '', '').robots.index, false);
      if (enabled) assert.equal(robots.sitemap, 'https://www.roxinlabs.ir/sitemap.xml');
      else { assert.deepEqual(sitemap, []); assert.equal(robots.sitemap, undefined); }
    `;
    for (const [origin, indexing, expected] of [
      ['https://www.roxinlabs.ir', 'true', 'true'],
      ['https://www.roxinlabs.ir', 'false', 'false'],
      ['', '', 'false'],
      ['http://www.roxinlabs.ir', 'true', 'false'],
      ['https://www.roxinlabs.ir/baranak', 'true', 'false'],
    ]) {
      execFileSync(process.execPath, ['-e', check], {
        cwd: output,
        env: { ...process.env, ROXIN_SITE_URL: origin, ROXIN_ENABLE_INDEXING: indexing, EXPECT_INDEX: expected },
      });
    }
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});
