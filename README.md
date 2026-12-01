# Mystic Massage

One-page website for **Mystic Massage**, 36-28 Union St #2R, Flushing, NY 11354 ·
(315) 944-5539. A fully static **SvelteKit (Svelte 5)** site, deployed to
**GitHub Pages**.

The design is the **Illustrative** style from the agency's
[Hourglass-Skincare](https://github.com/mikejin01/Hourglass-Skincare) template —
cream paper, wave bands, chunky soft-serif type, arch-top photos, hand-drawn
doodles, a marquee strip — recoloured to the client's logo (deep violet +
orchid, leaf sprigs) with their traced logo mark. English only.

> **Status: real content, pre-launch.** Address, phone, hours, services,
> rating and reviews come from the client and their Google/social listings.
> Prices aren't published anywhere yet, and Google reviews hint the studio may
> have moved — so the page carries `noindex` until launch. See
> [docs/content-brief.md](docs/content-brief.md) and [Before launch](#before-launch).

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
| Address, phone/WhatsApp, social accounts, Google listing, map links | [`src/lib/business.js`](src/lib/business.js) — `ADDRESS`, `PHONE`, `SOCIAL`, `LINKS` |
| Hours (page, footer **and** Google schema) | `business.js` — `HOURS`, `HOURS_NOTE` |
| Services and prices (menu, booking form, footer list) | `business.js` — `SERVICES` (add `prices` per service) |
| Google rating shown in About + Reviews | `business.js` — `RATING` |
| Reviews and the reviews-wall layout | `business.js` — `REVIEWS`, `FEED` |
| Photos | drop files in `static/assets/images/`, paths in `business.js` — `IMAGES` |
| Any sentence on the page, SEO title/description, booking-form text | [`src/lib/copy.js`](src/lib/copy.js) |
| Logo mark | `static/assets/brand/logo-mark.svg` (traced from `docs/brand/logo-original.png`); favicon in `static/favicon.svg` |
| Colours and fonts | `:root` tokens in [`src/app.css`](src/app.css); font request in [`src/app.html`](src/app.html) |
| Layout and section styles | [`src/lib/SitePage.svelte`](src/lib/SitePage.svelte) (markup + scoped `il-*` CSS) |
| Booking form behaviour | [`src/lib/BookingModal.svelte`](src/lib/BookingModal.svelte); slot rules in `business.js` — `BOOKING` |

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
    booking.svelte.js      booking modal open/close + preselected service / out-call
    SitePage.svelte        the whole one-page site + its scoped styles
    BookingModal.svelte    booking request form
  routes/                  +layout (mounts the modal), +page (head/SEO + page)
static/assets/brand/       logo mark (SVG, used as a CSS mask so it can be recoloured)
static/assets/images/      free-license stock photos (see its README)
docs/brand/                the client's original logo file
docs/content-brief.md      sources, open questions for the client
```

## How booking works

Every **Book** button opens a three-step dialog
([`BookingModal.svelte`](src/lib/BookingModal.svelte)):

1. **Service** — pick a service, and *At the studio* or *Out-call*.
2. **Date & time** — a week strip (expands to a month) and Morning /
   Afternoon / Evening slots, in New York time.
3. **Your details** — name, phone, email (optional), address (out-calls
   only), notes.

Picking a service or a time moves on by itself; **Confirm Booking** is the
only action button. A summary panel (right on desktop, top on phones) lets the
guest jump back to edit. A service's own Book button skips straight to step 2.

There is **no booking backend**. Slots are generated from `HOURS` using
`BOOKING` in `business.js` (30-minute slots, a session must end by closing,
1 hour notice for same-day, 60 days ahead) — they are *not* live
availability. Confirm opens WhatsApp — the studio's own booking channel — with
the full request filled in; the guest taps send and the studio confirms by
message. To receive requests without the WhatsApp step, replace `deliver()` in
the component with a form service (e.g. Formspree or Web3Forms → the studio's
email) or embed a real scheduler (Square Appointments, Vagaro, Fresha…).

## Before launch

- **Confirm the address** — several 2026 Google reviews say the studio is now in
  Middle Village, Queens.
- Add **prices / session lengths** to `SERVICES` once the client shares them.
- Ask for a **vector logo** (the supplied PNG is 150 px) and real photos.
- Refresh `RATING.count` now and then.
- Remove `<meta name="robots" content="noindex, nofollow">` from `src/app.html`.

## Deploy to GitHub Pages

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and
deploys on every push to `main`. One-time setup: **Settings → Pages → Build and
deployment → Source: GitHub Actions**. The base path (`/<repo>`) is resolved
automatically, so the project-page subpath works without edits.
