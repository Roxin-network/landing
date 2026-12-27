# Pricing plans

The public pricing page compares four plans. Free links to the Baranak guide. Standard, Pro, and Lifetime offer a callback without signing in or paying. The one-month Taranak management trial is separate from the Baranak-only Free plan.

## Edit the plan catalog

- [`plan-prices.json`](../app/(company)/pricing/plan-prices.json): For each plan, set `priceIrr` to the undiscounted whole-rial amount and `discount` to a fraction from `0` to `1` (`0.15` for 15%, `0` for no discount). For example, `{"priceIrr": 10000000, "discount": 0.15}` shows an original price of 1,000,000 toman and a discounted price of 850,000 toman. Prices are rounded to the nearest rial and displayed in toman. Use `null` for an unpublished price; the plan then offers a price inquiry. Keep Free at zero.
- [`plan-features.json`](../app/(company)/pricing/plan-features.json): Each plan array lists only what that tier adds. Features carry forward automatically from Free to Standard to Pro to Lifetime. Cards preview up to three additions and the feature dialog shows the full cumulative list. The `coreFeatureReference` list preserves the supplied module inventory for review; it is not shown on the page or assigned to a tier. Leave `lifetime` empty until the team approves its exclusive features.
- Rebuild and redeploy after editing either file. The public page and callback handler share the same catalog. The server checks the submitted plan and displayed price before sending the canonical plan and quote status to ntfy. An outdated price receives `409`. No request starts a subscription or collects payment.

## Callback delivery

Pricing uses the same fixed ntfy topic as the demo form (`https://ntfy.sh/taranak`), with no credentials or deployment environment variables. `Cache: no` disables ntfy's message history for these requests. It does not prevent live subscribers from seeing the callback number. The topic allows anonymous subscribers and publishers; do not add more customer data to notifications. Apply platform ingress rate limiting to `POST /api/pricing-interest` before public rollout.

After redeploying, submit the pricing form with a synthetic number and verify that the sales team receives the correct plan and quote status in ntfy. A successful response means ntfy accepted the publish, not that a subscriber saw it. If the route returns `502`, check the function log for the upstream status or transport failure. Logs omit the callback number and upstream body.
