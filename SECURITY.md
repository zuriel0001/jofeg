# Security notes

Last full review: December 2026.

## How the site works (and why that matters)

This is a static website on GitHub Pages: HTML, CSS and JavaScript files only.
There is no server code, database, login, admin page, password, API key, payment
gateway or file upload. Orders and service requests are turned into a WhatsApp
message that the customer sends themselves. That design removes most of the usual
web attack surface. The real risks are:

1. Someone taking over the **GitHub account** (they could change the site or the WhatsApp number).
2. Someone taking over the **WhatsApp number** that receives orders.
3. A customer **editing the order message** (for example changing a price) before sending it.
4. Script injection (XSS) through the search box, links or saved cart data.

## Protections in the code

- **Content-Security-Policy** (meta tag in `index.html`): only scripts from this site
  can run; inline scripts, inline event handlers and inline styles are blocked; fonts
  only from Google Fonts; no plugins; forms can only post to this site; `http` links are
  upgraded to `https`.
- **Referrer-Policy** `strict-origin-when-cross-origin`.
- **XSS**: every product, search and customer value shown on the page is escaped or set
  as plain text. Search text from `?q=` links is shown as text only.
- **Saved cart data** (browser storage) is cleaned on load: unknown item ids are dropped
  and quantities are forced to whole numbers between 1 and 999.
- **Prices** always come from `assets/js/products.js`, never from saved data or links.
  Each order line carries the item code (for example `[c1]`) and the message says
  "Jofeg confirms the final price".
- **Form limits**: names 80, phone 20, location 120, message 2,000 characters.
- External links that open a new tab use `rel="noopener"`.

## Checked and fine

- No secrets in the code or any Git commit (scanned with gitleaks across all branches).
- No personal metadata (GPS, camera) in the images.
- No `node_modules`, `.env`, backups or other stray files in the repository.
- No third-party JavaScript. No dependencies to update.
- HTTPS: `*.github.io` sites are always served over HTTPS with HSTS.
- GitHub secret scanning and push protection are on for this repository.

## Owner checklist (things only you can do)

- **Turn on two-factor authentication** on the GitHub account (Settings → Password and authentication).
- **Turn on two-step verification** in WhatsApp (Settings → Account → Two-step verification).
- **Check prices on every WhatsApp order** against your own price list using the item codes.
  Never treat the total in the message as final, because the customer can edit the text.
- If you add a custom domain later: tick **Enforce HTTPS** under Settings → Pages.
- If you add online payment (Paystack, MoMo API), never put a secret key in this repository.
  Payments must be verified on a server or with the provider's webhook, not in the browser.

## Limits of GitHub Pages

GitHub Pages does not let you set HTTP headers. So `X-Frame-Options`/`frame-ancestors`
(stops other sites embedding this page), `Strict-Transport-Security` for a custom domain and
`Permissions-Policy` cannot be added here. The risk is low because the site has no logins or
account actions. If you move to Netlify or Cloudflare Pages, add those headers there.
