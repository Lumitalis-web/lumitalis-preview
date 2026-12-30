# Lumitalis website

Static website for Lumitalis Ambulanter und Intensivpflegedienst GmbH.

Current address: https://lumitalis-web.github.io/lumitalis-preview/

One website is maintained and deployed from this repository's `main` branch.
There is no separate design-preview layout or banner. Page titles, descriptions,
canonical links, JSON-LD structured data and a sitemap are included.
Search indexing is enabled. The repository and website are publicly accessible.

## Publishing

GitHub Pages serves `main` from `/(root)`. The empty `.nojekyll` file disables
Jekyll processing. No build command, server runtime or database is required.
Links and assets are relative and also work when the official domain serves
the site from its root. Apache/Netlify-specific settings are omitted.

## Domain launch

Use the same files at launch. In the source project's `github-pages.json`,
change `site_url` to the official HTTPS URL and set `indexable` to `true`, then
regenerate and publish. The canonical URLs, sitemap, social metadata and business
schema all follow this setting. They currently refer to the current address above.
Configure the official domain and DNS only when the launch is authorized.

GitHub Pages supports normal HTML SEO metadata. Its published hosting limits
restrict using it to run an online business; confirm suitability for permanent
business hosting before launch:
https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
The same static files can be deployed to another host without changing the site.

The homepage photograph is an original AI-generated care-at-home illustration,
included locally as responsive WebP files. The people are not presented as actual
Lumitalis staff or patients. All photos, fonts, logo, CSS and JavaScript are served
locally. Font licenses are included in assets/fonts/.
The callback form prepares a mailto draft with contact details only. Visitors send
it from their own email app; the website does not submit form data to a server.
No medical-detail fields, uploads, visitor analytics or payment collection are used.
The Einsatzgebiet page distinguishes ambulante Pflege throughout Munich from
intensive care and home ventilation within up to 200 km of Munich. The homepage,
service FAQs and service schema use these confirmed areas.
The privacy page explains GitHub hosting and Gmail processing. The vacancy has
its own URL and JobPosting data; update or remove it when hiring changes.
