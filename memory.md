# Project decisions

- Deployment SEO checks are separate from offline SEO tests: passing helper tests cannot prove the deployed build is indexable. The live check inspects server HTML, HTTP indexing directives, canonical URLs, and sitemap membership for the three main public pages and all four Baranak service pages so a service-only regression cannot pass unnoticed; fixture tests break each Baranak route independently without relying on production availability. Local checks still expect the confirmed production canonical domain.

- Baranak's approved umbrella message is "بارانک؛ خدمات و سرگرمی برای کودکان، همراه خانواده‌ها". The hub introduces the available services; focused playhouse, workshop, game, and growth-record pages answer separate needs without forcing all keywords into one heading.
- Nationwide support means families can use Baranak across Iran; it does not imply published centers or events exist in every city. Childcare is still planned, so no available-service claim or indexable childcare placeholder is published. No fixed under-8 or under-12 age limit has been approved.
- Baranak routes share a server-rendered layout and service-page shell. One service catalog owns their names, descriptions, links, and sitemap membership; each page owns its distinct practical content. Existing preview indexing safeguards apply to every service route.

- The company homepage keeps product introductions and contact information concise, with product details on their own pages.
- Contact details come from the Baranak contact page source. Its displayed phone number and telephone link currently differ, so the homepage displays the number without a call link until the discrepancy is resolved.

- The homepage is a Persian RTL product chooser with equal prominence for Baranak and Taranak. Each card routes to its existing introduction page; compact mobile cards prioritize finding both choices.
- Homepage styles are scoped to the chooser so other company and product pages retain their presentation. Existing local fonts and logos avoid new dependencies.
- Search discovery relies on crawlable product pages and direct homepage links, not duplicated long-form homepage content. Ordinary builds default to indexing on the confirmed Roxin domain because requiring deployment opt-in caused production to serve noindex. Vercel previews/development automatically remain noindex; other staging hosts must opt out with `ROXIN_ENABLE_INDEXING=false` at build time. Optional origin overrides still require a valid HTTPS origin.
- The company footer uses audience labels for the product links and a rights notice. Social and privacy routes were removed at the user's request; neither route was included in the search sitemap.
- The compact header and its About/Contact navigation belong to the shared company layout, not homepage-only CSS, so direct loads and navigation render the same header on every company page.
- About Us explains Roxin's purpose and vision of connecting parents with busy playhouse managers. Product features and introductions stay on their dedicated pages.

- Taranak's buyer FAQ distinguishes free permanent Baranak place introduction from paid management subscriptions. It directs buyers to the authenticated subscription catalog after registering their place instead of publishing prices or terms that can change. Verified sources: `/mnt/workspace/code/roxin/src/apps/api/taranak/catalog/read.ts`, `/mnt/workspace/code/roxin/src/apps/api/taranak/onboarding/registration.ts`, and `/mnt/workspace/code/roxin/taranak-landing/src/app/page.tsx`. These sources confirm web-based use and onboarding; they do not prove a browser compatibility matrix, complete offline operation, support/training commitments, or migration capability. The FAQ asks buyers to confirm support and migration before purchase rather than promising them.

- Taranak's single H1 names the product and its playhouse-management software category so readers and search engines can identify the page directly. The reception message remains supporting eyebrow copy; the existing hero styling and workflow explanation are retained.
