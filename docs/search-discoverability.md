# Search discoverability

The public site is https://www.roxinlabs.ir/. The homepage routes visitors to
`/baranak` and `/taranak`; each product page owns its detailed Persian content.
Server-rendered copy, descriptive links, unique titles/descriptions, and separate
canonical URLs let search engines discover either product directly.

## Production deployment

Run `pnpm build:production`, then `pnpm start`. The build command sets:

```text
ROXIN_SITE_URL=https://www.roxinlabs.ir
ROXIN_ENABLE_INDEXING=true
```

These values must be present at build time because the metadata routes and pages
are generated during the build. If the deployment platform runs `pnpm build`
instead, configure both variables there before rebuilding. Set the same values
in the production runtime if pages are later changed to render dynamically.

For preview deployments use `pnpm build` with `ROXIN_ENABLE_INDEXING=false`.
Do not use `build:production` for a preview. The default configuration remains
noindex unless a valid HTTPS origin and explicit indexing opt-in are present.

After deploying:

- Check `/`, `/baranak`, and `/taranak` return HTTP 200 without authentication.
- Inspect their rendered HTML for `index, follow`, unique title/description,
  and a self-referencing canonical on `https://www.roxinlabs.ir`.
- Check `/sitemap.xml` includes all three URLs and `/robots.txt` advertises it.
- Ensure the CDN/firewall does not challenge Googlebot or OAI-SearchBot and does
  not inject an `X-Robots-Tag: noindex` header.
- Submit `https://www.roxinlabs.ir/sitemap.xml` in Google Search Console and
  inspect the two product URLs. Monitor actual indexing and referrals.

## Google and AI search

The existing wildcard robots rule allows crawling, including OAI-SearchBot.
OpenAI documents OAI-SearchBot separately from its training crawler GPTBot;
training access is not a requirement for search visibility. No crawler policy
change is needed for this work.

Keep important product facts in visible text, with claims supported by real
product behavior. Do not duplicate every detail onto the homepage, invent
reviews/prices, or add special AI files merely to promise citations.

`pnpm test:seo` checks production and preview metadata, canonical URLs, sitemap
entries, and crawler rules. It does not verify deployed headers, firewall rules,
search indexing, ranking, or citations. Search eligibility is not a guarantee of
appearance.

Sources:

- https://developers.openai.com/api/docs/bots
- https://developers.google.com/search/docs/appearance/ai-features
