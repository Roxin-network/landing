const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, rmSync, statSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

const serviceRoutes = ['playhouses', 'workshops', 'games', 'growth'];
const taranakRoutes = ['admission', 'accounting', 'online-sales'];

test('Taranak server content, production discovery and preview indexing safeguards', () => {
  const output = mkdtempSync(join(tmpdir(), 'roxin-seo-'));
  try {
    execFileSync(process.execPath, [
      require.resolve('typescript/bin/tsc'),
      'app/seo.ts', 'app/sitemap.ts', 'app/robots.ts', 'app/taranak/page.tsx',
      'app/(company)/pricing/page.tsx',
      ...taranakRoutes.map(route => `app/taranak/${route}/page.tsx`),
      '--outDir', output, '--module', 'commonjs', '--target', 'es2020',
      '--jsx', 'react-jsx', '--esModuleInterop', '--resolveJsonModule', '--skipLibCheck',
    ]);
    const check = `
      const assert = require('node:assert/strict');
      const { pageMetadata, siteOrigin, indexablePaths } = require('./seo.js');
      for (const service of ${JSON.stringify(serviceRoutes)}) {
        assert.ok(indexablePaths.includes('/baranak/' + service));
      }
      const sitemap = require('./sitemap.js').default();
      const robots = require('./robots.js').default();
      const enabled = process.env.EXPECT_INDEX === 'true';
      const { createElement } = require('react');
      const { renderToStaticMarkup } = require('react-dom/server');
      const taranak = require('./taranak/page.js');
      const html = renderToStaticMarkup(createElement(taranak.default));
      assert.equal((html.match(/<h1\\b/g) || []).length, 1);
      assert.equal((html.match(/<main\\b/g) || []).length, 1);
      const heading = html.match(/<h1\\b[^>]*>(.*?)<\\/h1>/s)[1].replace(/<[^>]*>/g, '');
      assert.equal(heading, 'از پذیرش کودک تا صورت‌حساب خانواده');
      for (const text of [
        'ترانک؛ نرم‌افزار مدیریت خانهٔ بازی', 'پیگیری زمان بازی',
        'هزینهٔ ترانک چقدر است؟',
        'ترانک روی چه دستگاهی کار می‌کند و آیا اینترنت لازم دارد؟',
        'شرایط آموزش و پشتیبانی چیست؟', 'آیا می‌توانم اطلاعات نرم‌افزار قبلی را منتقل کنم؟',
      ]) assert.ok(html.includes(text), 'missing server content: ' + text);
      const faq = html.match(/<section\\b[^>]*id="faq"[^>]*>(.*?)<\\/section>/s)[1];
      assert.equal((faq.match(/<details\\b/g) || []).length, 7);
      assert.equal((faq.match(/<summary\\b/g) || []).length, 7);
      for (const [, answer] of faq.matchAll(/<details\\b[^>]*>.*?<\\/summary>(.*?)<\\/details>/gs)) {
        assert.ok(answer.replace(/<[^>]*>/g, '').trim().length > 40, 'FAQ answer must be in server HTML');
      }
      for (const text of ['اتصال اینترنت', 'امکانات و قیمت طرح‌ها را در صفحهٔ قیمت ترانک مقایسه کنید', 'ثبت‌نام کنید']) {
        assert.ok(faq.includes(text), 'missing buyer qualification: ' + text);
      }
      for (const text of ['عملیات و فروش', 'مشتریان و بسته‌ها', 'انبار و حسابداری', 'شیفت و پرسنل']) {
        assert.ok(html.includes(text), 'report detail must be in server HTML: ' + text);
      }
      const pricing = html.match(/<section\\b[^>]*id="pricing"[^>]*>(.*?)<\\/section>/s)[1];
      for (const text of ['بدون هزینهٔ عضویت', '۱۰٪', '۱ ماه رایگان', 'جذب مشتری و فروش آنلاین', 'صفر تومان', 'اشتراک']) {
        assert.ok(pricing.includes(text), 'missing commercial boundary: ' + text);
      }
      assert.ok(!/<details\\b|\\bhidden(?:[\\s=>])/.test(pricing), 'pricing must be visible without interaction');
      assert.ok(pricing.includes('href="/pricing"'), 'pricing summary must link to full pricing page');
      assert.ok(!/<main\\b[^>]*\\bhidden(?:[\\s=>])/.test(html));
      assert.ok(html.indexOf('id="pricing"') < html.indexOf('id="faq"'));
      const hero = html.match(/<section\\b[^>]*aria-labelledby="hero-title"[^>]*>(.*?)<\\/section>/s)[1];
      for (const text of ['شروع ۱ ماه رایگان', 'مدیریت کسب‌وکار: ۱ ماه رایگان؛ ادامه با اشتراک', 'مقایسهٔ طرح‌های ترانک', 'کارمزد هر فروش ۱۰٪']) {
        assert.ok(hero.includes(text), 'missing trial context: ' + text);
      }
      const shortcuts = html.match(/<nav class="mobile-shortcuts"[^>]*>(.*?)<\\/nav>/s)[1];
      for (const target of ['#pricing', '#faq']) assert.ok(shortcuts.includes('href="' + target + '"'));
      assert.ok(html.includes('id="getting-started"'));
      const trial = html.match(/<section\\b[^>]*aria-labelledby="trial-start-title"[^>]*>(.*?)<\\/section>/s)[1];
      assert.ok(trial.includes('href="https://taranak.app"'));
      assert.ok(trial.includes('شروع ۱ ماه رایگان'));
      assert.ok(trial.includes('href="/pricing"'));
      assert.ok(!html.includes('۶ ماه رایگان'), 'outdated trial offer must not be rendered');
      assert.ok(html.indexOf('id="demo"') < html.indexOf('class="section trial-start"'));
      const ids = [...html.matchAll(/\\bid="([^"]+)"/g)].map(match => match[1]);
      assert.equal(new Set(ids).size, ids.length, 'duplicate page IDs');
      for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
        assert.ok(ids.includes(target), 'missing anchor target: ' + target);
      }
      assert.equal((html.match(/class="product-bill"/g) || []).length, 1);
      assert.equal((html.match(/پذیرش و فروشگاه/g) || []).length, 1, 'demo topics should appear only in the form');
      assert.ok(html.includes('فروش مستقل ثبت کنید'));
      assert.ok(html.includes('/media/taranak-report-row.webp'));
      assert.ok(html.includes('/media/taranak-invoice-detail.webp'));
      assert.ok(html.includes('href="/baranak"'));
      assert.ok(html.includes('href="#demo"'));
      const form = html.match(/<form\\b[^>]*>/)[0];
      assert.ok(form.includes('method="post"'));
      assert.ok(form.includes('action="/api/demo"'));
      for (const field of ['name', 'place', 'phone', 'topic']) {
        assert.ok(html.includes('name="' + field + '"'));
      }
      assert.ok(indexablePaths.includes('/taranak'));
      assert.ok(taranak.metadata.title.includes('مدیریت و حسابداری خانه بازی، جذب مشتری و فروش اینترنتی'));
      assert.ok(taranak.metadata.description.includes('ترانک'));
      assert.equal(taranak.metadata.robots.index, enabled);
      assert.equal(taranak.metadata.robots.follow, enabled);
      if (siteOrigin) {
        assert.equal(taranak.metadata.alternates.canonical, siteOrigin + '/taranak');
      } else assert.equal(taranak.metadata.alternates, undefined);
      const { taranakFeatures } = require('./taranak/features.js');
      const titles = new Set([taranak.metadata.title]);
      const descriptions = new Set([taranak.metadata.description]);
      const pricingPage = require('./(company)/pricing/page.js');
      const pricingHtml = renderToStaticMarkup(createElement(pricingPage.default));
      const pricingHeading = pricingHtml.match(/<header class="r-checkout-heading">(.*?)<\\/header>/s)[1];
      assert.match(pricingHeading, /<a class="r-button r-primary" href="https:\\/\\/taranak\\.app">آزمایش یک‌ماههٔ مدیریت ترانک<\\/a>/,
        'the hero action must name the management trial');
      assert.match(pricingHeading, /پذیرش، حسابداری و امور پرسنلی خانهٔ بازی را ۱ ماه رایگان امتحان کنید/);
      assert.match(pricingHeading, /<\\/a><p class="r-checkout-trial-price">پس از دورهٔ آزمایشی: اشتراک سالانه از ۴٬۰۰۰٬۰۰۰ تومان<\\/p>/);
      assert.doesNotMatch(pricingHeading, /بارانک/, 'the hero focuses on the management trial');
      assert.equal((pricingHtml.match(/<h1\\b/g) || []).length, 1);
      assert.equal((pricingHtml.match(/<main\\b/g) || []).length, 1);
      assert.ok(pricingHtml.includes('id="main"'), 'company skip link needs its main target');
      assert.ok(indexablePaths.includes('/pricing'));
      assert.equal(pricingPage.metadata.robots.index, enabled);
      assert.equal(pricingPage.metadata.robots.follow, enabled);
      if (siteOrigin) {
        assert.equal(pricingPage.metadata.alternates.canonical, siteOrigin + '/pricing');
      } else assert.equal(pricingPage.metadata.alternates, undefined);
      assert.ok(!titles.has(pricingPage.metadata.title));
      assert.ok(!descriptions.has(pricingPage.metadata.description));
      titles.add(pricingPage.metadata.title);
      descriptions.add(pricingPage.metadata.description);
      for (const text of [
        'عضویت رایگان', '۱۰٪ کارمزد هر فروش', '۱ ماه رایگان', 'در این صفحه پرداختی انجام نمی‌شود',
      ]) assert.ok(pricingHtml.includes(text), 'missing public offer detail: ' + text);
      const { discountedPrice, plans, toman } = require('./(company)/pricing/catalog.js');
      const cards = [...pricingHtml.matchAll(/<article class="r-plan-card" id="plan-([a-z]+)"[^>]*>(.*?)<\\/article>/gs)];
      assert.deepEqual(cards.map(([, id]) => id), ['free', 'standard', 'pro', 'lifetime']);
      assert.doesNotMatch(pricingHtml, /role="switch"|type="range"/, 'plans replace the configurator');
      for (const [index, [, id, card]] of cards.entries()) {
        const plan = plans[index];
        const title = id === 'free' ? 'انتشار و فروش در بارانک' : plan.title;
        assert.ok(card.includes('>' + title + '</h3>'));
        assert.ok(!card.includes('۴٬۰۰۰٬۰۰۰ تومان'), 'the annual starting price is not assigned to a tier');
        const price = plan.totalIrr === null ? 'استعلام قیمت' : plan.totalIrr === 0 ? 'رایگان' : toman(plan.totalIrr);
        assert.ok(card.includes('<strong>' + price + '</strong>'));
        assert.equal(card.includes('<del>'), plan.originalIrr !== null && plan.originalIrr > plan.totalIrr);
        if (index > 0) assert.ok(card.includes('همهٔ امکانات طرح ' + plans[index - 1].title));
        assert.equal(card.includes('aria-controls="pricing-consultation"'), index > 0);
      }
      assert.deepEqual([...pricingHtml.matchAll(/<dialog id="([^"]+)"/g)].map(([, id]) => id), ['pricing-consultation']);
      assert.ok(cards[0][2].includes('href="/taranak/online-sales"'));
      assert.ok(pricingHtml.includes('href="/taranak"'));
      const comparison = pricingHtml.split('<section class="r-plan-comparison"')[1].split('</section>')[0];
      assert.doesNotMatch(pricingHtml, /مادام‌العمر|جزئیات پیشنهادی طرح‌های پایه و استاندارد/);
      assert.equal((comparison.match(/<table\\b/g) ?? []).length, 1);
      assert.deepEqual([...comparison.matchAll(/<th scope="col">([^<]+)<\\/th>/g)].map(([, title]) => title),
        ['امکانات', 'رایگان', 'پایه', 'استاندارد', 'حرفه‌ای']);
      const groups = [...comparison.matchAll(/<tbody id="(plan-module-[^"]+-rows)"([^>]*)>(.*?)<\\/tbody>/gs)];
      assert.deepEqual(groups.map(([, id]) => id), ['overview', 'play-center', 'accounting', 'staff'].map(id => 'plan-module-' + id + '-rows'));
      const featureRows = group => [...group.matchAll(/<tr><th scope="row"><div class="r-plan-comparison-fold"><div><div>([^<]+)<\\/div><\\/div><\\/div><\\/th>(.*?)<\\/tr>/gs)];
      assert.match(groups[0][2], /data-expanded="true"/);
      const rows = featureRows(groups[0][3]);
      assert.deepEqual(rows.map(([, feature]) => feature), plans.flatMap((plan) => plan.features));
      for (const [, feature, cells] of rows) {
        const statuses = [...cells.matchAll(/<td>(.*?)<\\/td>/gs)].map(([, cell]) =>
          cell.includes('class="r-plan-comparison-check"') && cell.includes('در طرح وجود دارد'));
        const firstTier = plans.findIndex((plan) => plan.features.includes(feature));
        assert.deepEqual(statuses, plans.map((_, index) => index >= firstTier), feature);
        assert.equal((cells.match(/ذکر نشده است/g) ?? []).length, firstTier);
      }
      assert.match(comparison, /تیک‌های بخش‌های پیشنهادی هنوز نهایی نیستند/);
      assert.deepEqual(groups.slice(1).map(([, , , group]) => featureRows(group).length), [56, 24, 13]);
      for (const [, id, attributes, group] of groups.slice(1)) {
        assert.ok(comparison.includes('aria-expanded="true" aria-controls="' + id + '"'));
        assert.match(attributes, /data-expanded="true"/);
        assert.doesNotMatch(attributes, /\\binert\\b/);
        const proposed = featureRows(group).map(([, , cells]) =>
          [...cells.matchAll(/<td>(.*?)<\\/td>/g)].map(([, cell]) => {
            assert.equal(cell.includes('r-plan-comparison-check'), cell.includes('پیشنهاد شده'));
            return cell.includes('پیشنهاد شده');
          }));
        assert.ok(proposed.every((statuses) => statuses.length === 4 && !statuses[0] && statuses[2] && statuses[3]), id);
        assert.ok(proposed.some((statuses) => statuses[1]) && proposed.some((statuses) => !statuses[1]), id);
      }
      const standard = plans[1];
      plans[1] = { ...standard, originalIrr: 10000000, totalIrr: discountedPrice(10000000, 0.15) };
      const pricedHtml = renderToStaticMarkup(createElement(pricingPage.default));
      plans[1] = standard;
      const pricedCard = pricedHtml.split('id="plan-standard"')[1].split('</article>')[0];
      assert.match(pricedCard, /<del>.*?۱٬۰۰۰٬۰۰۰ تومان<\\/del><strong>۸۵۰٬۰۰۰ تومان<\\/strong>/);
      const pricingFaq = pricingHtml.match(/<section\\b[^>]*aria-labelledby="pricing-faq-title"[^>]*>(.*?)<\\/section>/s)[1];
      assert.equal((pricingFaq.match(/<details\\b/g) || []).length, 4);
      for (const [, answer] of pricingFaq.matchAll(/<details\\b[^>]*>.*?<\\/summary>(.*?)<\\/details>/gs)) {
        assert.ok(answer.replace(/<[^>]*>/g, '').trim().length > 40, 'pricing FAQ answer must be in server HTML');
      }
      for (const route of ${JSON.stringify(taranakRoutes)}) {
        const path = '/taranak/' + route;
        const feature = Object.values(taranakFeatures).find(item => item.href === path);
        assert.ok(feature, 'guide missing from feature list: ' + path);
        assert.ok(indexablePaths.includes(path), 'guide missing from indexing allowlist: ' + path);
        assert.ok(html.includes('href="' + path + '"'), 'overview must link to guide: ' + path);
        const guide = require('./taranak/' + route + '/page.js');
        const guideHtml = renderToStaticMarkup(createElement(guide.default));
        assert.equal((guideHtml.match(/<h1\\b/g) || []).length, 1);
        assert.equal((guideHtml.match(/<main\\b/g) || []).length, 1);
        assert.ok(guideHtml.includes('<h1>' + feature.name + '</h1>'));
        assert.ok(!titles.has(guide.metadata.title), 'guide title must be unique');
        assert.ok(!descriptions.has(guide.metadata.description), 'guide description must be unique');
        titles.add(guide.metadata.title);
        descriptions.add(guide.metadata.description);
        assert.equal(guide.metadata.robots.index, enabled);
        assert.equal(guide.metadata.robots.follow, enabled);
        if (siteOrigin) {
          assert.equal(guide.metadata.alternates.canonical, new URL(path, siteOrigin).href);
          const schema = JSON.parse(guideHtml.match(/<script type="application\\/ld\\+json">(.*?)<\\/script>/s)[1]);
          assert.equal(schema['@type'], 'BreadcrumbList');
          assert.deepEqual(schema.itemListElement.map(item => item.position), [1, 2, 3]);
          assert.equal(schema.itemListElement[1].item, siteOrigin + '/taranak');
          assert.equal(schema.itemListElement[2].item, guide.metadata.alternates.canonical);
          assert.equal(schema.itemListElement[2].name, feature.name);
        } else {
          assert.equal(guide.metadata.alternates, undefined);
          assert.ok(!guideHtml.includes('application/ld+json'));
        }
        for (const sibling of Object.values(taranakFeatures).filter(item => item.href !== path)) {
          assert.ok(guideHtml.includes('href="' + sibling.href + '"'), 'missing sibling link');
        }
        for (const target of ['/taranak', '/pricing', '/taranak#demo', 'https://taranak.app']) {
          assert.ok(guideHtml.includes('href="' + target + '"'), 'missing guide destination: ' + target);
        }
        const guideIds = [...guideHtml.matchAll(/\\bid="([^"]+)"/g)].map(match => match[1]);
        assert.equal(new Set(guideIds).size, guideIds.length, 'duplicate guide IDs');
        for (const [, target] of guideHtml.matchAll(/href="#([^"]+)"/g)) {
          assert.ok(guideIds.includes(target), 'missing guide anchor target');
        }
        assert.equal((guideHtml.match(/<details\\b/g) || []).length, 3);
        for (const [, answer] of guideHtml.matchAll(/<details\\b[^>]*>.*?<\\/summary>(.*?)<\\/details>/gs)) {
          assert.ok(answer.replace(/<[^>]*>/g, '').trim().length > 40, 'guide FAQ answer must be in server HTML');
        }
        const offer = guideHtml.match(/<section\\b[^>]*aria-labelledby="guide-offer-title"[^>]*>(.*?)<\\/section>/s)[1];
        for (const text of ['عضویت و انتشار در بارانک رایگان است', '۱۰٪', '۱ ماه', 'اشتراک', 'href="/pricing"']) {
          assert.ok(offer.includes(text), 'missing guide commercial boundary: ' + text);
        }
        assert.ok(!/<details\\b|\\bhidden(?:[\\s=>])/.test(offer), 'guide pricing must be visible');
        assert.ok(!/<main\\b[^>]*\\bhidden(?:[\\s=>])/.test(guideHtml));
        if (route === 'admission') {
          for (const text of ['۱۰۴۲', '۲۴۰٬۰۰۰', '۸۰٬۰۰۰', '۳۲۰٬۰۰۰', 'فروش مستقل', 'تعرفهٔ پیشنهادی']) {
            assert.ok(guideHtml.includes(text), 'missing admission example or qualification: ' + text);
          }
        } else if (route === 'accounting') {
          for (const text of ['۱۰۴۲', 'محدودهٔ دسترسی', 'گردش حساب', 'تراز آزمایشی', 'اختلاف', '/media/taranak-invoice-detail.webp']) {
            assert.ok(guideHtml.includes(text), 'missing accounting detail: ' + text);
          }
        } else {
          for (const text of ['تأیید و انتشار', 'واجد شرایط', 'به اشتراک مدیریت وابسته نیستند', '/media/baranak-discovery.webp']) {
            assert.ok(guideHtml.includes(text), 'missing online sales qualification: ' + text);
          }
          assert.ok(guideHtml.includes('href="/baranak/playhouses"'));
          assert.ok(guideHtml.includes('href="/baranak/workshops"'));
        }
      }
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
      const env = { ...process.env, EXPECT_INDEX: expected, NODE_PATH: join(process.cwd(), 'node_modules') };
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

test('Taranak logo stays below 100 KB', () => {
  assert.ok(statSync('public/media/taranak-mark.png').size <= 100000);
});

test('Baranak service pages render useful linked content and matching breadcrumbs on the server', () => {
  const output = mkdtempSync(join(tmpdir(), 'roxin-baranak-'));
  try {
    execFileSync(process.execPath, [
      require.resolve('typescript/bin/tsc'),
      'app/baranak/page.tsx',
      ...serviceRoutes.map(route => `app/baranak/${route}/page.tsx`),
      '--outDir', output, '--module', 'commonjs', '--target', 'es2020',
      '--jsx', 'react-jsx', '--esModuleInterop', '--skipLibCheck',
    ]);
    const check = `
      const assert = require('node:assert/strict');
      const { createElement } = require('react');
      const { renderToStaticMarkup } = require('react-dom/server');
      const hub = require('./baranak/page.js');
      const { baranakServices } = require('./baranak/services.js');
      const services = Object.values(baranakServices);
      const render = Page => renderToStaticMarkup(createElement(Page));
      const hubHtml = render(hub.default);
      const ids = [...hubHtml.matchAll(/\\bid="([^"]+)"/g)].map(match => match[1]);
      assert.equal(new Set(ids).size, ids.length, 'duplicate page IDs');
      for (const [, target] of hubHtml.matchAll(/href="#([^"]+)"/g)) {
        assert.ok(ids.includes(target), 'missing anchor target: ' + target);
      }
      const titles = new Set([hub.metadata.title]);
      const descriptions = new Set([hub.metadata.description]);
      for (const route of ${JSON.stringify(serviceRoutes)}) {
        const page = require('./baranak/' + route + '/page.js');
        const service = baranakServices[route];
        const html = render(page.default);
        assert.equal((html.match(/<h1\\b/g) || []).length, 1);
        assert.equal((html.match(/<main\\b/g) || []).length, 1);
        assert.ok(html.includes('id="baranak-main"'));
        assert.ok(html.includes('<h1>' + service.name + '</h1>'));
        assert.ok(html.includes('<h2'));
        assert.ok(html.includes('href="/baranak"'));
        assert.ok(hubHtml.includes('href="' + service.href + '"'));
        assert.equal(hubHtml.split('href="' + service.href + '"').length - 1, 1,
          'each service needs one contextual body link');
        for (const related of services.filter(item => item.href !== service.href)) {
          assert.ok(html.includes('href="' + related.href + '"'));
        }
        assert.equal(page.metadata.alternates.canonical, 'https://www.roxinlabs.ir' + service.href);
        assert.equal(page.metadata.robots.index, true);
        assert.ok(!titles.has(page.metadata.title), 'duplicate title');
        assert.ok(!descriptions.has(page.metadata.description), 'duplicate description');
        titles.add(page.metadata.title);
        descriptions.add(page.metadata.description);
        const schema = JSON.parse(html.match(/<script type="application\\/ld\\+json">(.*?)<\\/script>/s)[1]);
        assert.equal(schema['@type'], 'BreadcrumbList');
        assert.deepEqual(schema.itemListElement.map(item => item.position), [1, 2, 3]);
        assert.equal(schema.itemListElement[2].name, service.name);
        assert.equal(schema.itemListElement[2].item, page.metadata.alternates.canonical);
      }
      assert.equal((hubHtml.match(/<h1\\b/g) || []).length, 1);
      assert.equal((hubHtml.match(/<main\\b/g) || []).length, 1);
      const heading = hubHtml.match(/<h1\\b[^>]*>(.*?)<\\/h1>/s)[1].replace(/<[^>]*>/g, '');
      assert.ok(heading.includes('بازی کودک'));
      assert.ok(hubHtml.includes('href="/taranak"'));
      assert.ok(hubHtml.includes('/media/baranak-discovery.webp'));
      assert.equal((hubHtml.match(/<details\\b/g) || []).length, 5);
      for (const [, answer] of hubHtml.matchAll(/<details\\b[^>]*>.*?<\\/summary>(.*?)<\\/details>/gs)) {
        assert.ok(answer.replace(/<[^>]*>/g, '').trim().length > 40, 'parent FAQ answer must be in server HTML');
      }
      for (const text of ['اطلاعات منتشرشده', 'شرایط حضور همراه', 'همان مرورگر', 'متصل به ترانک']) {
        assert.ok(hubHtml.includes(text), 'missing parent qualification: ' + text);
      }
      assert.ok(!/<main\\b[^>]*\\bhidden(?:[\\s=>])/.test(hubHtml));
      assert.ok(hubHtml.indexOf('id="play"') < hubHtml.indexOf('id="visits"'));
      assert.ok(!hubHtml.includes('پرستار کودک'));
    `;
    execFileSync(process.execPath, ['-e', check], {
      cwd: output,
      env: {
        ...process.env,
        NODE_PATH: join(process.cwd(), 'node_modules'),
        ROXIN_SITE_URL: 'https://www.roxinlabs.ir',
        ROXIN_ENABLE_INDEXING: 'true',
        VERCEL_ENV: 'production',
      },
    });
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});
