# Pricing configurator

The public pricing page lets playhouse managers configure a package and request a callback without signing in or paying. Use the owner-supplied current prices, not the crossed-out comparison prices or the temporary in-app seed catalog. The older starting price and trial copy are not quote inputs.

- Use the supplied Core, Accounting, and Personnel offers for 1, 3, 6, or 12 months. New packages need Core coverage of at least the longest optional module term, consistent with in-app checkout. Keep unavailable feature details and offers out of the public catalog.
- Include Baranak in every package at zero subscription cost with a 10% commission per sale. It is not a request option. The total excludes future sales commissions.
- Standard support includes an AI chatbot and software bug fixes at no charge. Gold costs 5 million toman per year and resolves issues within 12 hours of ticket submission. VIP costs 10 million toman per year and has a one-hour initial-response SLA, not a resolution deadline.
- The public page and submission handler share one published catalog. The server validates choices, checks that the shown total still matches, and sends a line-item callback request to ntfy. This does not start a subscription, collect payment, or add persistence.
- Set `PRICING_NTFY_URL` to an HTTPS topic with subscriber access restricted to the team, and `PRICING_NTFY_TOKEN` to a server-side write credential. A token alone does not restrict subscribers: set and verify topic access on the provider. Keep these out of client configuration. Apply platform ingress rate limiting to `POST /api/pricing-interest` before public rollout.

Verification: `pnpm test:pricing`, `pnpm test:seo`, `pnpm test:demo`, `pnpm build`, and `pnpm typecheck` passed. Chrome exercised the production build at 320, 390, and 1440 px, including term selection, the Core constraint, the live total, phone validation, focus restoration, and a failed send followed by an accepted retry. A local HTTPS ntfy stub received the synthetic phone number and the server-calculated package. A deployed topic and human acceptance were not verified.
