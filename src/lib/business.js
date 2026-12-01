// BUSINESS FACTS — the one file to edit when the client changes something.
// Name, address, phone, hours, services + prices, reviews, links, and images
// live here exactly once; the page, the booking form, the footer lists, and
// the JSON-LD schema are all generated from them. Prose lives in copy.js.
//
// ⚠️ PLACEHOLDER NOTICE — read before launch (see docs/content-brief.md):
//   - CONFIRMED: name, address, phone. Instagram handle comes from a public
//     directory listing (atly.com) — confirm it with the client.
//   - PLACEHOLDER: hours, every service, every price, the add-ons, and the
//     couples room. No public menu exists; these are typical for Flushing.
//   - SAMPLE: every review below is written for layout and flagged
//     `sample: true`, which also prints a visible notice on the page.
//     Replace them with real, attributed reviews (set `source: 'google'`
//     for Google ones and the G mark appears on the card).
//   - Images are free-license stock (static/assets/images/README.md).

import { base } from '$app/paths';

export const NAME = 'Mystic Massage';

export const ADDRESS = {
	street: '36-28 Union St #2R',
	city: 'Flushing',
	region: 'NY',
	zip: '11354',
	// unit 2R — read as second floor; confirm with the client
	unitNote: 'Unit 2R — one flight up.',
	transit: 'About a 10-minute walk from the 7 train at Flushing–Main St. Metered street parking nearby.'
};
ADDRESS.lines = [ADDRESS.street, `${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.zip}`];
ADDRESS.oneLine = ADDRESS.lines.join(', ');

export const PHONE = {
	display: '(315) 944-5539',
	e164: '+13159445539'
};
PHONE.tel = `tel:${PHONE.e164}`;
PHONE.sms = `sms:${PHONE.e164}`;

export const INSTAGRAM = {
	handle: '@mysticmassage.nyc',
	url: 'https://www.instagram.com/mysticmassage.nyc'
};

const mapQuery = encodeURIComponent(`${NAME}, ${ADDRESS.oneLine}`);
export const LINKS = {
	google: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
	yelp: `https://www.yelp.com/search?find_desc=${encodeURIComponent(NAME)}&find_loc=${encodeURIComponent(`${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.zip}`)}`,
	directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS.oneLine)}`,
	mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS.oneLine)}&output=embed`
};

// ⚠️ PLACEHOLDER hours. 24-hour "HH:MM"; one row per distinct schedule.
export const HOURS = [
	{
		label: 'Every day',
		days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
		opens: '10:00',
		closes: '22:00'
	}
];
export const HOURS_NOTE = 'Appointments recommended — call or text ahead and we’ll hold your time.';

