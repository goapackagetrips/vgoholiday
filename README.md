# Goa Stay & Trips

A standalone, mobile-friendly Goa travel website for Goa Stay & Trips's online booking enquiries. Owned by the customer’s goapackagetrips GitHub account. Live at https://goahotelsbooking.in/.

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

Create a dedicated public repository called `vgoholiday`. Push this project to `main`, then select **Settings → Pages → Source → GitHub Actions**. The included workflow builds, checks and deploys `dist/`, deriving the canonical site URL from GitHub Pages.

For a manual static deployment, set `url` in `site.config.json` to the live URL, run `npm run build`, and publish the contents of `dist/` with **Pages → Deploy from a branch → main → /(root)**. Keep the `images/` folder intact. Do not mix the two deployment methods.

## Google Search setup

The site includes crawlable HTML, unique page titles/descriptions, Organization and WebSite JSON-LD, per-page WebPage/CollectionPage/ContactPage data, visible and structured breadcrumbs, social metadata, robots.txt and a canonical sitemap. `npm run check` validates metadata uniqueness, canonical URLs, internal files and anchors, structured-data relationships and sitemap coverage. Search Console is verified for the custom domain and its sitemap has been accepted. Keep the existing Google verification file. Google controls crawling, indexing and ranking; none is guaranteed.

The business currently handles online bookings only; do not create a Google Business Profile without meeting Google's eligibility requirements. Add confirmed property names, locations, rates, amenities and cancellation/refund terms when supplied by the business. Do not invent ratings, reviews, certifications, partnerships or years of operation. See SEO-SEARCH-PLAN.md and LAUNCH.md for current search setup and follow-up details.

## Content sources

Customer reference: https://aistudio.google.com/apps/51539dc5-6f35-4f9d-96b1-1902d280f945. Reviewed as a photo library. Tour descriptions and starting rates transcribed from customer brochures and approved by the user. Public booking number: +91 9604038544.

Brochures may contain older offers or additional numbers. The website uses only the primary number and approved rates, with final booking details confirmed by the team.
