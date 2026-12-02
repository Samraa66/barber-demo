# Pause Barbier — barbershop demo site

A one-page bilingual (FR/EN) static site: `index.html`, `styles.css` and `script.js`.
There's no build step and no framework. Open `index.html` in a browser to view it.

Nearly every setting is at the **top of `script.js`**.

## Change the shop name
1. In `script.js`, set `SHOP_NAME` (and `BARBER_NAME`, `AREA`).
2. In `index.html`, find and replace `Pause Barbier` in the `<head>` (title, description, Open Graph tags).
   Search engines and link previews don't run JavaScript, so those tags have to be edited by hand.
   The visible name on the page comes from `SHOP_NAME`.

## Change prices
Edit `SERVICES` in `script.js`. For example, `{ id: "cut", price: 35, minutes: 30 }`.
`plus: true` displays the price as an add-on ("+15 $" / "+$15").
`minutes` is shown as a line under each service: the longer the line, the longer the appointment (60 min = full length).
Service names and descriptions are in the translations (`services.cut.name`, `services.cut.desc`, …).
To add a service, add a line to `SERVICES` with a new `id`, then add `services.<id>.name` and `services.<id>.desc` in **both** `fr` and `en`.

## Change hours, area, contact
- `HOURS` sets the weekly schedule (24 h clock, `open: null` = closed). Times display as "10 h – 19 h" in French and "10 AM – 7 PM" in English.
- `MAP_QUERY` is the general area shown on the map. Don't put a street address here.
- `CONTACT` holds the phone number (display text and `tel:` number), Instagram, WhatsApp (`https://wa.me/1514…`, digits only) and email.

## Logo
- `images/logo.svg` is the logo traced to vector from the client's image, so it stays sharp at any size. It's used in the header and, full width, at the bottom of the page.
- The header logo and the big phone logo at the top of the page are the same drawing written straight into `index.html`, so the razor blade (`logo-svg__blade`) can swing open when the page loads (in the header on computers, in the big logo on phones). If the logo ever changes, replace both `<svg>`s too.
- The big sentence at the top on computers is `hero.headline`, with `hero.sub` under it.
- `images/logo.png` is kept for Google (schema.org) and the link preview.
- If the client has the original logo file (SVG or a large PNG), swap it in: it'll be cleaner than the trace.

## Change photos
All image URLs are in `IMAGES` in `script.js`: `heroA` and `heroB` (the two tall photos at the top, which echo the two bars of the logo), `services`, `about`, `band` (the full-width photo before the questions) and 8 gallery photos, each with French and English alt text.
- On a computer the 8 gallery photos are shown as tall bars side by side (like the logo's pause bars), and the one being pointed at widens. On phones they're a grid.
- **Top clips:** `heroA.video` and `heroB.video` are short muted clips that loop in the two bars (`small` for phones, `large` for computers, `poster` while loading). The round II button pauses them. The `heroA`/`heroB` photos show instead for visitors who've turned off animations or are saving data. The clips come from Mixkit (free licence) and are linked from Mixkit's servers: before launch, download them into the project (e.g. `videos/`) and change the links. To use the client's own clips, keep them short (8–12 s), vertical and under ~4 MB.
- Unsplash links are resized automatically.
- For the client's own photos, put them in an `images/` folder and use paths like `"images/cut-1.jpg"`.
- Optional: `position: "35% center"` chooses which part of a photo stays visible when it's cropped.
- All photos are shown in black and white (`--photo-filter` in `styles.css`) so they look like one set and match the logo. Delete that filter line to show them in colour.
- `serviceShots` holds one photo per service: on a computer, the services photo switches to it when the visitor points at that service.
- The `band` photo opens out of the logo's two pause bars as the visitor scrolls (it's simply shown full width when the visitor has turned off animations).
- Also update the `og:image` link in `index.html`. It's the preview image when the link is shared.

## Booking
Set `BOOKING_URL` in `script.js` to the Square Appointments page.
Every "Prendre rendez-vous / Book" button, and every service row, opens a booking panel: the visitor picks a service and "in the shop / at your place", sees the total, then continues to Square or sends a pre-filled WhatsApp message.
While `BOOKING_URL` still contains `PLACEHOLDER`, the Square button shows a short "demo" note instead of opening a broken page.

## Open / on-pause status
The line under the tagline ("Ouvert aujourd'hui jusqu'à 19 h" or "En pause. De retour demain à 10 h.") is worked out from `HOURS` in the shop's time zone (`TIME_ZONE`).

## Link preview & Google
- `images/og.png` is the picture shown when the link is shared (WhatsApp, iMessage, Facebook). The `og:image` and `og:url` tags in `index.html` point to the GitHub Pages address: change them if the site moves to its own domain.
- `script.js` adds schema.org `BarberShop` data (name, phone, hours, area) so Google can show it in search.

## Edit text / translations
All text is in the `translations` object in `script.js`, with `fr` and `en` side by side and the same keys in each.
`{name}`, `{area}` and `{barber}` are filled in automatically.
French is the default. The visitor's choice is remembered in `localStorage`.
The French speaks to the visitor as "tu" everywhere. Keep it that way when adding text.
The about text is a placeholder: replace it with Zakaria's own words.

## Colours & fonts
The palette is black-and-white, taken from the logo: CSS variables at the top of `styles.css` (`--paper` soft off-white `#f4f4f1`, `--mist` light grey sections, `--ink` text, `--graphite` secondary text, `--rule` hairlines).
One font, Jost (a geometric sans close to the logo's lettering), loaded from Google Fonts in `index.html`.

## Deploy to Netlify
**Easiest: drag and drop**
1. Go to <https://app.netlify.com/drop>.
2. Drag the whole project folder onto the page. It's live in a few seconds on a `*.netlify.app` URL.
3. To update it, open the site in Netlify → **Deploys** → drag the folder again.

**From GitHub (auto-deploys on every push)**
1. Push this folder to a GitHub repo.
2. In Netlify: **Add new site → Import an existing project → GitHub**, then pick the repo.
3. Leave the build command empty and set the publish directory to `/` (the repo root). Deploy.
4. Optional: **Domain management → Add a domain** to connect the client's own domain.

**GitHub Pages:** in the repo, go to Settings → Pages → Deploy from branch → `main` / root.
