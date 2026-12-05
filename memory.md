# Project decisions

- The company homepage keeps product introductions and contact information concise, with product details on their own pages.
- Contact details come from the Baranak contact page source. Its displayed phone number and telephone link currently differ, so the homepage displays the number without a call link until the discrepancy is resolved.

- The homepage is a Persian RTL product chooser with equal prominence for Baranak and Taranak. Each card routes to its existing introduction page; compact mobile cards prioritize finding both choices.
- Homepage styles are scoped to the chooser so other company and product pages retain their presentation. Existing local fonts and logos avoid new dependencies.
- Search discovery relies on crawlable product pages and direct homepage links, not duplicated long-form homepage content. The explicit production build enables indexing for the confirmed Roxin domain while the default build retains preview safeguards.
- The company footer uses audience labels for the product links and a rights notice. Social and privacy routes were removed at the user's request; neither route was included in the search sitemap.
- The compact header and its About/Contact navigation belong to the shared company layout, not homepage-only CSS, so direct loads and navigation render the same header on every company page.
- About Us explains Roxin's purpose and vision of connecting parents with busy playhouse managers. Product features and introductions stay on their dedicated pages.
