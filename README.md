# Jofeg Engineering Enterprise website

The online store and services site for **Jofeg Engineering Enterprise**, Ahafo Kenyasi.
Its slogan is "Powering Homes and Businesses with Expertise."

It is a static website with plain HTML, CSS and JavaScript. It has no build step and no server.
Open `index.html` in a browser, or host the folder anywhere (GitHub Pages, Netlify, cPanel).

## What the site does

- **Shop**: 75 electrical items in 8 categories, with search, category filters and sorting. Each item opens a details panel that shows its price, a quantity picker, "Often bought with" suggestions and an "Ask about this item" WhatsApp link. Every item has its own link, for example `#p-c1`.
- **Cart**: customers add items, enter their name, phone and pickup/delivery details, and send the order to Jofeg on WhatsApp. They can also copy the order text. The cart is saved in their browser.
- **Wiring planner**: the customer enters the number of bedrooms, other rooms, outside lights and ACs. The planner builds a starting materials list (cables, board, breakers, switches, sockets, conduit and fittings), which they can add to the cart or send for a full quote.
- **Services**: the eight services from the Jofeg flyer, each with a "Request this service" button.
- **FAQ, contact form and a floating WhatsApp button.** The contact form also takes bulk materials lists.

## Project layout

```
index.html              page structure and text
assets/
  css/styles.css        all styling (brand navy #0b2d63, orange #f37021)
  js/config.js          currency, phone numbers, WhatsApp number, TikTok
  js/products.js        categories, products, "often bought with", services
  js/art.js             the SVG product drawings
  js/estimator.js       wiring planner quantities
  js/app.js             shop, cart, product details, planner and form behaviour
  img/                  logo, photos, og-image.jpg (link preview) and apple-touch-icon.png
```

## Common changes

**Change a price.** Every item has its own price in `assets/js/products.js`. Find the item's line and edit the number after `price:`:

```js
{ id: 'c1', price: 450.00, name: '1.5mm² single core cable', spec: '100m roll · ...', category: 'cables', art: 'cable', look: '#d62b2b' },
```

All items start at `1.00` (GH₵1) until real prices are set.

**Add a product.** Copy a line in `products.js`, then give it a new unique id, its own price, a name, a short spec and a category id.
For the drawing, reuse one of: `cable, switch, socket, round, dimmer, tv, breaker, db, bulb, tube, flood, ceiling, holder, conduit, flex, bend, jbox, box, clips, tape, strip, tester, meter, pliers, ext, fan, ac, stab, kettle, iron`.

**Change phone or WhatsApp numbers.** Edit `assets/js/config.js`. Write the WhatsApp number in international format with no `+` (for example `233240537358`).

**Edit FAQ answers or page text.** Edit them directly in `index.html`. Please check the payment and delivery answers in the FAQ against how Jofeg actually works.

## Publishing on GitHub Pages

1. Go to **Settings → Pages** in this repository.
2. Under **Source**, choose **Deploy from a branch**, then pick the `main` branch and the `/ (root)` folder.
3. The site goes live at `https://zuriel0001.github.io/jofeg/` after a minute or two.

## Next ideas

- Replace the product drawings with real photos. Put them in `assets/img/products/` and render them in `app.js`.
- Accept online payment (for example Paystack mobile money) once the prices are final.
- Use a custom domain such as `jofeg.com.gh`.

## Security

See [SECURITY.md](SECURITY.md) for what is protected, what was checked, and the owner checklist.
