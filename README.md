# Khatwa | خطوة

Static website (HTML, CSS, JavaScript). No build step.

## Files
- `index.html`, `packages.html`, `how.html`, `about.html`, `faq.html`, `order.html` — the pages
- `style.css`, `pages.css` — styles
- `pages.js` — script used by every page

## Publish with GitHub Pages
1. Upload all the files to the **root** of the repository.
2. Repository **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, Folder = `/ (root)`.
3. Open the link GitHub shows after a minute. `index.html` is the home page.

## Orders
`order.html` sends orders by email through Web3Forms (the access key is in the hidden `access_key` field).
After publishing, place one test order to confirm the email arrives.
