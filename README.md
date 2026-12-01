# Mystic Massage

One-page website for **Mystic Massage**, 36-28 Union St #2R, Flushing, NY 11354 ·
(315) 944-5539. A fully static **SvelteKit (Svelte 5)** site, deployed to
**GitHub Pages**.

The design is the **Illustrative** style from the agency's
[Hourglass-Skincare](https://github.com/mikejin01/Hourglass-Skincare) template —
cream paper, wave bands, chunky soft-serif type, arch-top photos, hand-drawn
doodles, marquee strips — recoloured moonlit (deep plum + moon gold) with a
crescent-moon mark. English only.

> **Status: demo — placeholder content.** Name, address and phone are real.
> Hours, services, prices and reviews are placeholders, and the page carries
> `noindex` until launch. See [docs/content-brief.md](docs/content-brief.md)
> and [Before launch](#before-launch).

## Run locally

Uses [pnpm](https://pnpm.io) (`corepack enable` if you don't have it):

```bash
pnpm install
pnpm dev           # http://localhost:5173
pnpm build         # static site → ./build
pnpm preview       # serve the build
```

## Where things live

| To change… | Edit |
| --- | --- |
| Address, phone, Instagram, map/directions links | [`src/lib/business.js`](src/lib/business.js) — `ADDRESS`, `PHONE`, `INSTAGRAM`, `LINKS` |
| Hours (page, footer **and** Google schema) | `business.js` — `HOURS`, `HOURS_NOTE` |
| Services, prices, add-ons (menu, booking form, footer list) | `business.js` — `SERVICES`, `ADD_ONS` |
| Reviews and the reviews-wall layout | `business.js` — `REVIEWS`, `FEED` |
| Photos | drop files in `static/assets/images/`, paths in `business.js` — `IMAGES` |
| Any sentence on the page, SEO title/description, booking-form text | [`src/lib/copy.js`](src/lib/copy.js) |
| Colours and fonts | `:root` tokens in [`src/app.css`](src/app.css); font request in [`src/app.html`](src/app.html) |
| Layout and section styles | [`src/lib/SitePage.svelte`](src/lib/SitePage.svelte) (markup + scoped `il-*` CSS) |
| Booking form behaviour | [`src/lib/BookingModal.svelte`](src/lib/BookingModal.svelte) |

Every fact is stored once. The page, booking form, footer and JSON-LD schema
are generated from `business.js`, so changing a price or an hours row there
updates every place it appears.

```
src/
  app.html                 document shell, fonts, noindex (remove at launch)
  app.css                  reset, palette/type tokens, booking modal styles
  lib/
    business.js            facts: name, address, phone, hours, services, reviews, images → schema
    copy.js                page prose, section by section
    actions.js             reveal-on-scroll + header-scroll actions
    booking.svelte.js      booking modal open/close + preselected service
    SitePage.svelte        the whole one-page site + its scoped styles
    BookingModal.svelte    booking request form
  routes/                  +layout (mounts the modal), +page (head/SEO + page)
static/assets/images/      free-license stock photos (see its README)
docs/content-brief.md      what's real, what's placeholder, what to ask the client
```

## How booking works

There is no backend. Every **Book** button opens a short form (name, massage,
length, preferred date/time, notes). Submitting opens the guest's messaging app
with the request pre-filled as a text to the studio's number, so it reaches the
real phone as soon as they hit send. On a desktop without a messaging app, the
success panel shows the number to call or text instead.

## Before launch

- Replace the **sample reviews** in `business.js` with real, attributed ones.
  Set `sample: false` (or remove the key) and the on-page "sample reviews" notice
  disappears. `source: 'google'` adds the Google mark to a card.
- Confirm **hours, services, prices, add-ons and the couples room** with the
  client, and the Instagram handle (`@mysticmassage.nyc`, from a public listing).
- Swap stock photos for the client's own if they have them.
- Remove `<meta name="robots" content="noindex, nofollow">` from `src/app.html`.

## Deploy to GitHub Pages

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and
deploys on every push to `main`. One-time setup: **Settings → Pages → Build and
deployment → Source: GitHub Actions**. The base path (`/<repo>`) is resolved
automatically, so the project-page subpath works without edits.

Optional hero video: put a muted, faststart MP4 in `static/assets/` and set
`IMAGES.heroVideo` in `business.js`. It fades in over the hero photo (not for
reduced-motion visitors).
