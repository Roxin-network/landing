const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('node:http');

const servicePaths = [
  '/pricing',
  '/baranak/playhouses', '/baranak/workshops', '/baranak/games', '/baranak/growth',
  '/taranak/admission', '/taranak/accounting', '/taranak/online-sales',
];

test('deployment checks reject HTTP, indexing, canonical, and sitemap regressions', async t => {
  const { checkDeployment } = await import('../scripts/check-seo-deployment.mjs');
  let scenario = {};
  const server = createServer((request, response) => {
    const path = request.url;
    const affected = path === scenario.path;
    response.statusCode = affected ? scenario.status ?? 200 : 200;
    response.setHeader('content-type', path === '/sitemap.xml' ? 'application/xml' : 'text/html');
    if (affected && scenario.header) response.setHeader('X-Robots-Tag', scenario.header);
    if (path === '/sitemap.xml') {
      const paths = scenario.emptySitemap ? [] : ['/', '/baranak', '/taranak', ...servicePaths]
        .filter(path => !scenario.missingSitemapEntry || path !== scenario.path);
      response.end(`<urlset>${paths.map(p => `<url><loc>https://www.roxinlabs.ir${p}</loc></url>`).join('')}</urlset>`);
    } else {
      const canonical = affected ? scenario.canonical ?? `https://www.roxinlabs.ir${path}` : `https://www.roxinlabs.ir${path}`;
      response.end(`<html><head><!-- <meta name="robots" content="noindex"> -->
        <script>const sample = '<meta name="robots" content="noindex">';</script>
        <link href='${canonical}' rel='canonical'>
        ${affected ? scenario.meta ?? '' : ''}</head><body>Product content</body></html>`);
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => { server.closeAllConnections(); server.close(resolve); }));
  const origin = `http://127.0.0.1:${server.address().port}`;
  for (const path of ['/baranak', '/taranak', ...servicePaths]) {
    for (const [name, settings, expected] of [
      ['healthy deployment', {}, null],
      ['noindex meta', { meta: '<META CONTENT="noindex, nofollow" NAME="robots">' }, /meta tag blocks indexing/],
      ['Googlebot none', { meta: '<meta name=googlebot content=none>' }, /meta tag blocks indexing/],
      ['header overrides index meta', { header: 'noindex', meta: '<meta name="robots" content="index, follow">' }, /X-Robots-Tag/],
      ['missing canonical', { canonical: '' }, /expected exactly one canonical/],
      ['wrong canonical', { canonical: 'https://www.roxinlabs.ir/' }, /expected exactly one canonical/],
      ['empty sitemap', { emptySitemap: true }, /sitemap.xml: missing/],
      ['missing sitemap entry', { missingSitemapEntry: true }, /sitemap.xml: missing/],
      ['HTTP error', { status: 503 }, /expected HTTP 200/],
      ['redirect', { status: 302 }, /expected HTTP 200/],
    ]) {
      await t.test(`${path}: ${name}`, async () => {
        scenario = { ...settings, path };
        const failures = await checkDeployment(origin);
        if (expected) assert.ok(failures.some(message => message.includes(path) && expected.test(message)), failures.join('\n'));
        else assert.deepEqual(failures, []);
      });
    }
  }
});
