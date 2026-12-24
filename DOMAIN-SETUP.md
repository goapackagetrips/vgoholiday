# Custom domain connection

Target website: https://goahotelsbooking.in

Hosting remains GitHub Pages in `goapackagetrips/vgoholiday`.

## Current status

The four GitHub Pages A records and www CNAME below are saved in Hostinger. Existing email records were preserved. GitHub Pages has accepted `goahotelsbooking.in` as its custom domain, the DNS check passed, and the certificate is approved for both the main domain and www.

The source URL and CNAME now use the custom domain. The GitHub Actions workflow derives canonical URLs from Pages settings. HTTPS enforcement is enabled. Public DNS may continue returning cached results while the changes propagate.

## Configured DNS

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | goapackagetrips.github.io |

The original website A record was `2.57.91.91` with TTL 60, and www pointed to `goahotelsbooking.in` with TTL 300. Only these website targets were changed. The pre-existing `_dmarc` TXT, root SPF TXT and MX records were retained.

Hostinger's registrant email verification is complete and its Domain Overview reports Active. Search Console verification for https://goahotelsbooking.in/ is complete under the customer's Google account. The sitemap submission reports Success with 20 discovered pages, and Google accepted the homepage indexing request. Google determines indexing and ranking. See LAUNCH.md for handover details.

Official references:

- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- https://www.hostinger.com/support/1583249-how-to-manage-dns-records-at-hostinger/
