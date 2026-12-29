# Lumitalis website design preview

Temporary review version of the Lumitalis website redesign. This repository
contains static HTML, CSS, JavaScript and the logo. It is not the official
production website and does not change the business domain or its DNS.

Intended project preview: https://anneer.github.io/lumitalis-preview/

Every HTML page includes `noindex`. The preview is publicly accessible;
this metadata does not provide password protection. No custom domain is set.

## Publish from the main branch

1. Create a public repository named `lumitalis-preview` under `anneer`.
2. Push this project's files to its `main` branch, preserving the directories.
3. Open repository Settings → Pages.
4. Choose Deploy from a branch, select `main` and `/(root)`, then Save.
5. Wait for the Pages deployment to finish and open the URL above.

The empty `.nojekyll` file disables Jekyll processing. No build command,
database, or server runtime is needed. The official domain remains unchanged.
The preview links and assets are relative so they work under the repository
subdirectory. Server-specific `.htaccess`, `_redirects` and `_headers` files
are omitted because GitHub Pages does not apply those host configurations.

GitHub Pages is free for public repositories on GitHub Free. Its terms
restrict using it to run an online business; this project is intended only
for temporary design review, with the production business site moving to
ordinary hosting. Check the intended use against GitHub's published limits:
https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

Photos and Google Fonts load from the same existing public providers as
the design. The extracted logo and all application code are included locally.
No forms, visitor analytics, passwords, or payment collection are implemented.
