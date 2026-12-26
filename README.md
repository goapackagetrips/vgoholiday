# Goa Stay & Trips

A standalone, mobile-friendly website for online booking enquiries with Goa Stay & Trips. Owned by the customer’s goapackagetrips GitHub account. Live at https://goahotelsbooking.in/.

## Local preview

Requires Node.js 22 or newer. No package installation is needed.

```sh
npm run build
npm run check
npm start
```

Open http://127.0.0.1:4173.

## Content

Business details and the price display switch are in `site.config.json`. Tour and stay content is in `scripts/build.mjs`; styling and browser interactions are in `public/`. Customer-supplied pictures are in `public/images/`. Destination photography loads from Unsplash; fonts load from Google Fonts. These external requests may disclose connection information. Enquiries open WhatsApp and are sent only by the visitor. No website payment collection or booking confirmation is implemented.

## Publish

The existing dedicated repository is `goapackagetrips/vgoholiday`. Push approved source changes to `main`. GitHub Pages already uses **GitHub Actions**; the included workflow builds, checks and deploys `dist/`, deriving the canonical site URL from Pages settings.

Keep the current Actions deployment and custom domain. Do not switch Pages to publish the source repository root: the generated website is in `dist/`. Keep the Google verification file and `public/CNAME` in the source.

## Google Search setup

The site includes crawlable HTML, unique page titles/descriptions, Organization and WebSite JSON-LD, per-page WebPage/CollectionPage/ContactPage data, visible and structured breadcrumbs, social metadata, robots.txt and a canonical sitemap. `npm run check` validates metadata uniqueness, canonical URLs, internal files and anchors, structured-data relationships and sitemap coverage. Search Console is verified for the custom domain and its sitemap has been accepted. Keep the existing Google verification file. Google controls crawling, indexing and ranking; none is guaranteed.

The business currently handles online bookings only; do not create a Google Business Profile without meeting Google's eligibility requirements. Add confirmed property names, locations, rates, amenities and cancellation/refund terms when supplied by the business. Do not invent ratings, reviews, certifications, partnerships or years of operation. See SEO-SEARCH-PLAN.md and LAUNCH.md for current search setup and follow-up details.

## Content sources

Customer reference: https://aistudio.google.com/apps/51539dc5-6f35-4f9d-96b1-1902d280f945. Reviewed as a photo library. Original brochure tours retain the customer-approved starting rates. Additional custom-trip ideas use quote-only pricing, with suggested stops and schedules to confirm. Hotel inventory and rates remain enquiry-based by the user's choice. Public booking number: +91 9604038544.

Brochures may contain older offers or additional numbers. The website uses only the primary number and approved rates, with final booking details confirmed by the team.
