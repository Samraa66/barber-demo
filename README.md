# [SHOP NAME] — barbershop demo site

A one-page bilingual (FR/EN) static site: `index.html`, `styles.css` and `script.js`.
There's no build step and no framework. Open `index.html` in a browser to view it.

Nearly every setting is at the **top of `script.js`**.

## Change the shop name
1. In `script.js`, set `SHOP_NAME` (and `BARBER_NAME`, `AREA`).
2. In `index.html`, find and replace `[SHOP NAME]` in the `<head>` (title, description, Open Graph tags).
   Search engines and link previews don't run JavaScript, so those tags have to be edited by hand.
   The visible name on the page comes from `SHOP_NAME`.

## Change prices
Edit `SERVICES` in `script.js`. For example, `{ id: "cut", price: 35 }`.
`plus: true` displays the price as an add-on ("+15 $" / "+$15").
Service names and descriptions are in the translations (`services.cut.name`, `services.cut.desc`, …).
To add a service, add a line to `SERVICES` with a new `id`, then add `services.<id>.name` and `services.<id>.desc` in **both** `fr` and `en`.

## Change hours, area, contact
- `HOURS` sets the weekly schedule (24 h clock, `open: null` = closed). Times display as "10 h – 19 h" in French and "10 AM – 7 PM" in English.
- `MAP_QUERY` is the general area shown on the map. Don't put a street address here.
- `CONTACT` holds the phone number (display text and `tel:` number), Instagram, WhatsApp (`https://wa.me/1514…`, digits only) and email.

## Change photos
All image URLs are in `IMAGES` in `script.js` (hero, about, 8 gallery photos), each with French and English alt text.
- Unsplash links are resized automatically.
- For the client's own photos, put them in an `images/` folder and use paths like `"images/cut-1.jpg"`.
- Optional: `position: "35% center"` on the about photo chooses which part stays visible when it's cropped.
- Also update the `og:image` link in `index.html`. It's the preview image when the link is shared.

## Change the booking link
Set `BOOKING_URL` in `script.js` to the Square Appointments page.
Every "Réserver / Book now" button uses it, including the sticky mobile bar.

## Edit text / translations
All text is in the `translations` object in `script.js`, with `fr` and `en` side by side and the same keys in each.
`{name}`, `{area}` and `{barber}` are filled in automatically.
French is the default. The visitor's choice is remembered in `localStorage`.

## Colours & fonts
These are the CSS variables at the top of `styles.css`: `--bg` (white background), `--text`, `--brass` (gold accent), etc. The hero photo has a white wash over it (`.hero__shade`) so the dark text stays readable; if you swap the hero photo, a bright image works best.
Fonts are Fraunces (headings), Barlow (text) and Barlow Condensed (labels), loaded from Google Fonts in `index.html`.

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
