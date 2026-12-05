# Search discoverability

The public site is https://www.roxinlabs.ir/. The homepage routes visitors to
`/baranak` and `/taranak`; each product page owns its detailed Persian content.
Server-rendered copy, descriptive links, unique titles/descriptions, and separate
canonical URLs let search engines discover either product directly.

## Baranak service pages

`/baranak` uses the approved umbrella message and links to four focused pages:

- `/baranak/playhouses`: finding playhouses and checking conditions before a visit.
- `/baranak/workshops`: published classes, workshops, events, and conditional online ticketing.
- `/baranak/games`: digital activities and the same-browser daily-use limit.
- `/baranak/growth`: dated growth measurements and checkup records, not diagnosis.

These are static App Router Server Components. The shared Baranak layout preserves
the product theme and navigation. Each service has a unique title, description,
self-referencing canonical, visible breadcrumbs and matching BreadcrumbList data,
related service links, and a sitemap entry. `app/baranak/services.ts` owns service
names, summaries, and routes; `app/seo.ts` includes them in the indexing policy.

Nationwide support does not promise published inventory in every city. Do not
generate city pages without useful local information. Childcare is still planned:
do not publish an available-service page until its scope and availability are
confirmed. No fixed age cutoff has been approved.

## Production deployment

Run `pnpm build`, then `pnpm start` on any supported hosting platform. No SEO
environment variables are required: the default canonical origin is
`https://www.roxinlabs.ir`, public pages allow indexing, and the sitemap and
robots sitemap reference are generated. `pnpm build:production` is a compatibility
alias for the same build.

On Vercel, keep the Next.js preset and use `pnpm build` (or its detected build
command). Leave the output directory at its framework default.

Optional build-time overrides:

```text
ROXIN_SITE_URL=https://another-confirmed-production-domain.example
ROXIN_ENABLE_INDEXING=false
```

Only override the origin when intentionally changing the canonical production
domain. Invalid origin overrides disable indexing. An existing explicit
`ROXIN_ENABLE_INDEXING=false` continues to disable indexing; remove it from
production settings if present.

Vercel's `VERCEL_ENV=preview` or `development` automatically disables indexing,
even if the legacy indexing flag is true. Other preview/staging platforms must
set `ROXIN_ENABLE_INDEXING=false` before building: a generic build cannot infer
whether its eventual host is production or staging. Canonicals still identify
the production domain, and disabled builds omit sitemap entries and its robots
reference. Keep crawling allowed so search engines can read the noindex tag.

Changes to these settings require a fresh build/deployment because pages and
metadata routes are generated during the build.

After deploying:

- Run `pnpm check:seo:deployment`. It fetches the live homepage, `/baranak`,
  `/taranak`, and `/sitemap.xml`; exits nonzero on request failures, non-200
  responses, indexing-blocking meta/HTTP directives, incorrect or missing
  canonicals, or missing sitemap entries. It checks server HTML, not browser
  rendering or Google's index. Run it after each production deployment.
- To check a locally served production build, use
  `pnpm check:seo:deployment http://localhost:3000`. Requests go to that host,
  but expected canonicals and sitemap URLs remain on `https://www.roxinlabs.ir`.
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
entries, crawler rules, and deployment-check regression fixtures without external
network access. The separate deployment command verifies live HTTP responses.
Neither command verifies Googlebot-specific firewall rules,
search indexing, ranking, or citations. Search eligibility is not a guarantee of
appearance.

Sources:

- https://developers.openai.com/api/docs/bots
- https://developers.google.com/search/docs/appearance/ai-features
