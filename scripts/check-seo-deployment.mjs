import { pathToFileURL } from 'node:url';

const canonicalOrigin = 'https://www.roxinlabs.ir';
const paths = [
  '/', '/baranak', '/taranak', '/pricing',
  '/baranak/playhouses', '/baranak/workshops', '/baranak/games', '/baranak/growth',
  '/taranak/admission', '/taranak/accounting', '/taranak/online-sales',
];
const blocksIndexing = value => /\b(noindex|none)\b/i.test(value ?? '');

// shortcut: inspect the server HTML this site generates; use a browser audit for client-injected metadata.
function headTags(html, tag) {
  const clean = html.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '');
  const head = clean.match(/<head\b[^>]*>([\s\S]*?)<\/head\s*>/i)?.[1] ?? '';
  return [...head.matchAll(new RegExp(`<${tag}\\b[^>]*>`, 'gi'))].map(([element]) =>
    Object.fromEntries([...element.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)]
      .map(([, name, double, single, bare]) => [name.toLowerCase(), double ?? single ?? bare])));
}

export async function checkDeployment(origin = canonicalOrigin) {
  const failures = [];
  async function get(path) {
    const url = new URL(path, origin);
    try {
      const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
      if (response.status !== 200) {
        failures.push(`${path}: expected HTTP 200, received ${response.status}`);
        await response.body?.cancel();
        return;
      }
      if (blocksIndexing(response.headers.get('x-robots-tag'))) {
        failures.push(`${path}: X-Robots-Tag blocks indexing`);
      }
      return { response, body: await response.text() };
    } catch (error) {
      failures.push(`${path}: request failed (${error.message})`);
    }
  }

  for (const path of paths) {
    const result = await get(path);
    if (!result) continue;
    if (!result.response.headers.get('content-type')?.includes('text/html')) {
      failures.push(`${path}: expected HTML content`);
    }
    for (const meta of headTags(result.body, 'meta')) {
      if (/^(robots|googlebot)$/i.test(meta.name ?? '') && blocksIndexing(meta.content)) {
        failures.push(`${path}: ${meta.name} meta tag blocks indexing`);
      }
    }
    const canonicals = headTags(result.body, 'link')
      .filter(link => /(^|\s)canonical(\s|$)/i.test(link.rel ?? ''));
    const expected = new URL(path, canonicalOrigin).href;
    if (canonicals.length !== 1 || canonicals[0].href !== expected) {
      failures.push(`${path}: expected exactly one canonical pointing to ${expected}`);
    }
  }

  const sitemap = await get('/sitemap.xml');
  if (sitemap) {
    const locations = [...sitemap.body.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(match => match[1]);
    for (const path of paths) {
      const expected = new URL(path, canonicalOrigin).href;
      if (!locations.includes(expected)) failures.push(`/sitemap.xml: missing ${expected}`);
    }
  }
  return failures;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const failures = await checkDeployment(process.argv[2]);
  if (failures.length) {
    console.error(failures.join('\n'));
    process.exitCode = 1;
  } else {
    console.log('Deployment SEO checks passed: HTTP 200, indexing directives, canonicals, and sitemap membership.');
  }
}
