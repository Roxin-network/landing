# Project decision notes

## Product landing refinement — 2026-12-08

- Each section should answer a distinct visitor question. Baranak's detailed sections own the service explanations and links; a second overview repeated the same content. Taranak's hero owns the bill example, reporting sections sit together, and the demo form owns topic selection.
- Keep the two product identities and existing layout primitives. Refine them through shorter copy, fewer ornaments and quieter surfaces instead of adding a design system, component layer or dependency.
- Public product copy stays in the site's established Persian/RTL language. Engineering documentation is English. Existing `b-` class names belong to Baranak; Taranak keeps its existing classes. Scope style changes to their consuming product regions so company pages and service guides retain their styling.
- Preserve server-rendered explanations, one H1, contextual links to all four Baranak service guides, canonical metadata and indexing safeguards. A shorter landing must still give search engines and visitors useful product information.
- Keep sample illustrations explicitly labeled. City listings depend on published center information; online ticket sales depend on program eligibility; Baranak time limits apply in the current browser. Free place promotion and paid Taranak management remain distinct. Do not invent pricing, support, offline or migration commitments.
- Keep demo validation, pending state, error handling and server delivery behavior in their existing owners (`app/demo-form.tsx` and `app/api/demo/route.ts`). Presentation cleanup must not change this trust boundary or submit a real lead for testing.
- The public HTML of both routes was inspected. The browser connection was unavailable, so source/SSR checks do not prove rendered appearance, mobile overflow or keyboard interaction. Deployment is separate from this local refinement.
