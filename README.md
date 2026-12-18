# VgoHoliday

A standalone, mobile-friendly Goa travel website for VgoHoliday and Babu. Owned by the customer’s goapackagetrips GitHub account.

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

The site includes crawlable HTML, unique page titles/descriptions, TravelAgency JSON-LD, social metadata, robots.txt and a sitemap when the site URL is configured. After publication, verify the live URL in Google Search Console using an HTML verification file or tag, then submit `/sitemap.xml` and request indexing. Verification requires the business owner's Google account. Google controls crawling, indexing and ranking; none is guaranteed.

Add the final website URL to an existing, verified Google Business Profile if the business has one. A custom domain can be configured later. Ask Babu for a confirmed map pin, business email, cancellation/refund terms, exact property amenities and a portrait before adding them. Do not invent ratings, reviews, certifications or years of operation.

## Content sources

Customer reference: https://aistudio.google.com/apps/51539dc5-6f35-4f9d-96b1-1902d280f945. Reviewed as a photo library. Tour descriptions and starting rates transcribed from customer brochures and approved by the user. Public booking number: +91 9604038544.

Brochures may contain older offers or additional numbers. The website uses only the primary number and approved rates, with final booking details confirmed by Babu.
