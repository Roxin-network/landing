# Google Analytics

The root layout loads GA4 once across all landing pages using Next.js Script
after hydration. No additional dependency is required.

## Production setup

1. The production Web stream for `https://www.roxinlabs.ir` uses measurement ID
   `G-8JQNGXN7N6`, configured as the default in `app/google-analytics.tsx`.
2. Rebuild/deploy to activate it. No environment setup is required for production.
   `NEXT_PUBLIC_GA_MEASUREMENT_ID` can override the default; this ID is public,
   not a credential. Set it to an empty string for other staging builds to disable
   collection. Development and Vercel previews never load the integration.
3. In the Web stream, enable Enhanced measurement: page views (including
   **Page changes based on browser history events**), scrolls and outbound
   clicks. This covers Next.js client navigation without manual duplicate views.
   Disable Form interactions: the application records confirmed requests itself.
4. Mark `generate_lead` as a key event to measure successful demo requests.
   It is emitted only after `/api/demo` returns success. No name, phone number,
   business name or demo topic is included in this event.
5. In Realtime, visit the production homepage, navigate to each product, follow
   an outbound product link and submit a test demo request. Confirm page views,
   clicks and one `generate_lead` event. Use Reports for acquisition and
   engagement, and Explore → Path exploration for navigation paths.

Google signals and ad personalization signals are disabled. GA4 still uses
analytics cookies and sends standard browser and page information to Google;
keep personal information out of URLs. This integration does not add a consent
manager: configure consent and privacy disclosures appropriate to the audience
before enabling collection where consent is required.

Empty or invalid override IDs leave tracking off. Ad blockers and unavailable Google
services can prevent collection; they must not prevent navigation or demo
submissions. Local tests verify the integration, not receipt by Google.

References:
- https://nextjs.org/docs/app/guides/scripts
- https://nextjs.org/docs/app/guides/third-party-libraries#google-analytics
- https://support.google.com/analytics/answer/9216061