/** "22:00" → "10:00 PM" */
export function formatTime(hhmm) {
	const [h, m] = hhmm.split(':').map(Number);
	return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

// ⚠️ PLACEHOLDER menu. `prices` is one entry per session length (minutes).
// Order here is the order on the menu, in the booking form, and in the footer.
export const SERVICES = [
	{
		id: 'swedish',
		name: 'Swedish Relaxation',
		note: 'Long, flowing strokes · light to medium pressure',
		prices: [{ min: 60, price: 70 }, { min: 90, price: 100 }]
	},
	{
		id: 'deep-tissue',
		name: 'Deep Tissue',
		note: 'Firm, focused work on knots and tight muscles',
		prices: [{ min: 60, price: 80 }, { min: 90, price: 115 }]
	},
	{
		id: 'hot-stone',
		name: 'Hot Stone',
		note: 'Warm basalt stones melt tension before the hands go deeper',
		prices: [{ min: 60, price: 90 }, { min: 90, price: 125 }]
	},
	{
		id: 'aromatherapy',
		name: 'Aromatherapy',
		note: 'Swedish massage with a blend of essential oils you choose',
		prices: [{ min: 60, price: 85 }, { min: 90, price: 120 }]
	},
	{
		id: 'reflexology',
		name: 'Foot Reflexology',
		note: 'Pressure-point work for feet and calves, fully clothed',
		prices: [{ min: 30, price: 35 }, { min: 60, price: 55 }]
	},
	{
		id: 'combo',
		name: 'Body & Foot Combo',
		note: 'Half body massage, half reflexology',
		prices: [{ min: 60, price: 70 }, { min: 90, price: 100 }]
	},
	{
		id: 'prenatal',
		name: 'Prenatal',
		note: 'Side-lying, gentle pressure · second and third trimester',
		prices: [{ min: 60, price: 80 }]
	},
	{
		id: 'couples',
		name: 'Couples Massage',
		note: 'Side by side in one room, two therapists · price for two',
		prices: [{ min: 60, price: 150 }, { min: 90, price: 210 }]
	}
];

export const ADD_ONS = [
	{ name: 'Cupping', price: 20 },
	{ name: 'Hot stones (with any massage)', price: 15 },
	{ name: 'Aromatherapy oils', price: 10 },
	{ name: 'Scalp & neck — 10 min', price: 10 }
];

export const serviceById = (id) => SERVICES.find((s) => s.id === id);

// ⚠️ SAMPLE REVIEWS — written for layout only. See the notice at the top.
export const REVIEWS = [
	{
		sample: true,
		name: 'Kevin T.',
		place: 'Flushing',
		text: 'Booked deep tissue after a week of twelve-hour shifts. She found the knot under my shoulder blade in about thirty seconds and worked it out without me having to ask twice.'
	},
	{
		sample: true,
		name: 'Grace L.',
		place: 'Bayside',
		text: 'Quiet, clean, and genuinely relaxing — not the rushed kind of massage. I fell asleep during the hot stone and nobody minded.'
	},
	{
		sample: true,
		name: 'Daniel K.',
		place: 'Murray Hill',
		text: 'The foot reflexology is the real thing. Firm, patient, and I walked out feeling ten pounds lighter.'
	},
	{
		sample: true,
		name: 'Marcus R.',
		place: 'College Point',
		text: 'Took my wife for the couples massage on her birthday. Same room, two therapists, perfectly in sync. We already booked again.'
	},
	{
		sample: true,
		name: 'Yuna P.',
		place: 'Whitestone',
		text: 'Easy to find, upstairs and away from the Union Street noise. They asked about pressure up front and checked in once — exactly right.'
	},
	{
		sample: true,
		name: 'Priya S.',
		place: 'Fresh Meadows',
		text: 'Clear prices, no upselling, and the aromatherapy blend smelled incredible. Great value for how good it was.'
	}
];

// Free-license stock until the client supplies photos — see the images README.
const IMG = `${base}/assets/images`;
export const IMAGES = {
	hero: `${IMG}/hero.jpg`,
	// Optional: drop a muted, faststart MP4 in static/assets/ and set its path
	// here — it fades in over the hero still (skipped for reduced motion).
	heroVideo: '',
	about: `${IMG}/about.jpg`,
	relaxation: `${IMG}/service-relaxation.jpg`,
	deepTissue: `${IMG}/service-deep-tissue.jpg`,
	reflexology: `${IMG}/service-reflexology.jpg`,
	hotStone: `${IMG}/feature-hot-stone.jpg`,
	details: [1, 2, 3, 4].map((n) => `${IMG}/detail-${n}.jpg`)
};

// The reviews wall: written reviews and still-life photos in one masonry.
// `i` indexes REVIEWS / IMAGES.details; `ratio` follows each photo's own
// orientation. Interleaved so no column stacks two photos.
export const FEED = [
	{ kind: 'review', i: 0 },
	{ kind: 'photo', i: 0, ratio: '2 / 3' },
	{ kind: 'review', i: 1 },
	{ kind: 'review', i: 2 },
	{ kind: 'photo', i: 1, ratio: '4 / 5' },
	{ kind: 'review', i: 3 },
	{ kind: 'photo', i: 2, ratio: '1 / 1' },
	{ kind: 'review', i: 4 },
	{ kind: 'photo', i: 3, ratio: '1 / 1' },
	{ kind: 'review', i: 5 }
];

// LocalBusiness structured data, generated from the facts above. No
// aggregateRating or price catalog until real reviews/prices are confirmed.
export const SCHEMA = {
	'@context': 'https://schema.org',
	'@type': 'HealthAndBeautyBusiness',
	name: NAME,
	description:
		'Massage spa in Flushing, Queens: Swedish, deep tissue, hot stone, aromatherapy, foot reflexology, prenatal, and couples massage.',
	telephone: PHONE.e164,
	address: {
		'@type': 'PostalAddress',
		streetAddress: ADDRESS.street,
		addressLocality: ADDRESS.city,
		addressRegion: ADDRESS.region,
		postalCode: ADDRESS.zip,
		addressCountry: 'US'
	},
	priceRange: '$$',
	sameAs: [INSTAGRAM.url],
	openingHoursSpecification: HOURS.map((h) => ({
		'@type': 'OpeningHoursSpecification',
		dayOfWeek: h.days,
		opens: h.opens,
		closes: h.closes
	}))
};
