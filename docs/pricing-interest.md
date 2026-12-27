# Pricing configurator

The public pricing page lets playhouse managers configure a package and request a callback without signing in or paying. Use the owner-supplied current prices, not the crossed-out comparison prices or the temporary in-app seed catalog. The older starting price and trial copy are not quote inputs.

- Choose one 1-, 3-, 6-, or 12-month term for all selected modules and support. Add-on modules require Core. Removing Core clears its add-ons. Keep unavailable feature details and offers out of the public catalog.
- Baranak is enabled by default and can be removed from the package. When selected, it has no subscription cost and charges a 10% commission per sale. The total excludes future sales commissions.
- Standard support includes an AI chatbot and software bug fixes at no charge. Gold costs 5 million toman per year and resolves issues within 12 hours of ticket submission. VIP costs 10 million toman per year and has a one-hour initial-response SLA, not a resolution deadline. Gold and VIP require Core and are prorated to the package term, rounded to the nearest toman. Removing Core resets support to Standard.
- The public page and submission handler share one published catalog. The server validates choices, checks that the shown total still matches, and sends a line-item callback request to ntfy. This does not start a subscription, collect payment, or add persistence.

## Production setup

1. Configure a private ntfy topic. Give the app's account write access and the sales team read access. Verify an anonymous request to `<topic URL>/json?poll=1` is denied with `401` or `403`. Do not use the demo topic while it allows anonymous reads: pricing requests contain customer phone numbers.
2. Set `PRICING_NTFY_URL` to the full HTTPS topic URL without a trailing slash and `PRICING_NTFY_TOKEN` to the app's raw ntfy access token (without the `Bearer` prefix). Set both in the Vercel **Production** environment, keep the token server-side, and redeploy. Apply platform ingress rate limiting to `POST /api/pricing-interest` before public rollout.
3. Submit the production pricing form with a synthetic mobile number and verify that the sales team receives the correct package in ntfy. A successful response means ntfy accepted the publish, not that a subscriber saw it. If the route returns `503`, check the function log for which setting is missing or invalid. If it returns `502`, check the log for the upstream status or transport failure; for an upstream `401` or `403`, check the token and the publisher's write permission. Logs omit the topic, credentials, phone, and upstream body.

Verification: `pnpm test:pricing`, `pnpm test:seo`, `pnpm test:demo`, `pnpm build`, and `pnpm typecheck` passed. Chrome exercised the production build at 320, 390, and 1440 px, including term selection, the Core constraint, the live total, phone validation, focus restoration, and a failed send followed by an accepted retry. A local HTTPS ntfy stub received the synthetic phone number and the server-calculated package. A deployed topic and human acceptance were not verified.
