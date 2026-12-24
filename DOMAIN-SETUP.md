# Custom domain connection

Target website: https://goahotelsbooking.in

Hosting remains GitHub Pages in `goapackagetrips/vgoholiday`.

## Current status

Hostinger now exposes the domain's DNS zone. The four GitHub Pages A records and www CNAME below have been saved. Existing email records were preserved. GitHub Pages has accepted `goahotelsbooking.in` as its custom domain; DNS checks and certificate provisioning are in progress.

The source URL and CNAME now use the custom domain. The GitHub Actions workflow derives canonical URLs from Pages settings. HTTPS enforcement must be enabled once the certificate is issued. Public DNS may continue returning cached results while the changes propagate.

## Configured DNS

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | goapackagetrips.github.io |

First inspect and preserve the existing zone. Replace only conflicting website records; retain unrelated mail and verification records. Configure `goahotelsbooking.in` as the repository's Pages custom domain. The workflow derives canonical URLs from Pages settings. Build and check, commit and push, verify DNS and both hostnames, and enable HTTPS once GitHub provisions the certificate.

After launch, update the handover and verify the new property in the customer's Google Search Console, then submit https://goahotelsbooking.in/sitemap.xml. Google determines indexing and ranking.

Official references:

- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- https://www.hostinger.com/support/1583249-how-to-manage-dns-records-at-hostinger/
