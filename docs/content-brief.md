# Mystic Massage — content brief

What on the site is confirmed, where it came from, and what's still open.
All facts live in `src/lib/business.js`; all sentences in `src/lib/copy.js`.
Sources checked 2026-12-01.

## Confirmed

| Item | Value | Source |
| --- | --- | --- |
| Name | Mystic Massage (Google: "Mystic Massage NYC") | client, Google Business |
| Address | 36-28 Union St #2R, Flushing, NY 11354 | client, Google Business |
| Phone / text / WhatsApp | (315) 944-5539 | client, Google, Linktree, Facebook, TikTok |
| Hours | Sun–Fri 9 AM–11 PM · Sat 9 AM–1 AM | Google Business |
| Booking | By appointment only; private sessions. Linktree "Book a massage" → WhatsApp | Facebook, Linktree |
| Rating | 5.0 on Google, 136 reviews | Google Business |
| Reviews | 8 Google reviews, quoted verbatim ("…" marks a trim), first name + initial | Google Business |
| Ownership | Identifies as women-owned and Latino-owned | Google Business attributes |
| Services | Relaxing, therapeutic, hot stone, reflexology, Reiki energy healing, facial, waxing, out-calls (home / hotel) | Instagram bio + highlights, Facebook intro |
| Social | Instagram @massagesnyc · Facebook mysticmassage.us · TikTok @nycmassage | client |
| Logo | Traced from the client's 150 px PNG (`docs/brand/logo-original.png`) | client |

## Open — ask the client

| Item | Notes |
| --- | --- |
| **Address still current?** | Three Google reviews from 2026 say "the address is in Middle Village, Queens". Google still lists Union St, Flushing. Confirm before launch — it changes the hero, About, Visit, map and schema. |
| **Prices and session lengths** | None published anywhere. The menu shows a Book button per service and "text for rates". Add `prices` per service in `business.js` and they appear in the menu and booking form. |
| Logo source file | The supplied PNG is 150 × 150. A vector (SVG/PDF/AI) or large PNG from the logo designer would sharpen the mark. |
| Logo subline | The file reads "MASAJES · HUANCAYO – LIMA" (Peru). It's left off the site; ask whether it should appear. |
| Unit note | "Unit 2R — one flight up." assumes #2R = second floor. Confirm, and ask about the entrance/buzzer. |
| Out-call area | Copy says "anywhere in New York City" (Instagram mentions Manhattan hotel in-room sessions). Confirm the boroughs and any travel fee. |
| Booking delivery | The booking form's Confirm button opens WhatsApp with the request. Ask whether they'd rather receive requests by email (form service) or use a real scheduler with live availability. Also confirm slot rules: 30-min starts, 1 h same-day notice, 60 days ahead. |
| Therapist names | Reviews mention Paty and Linda. The site names no one; add a short team note if they'd like. |
| Photos | Free-license stock (see `static/assets/images/README.md`). Ask for real photos of the room and entrance. |
| Email | Not shown. Add one if they want it. |

## Review selection

All 82 loaded reviews were 5 stars. Featured reviews were chosen for what
they say about the massage, the care and the space. Reviews that comment on
a therapist's appearance or read as suggestive were deliberately left out, as
were ones that only mention the Middle Village address.

## Voice

Calm, warm, unhurried and professional — drawn from the studio's own
description: tranquil, immaculate, hospitable, personal, restorative. No
medical claims; the footer says massage isn't a substitute for medical care.

## Page sections

Announcement (text/call/WhatsApp) → Header → Hero → About (violet) →
Marquee → Reviews (cream) → Services (violet) → Visit (cream) → Out-calls →
Footer (violet). Every Book button opens the booking form, which sends the
request by WhatsApp or text.
