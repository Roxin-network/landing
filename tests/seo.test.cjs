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
      '--jsx', 'react-jsx', '--esModuleInterop', '--skipLibCheck',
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
      for (const text of ['اتصال اینترنت', 'جمع هزینه را در صفحهٔ قیمت ترانک ببینید', 'ثبت‌نام کنید']) {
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
      for (const text of ['شروع ۱ ماه رایگان', 'مدیریت کسب‌وکار: ۱ ماه رایگان؛ ادامه با اشتراک', 'انتخاب ماژول و مشاهدهٔ هزینه', 'کارمزد هر فروش ۱۰٪']) {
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
      assert.match(pricingHeading, /<a class="r-button r-primary" href="https:\\/\\/taranak\\.app">[^<]+<\\/a>/,
        'self-service must be visible before the package builder');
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
      const moduleFeatures = [...pricingHtml.matchAll(/<details class="r-checkout-disclosure"([^>]*)>.*?<ul class="r-checkout-features">(.*?)<\\/ul>/gs)];
      const expectedActions = [
        ['جشن‌های خصوصی و رویدادها', 'تعداد مهمان', 'دریافت شهریه', 'پروندهٔ مشتریان', 'ساعت کاری و تنظیمات پایه'],
        ['با طرف حساب تسویه کنید', 'انتقال وجه', 'حساب تسویه', 'اعلان‌های حسابداری', 'اصلاح سند'],
        ['موجودی کالا', 'فاکتور خرید', 'تخفیف', 'سوابق فاکتورهای خرید و فروش', 'برگشت کالا'],
        ['فایل اکسل', 'اضافه‌کاری و مرخصی', 'فرمول هر کارمند', 'فیش حقوقی و ریز محاسبات', 'ماندهٔ حقوق'],
      ];
      assert.equal(moduleFeatures.length, expectedActions.length);
      for (const [index, [, attributes, actions]] of moduleFeatures.entries()) {
        assert.ok(!attributes.includes('open'), 'module features start collapsed');
        for (const action of expectedActions[index]) assert.ok(actions.includes(action), 'missing module action: ' + action);
      }
      const termPicker = [...pricingHtml.matchAll(/<fieldset class="r-checkout-package-term"[^>]*>(.*?)<\\/fieldset>/gs)];
      assert.equal(termPicker.length, 1, 'one duration picker for the entire package');
      assert.ok(termPicker[0].index < pricingHtml.indexOf('<article class="r-checkout-card">'));
      const sliders = pricingHtml.match(/<input\\b[^>]*type="range"[^>]*>/g) ?? [];
      assert.equal(sliders.length, 1);
      assert.ok(termPicker[0][1].includes(sliders[0]));
      assert.ok(sliders[0].includes('name="package-term"') && sliders[0].includes('aria-valuetext="۱۲ ماه"'));
      const stops = [...termPicker[0][1].matchAll(/<button\\b[^>]*aria-pressed="(true|false)"[^>]*>.*?<span>([^<]+)<\\/span><\\/button>/g)];
      assert.deepEqual(stops.map(([, , label]) => label), ['۱ ماه', '۳ ماه', '۶ ماه', '۱۲ ماه']);
      for (const [index, [, selected]] of stops.entries()) {
        assert.equal(selected === 'true', index === 3);
      }
      assert.ok(!pricingHtml.includes('۳۰٪ تخفیف برای همهٔ اشتراک‌های پولی ماژول‌ها'));
      const moduleSwitches = [...pricingHtml.matchAll(/<article class="r-checkout-card">.*?(<input[^>]*role="switch"[^>]*>).*?<\\/article>/gs)];
      assert.equal(moduleSwitches.length, expectedActions.length);
      for (const [index, [, control]] of moduleSwitches.entries()) {
        assert.equal(control.includes('checked=""'), index === 0, 'only the main module is selected by default');
        assert.ok(!control.includes('disabled=""'), 'modules can be toggled with the default selection');
      }
      const receipt = pricingHtml.match(/<aside\\b[^>]*id="pricing-receipt"[^>]*>(.*?)<\\/aside>/s)[1];
      assert.match(receipt, /<dt><bdi>مدیریت خانهٔ بازی<\\/bdi><\\/dt><dd>۱۲ ماه<\\/dd>/);
      assert.match(receipt, /<dt><bdi>انتشار در بارانک<\\/bdi><\\/dt><dd>عضویت رایگان<\\/dd>/);
      assert.match(receipt, /<dt><bdi>پشتیبانی عادی<\\/bdi><\\/dt><dd>۱۲ ماه<\\/dd>/);
      assert.match(receipt, /<button[^>]+class="r-button r-secondary"[^>]*>درخواست مشاوره<\\/button>/);
      assert.match(pricingHtml, /id="pricing-dialog-title">درخواست مشاوره دربارهٔ بسته<\\/h2>/);
      assert.match(receipt, /class="r-checkout-total" aria-live="polite" aria-atomic="true">.*?<span class="r-checkout-sr">۳٬۰۸۰٬۰۰۰ تومان<\\/span><span aria-hidden="true">/);
      assert.match(pricingHtml, /class="r-checkout-mobile-total" href="#pricing-receipt">.*?<span class="r-checkout-sr">۳٬۰۸۰٬۰۰۰ تومان<\\/span><span aria-hidden="true">/);
      const baranak = pricingHtml.match(/<section\\b[^>]*aria-labelledby="pricing-baranak-title"[^>]*>(.*?)<\\/section>/s)[1];
      const baranakSwitch = baranak.match(/<input[^>]*role="switch"[^>]*>/)[0];
      assert.ok(baranakSwitch.includes('checked=""') && !baranakSwitch.includes('disabled=""'),
        'Baranak is selected by default and can be turned off');
      assert.match(baranak, /<button[^>]*popovertarget="pricing-baranak-info"[^>]*aria-label="دربارهٔ انتشار در بارانک"/i);
      assert.match(baranak, /id="pricing-baranak-info" popover="auto"/);
      assert.match(baranak, /target="_blank"[^>]*rel="noopener noreferrer"[^>]*href="\\/taranak\\/online-sales"/);
      for (const [id, route] of [['core', '/taranak/admission'], ['accounting', '/taranak/accounting']]) {
        assert.ok(pricingHtml.includes('popoverTarget="pricing-' + id + '-info"'));
        const popup = pricingHtml.split('id="pricing-' + id + '-info" popover="auto"')[1].split('</div>')[0];
        assert.ok(popup.includes('<p>'), 'guide should summarize the module before opening a new tab');
        assert.ok(popup.includes('target="_blank" rel="noopener noreferrer" href="' + route + '"'));
      }
      const priceRows = [...pricingHtml.matchAll(/<div class="r-checkout-term-price">(.*?)<\\/div>/gs)].map(([, row]) => row);
      const expectedPrices = [
        ['۴٬۴۰۰٬۰۰۰', '۳٬۰۸۰٬۰۰۰'],
        ['۲٬۴۰۰٬۰۰۰', '۱٬۶۸۰٬۰۰۰'],
        ['۵٬۴۵۰٬۰۰۰', '۳٬۸۱۵٬۰۰۰'],
        ['۲۵٬۰۰۰٬۰۰۰', '۱۷٬۵۰۰٬۰۰۰'],
      ];
      assert.equal(priceRows.length, expectedPrices.length, 'one price row per module at the default term');
      for (const [index, [original, discounted]] of expectedPrices.entries()) {
        const [listPrice, finalPrice] = priceRows[index].split('</del><strong>');
        assert.ok(listPrice.startsWith('<del>') && listPrice.includes(original + '</bdi>'));
        assert.ok(finalPrice?.includes(discounted + '</bdi> <small>تومان</small>'));
      }
      const support = pricingHtml.match(/<section\\b[^>]*aria-labelledby="pricing-support-title"[^>]*>(.*?)<\\/section>/s)[1];
      const tiers = [...support.matchAll(/<label\\b[^>]*>(.*?)<\\/label>/gs)].map(([, tier]) => tier);
      const expected = [
        ['عادی', 'چت‌بات هوش مصنوعی و رفع خطاهای نرم‌افزار', 'رایگان'],
        ['طلایی', 'رفع مشکل حداکثر تا ۱۲ ساعت پس از ثبت تیکت', '۵٬۰۰۰٬۰۰۰ تومان'],
        ['VIP', 'پاسخ اولیه حداکثر تا ۱ ساعت است. زمان رفع مشکل تضمین نمی‌شود.', '۱۰٬۰۰۰٬۰۰۰ تومان'],
      ];
      assert.equal(tiers.length, expected.length);
      assert.ok(support.includes('مدت پشتیبانی: ۱۲ ماه'));
      for (const [index, [tier, details, price]] of expected.entries()) {
        assert.ok(tiers[index].includes('<bdi>' + tier + '</bdi>'));
        assert.ok(tiers[index].includes(details));
        assert.ok(tiers[index].includes('<span>' + price + '</span>'));
        assert.ok(!tiers[index].includes('disabled=""'), 'paid support is available with the main module selected');
      }
      for (const target of ['/taranak', '/taranak/admission', '/taranak/accounting', '/taranak/online-sales', '#pricing-receipt']) {
        assert.ok(pricingHtml.includes('href="' + target + '"'), 'missing pricing destination: ' + target);
      }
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
