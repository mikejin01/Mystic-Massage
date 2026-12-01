// BUSINESS FACTS — the one file to edit when the client changes something.
// Name, address, phone, hours, services, reviews, social links, and images
// live here exactly once; the page, the booking form, the footer lists, and
// the JSON-LD schema are all generated from them. Prose lives in copy.js.
//
// Sources (checked 2026-12-01 — see docs/content-brief.md):
//   - Google Business "Mystic Massage NYC": address, phone, hours, rating,
//     reviews (quoted verbatim; long ones trimmed with "…").
//   - Linktree / Facebook / Instagram / TikTok: booking channels (WhatsApp,
//     text, call), "by appointment only · private sessions", and the service
//     list (relaxing, therapeutic, hot stone, reflexology, Reiki, facial,
//     waxing, out-calls).
//   ⚠️ No public prices or session lengths exist — `prices` stays empty and
//     the menu says "text for rates" until the client supplies them.
//   ⚠️ Several 2026 Google reviews say the studio is now in Middle Village,
//     Queens. Google still lists Flushing. Confirm the address before launch.

import { base } from '$app/paths';

export const NAME = 'Mystic Massage';

export const ADDRESS = {
	street: '36-28 Union St #2R',
	city: 'Flushing',
	region: 'NY',
	zip: '11354',
	geo: { lat: 40.7629317, lng: -73.8280984 },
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
// the studio's own "Book a massage" link (Linktree) goes to WhatsApp
PHONE.whatsapp = `https://wa.me/${PHONE.e164.slice(1)}`;

export const SOCIAL = {
	instagram: { label: 'Instagram', handle: '@massagesnyc', url: 'https://www.instagram.com/massagesnyc/' },
	facebook: { label: 'Facebook', handle: 'mysticmassage.us', url: 'https://www.facebook.com/mysticmassage.us/' },
	tiktok: { label: 'TikTok', handle: '@nycmassage', url: 'https://www.tiktok.com/@nycmassage' }
};

export const LINKS = {
	// the Google Business listing itself (reviews, photos, directions)
	google:
		'https://www.google.com/maps/place/Mystic+Massage+NYC/@40.7629317,-73.8280984,17z/data=!4m6!3m5!1s0x89c25f046fb6d94b:0xc05f6a6e106fe6a6!8m2!3d40.7629317!4d-73.8280984!16s%2Fg%2F11whw8h37f',
	directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS.oneLine)}`,
	mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS.oneLine)}&output=embed`
};

// Google rating — a snapshot; update the count now and then.
export const RATING = { score: '5.0', count: 136, source: 'Google', asOf: '2026-12-01' };

// From Google Business. 24-hour "HH:MM"; a close past midnight is fine.
export const HOURS = [
	{
		label: 'Sunday – Friday',
		days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
		opens: '09:00',
		closes: '23:00'
	},
	{ label: 'Saturday', days: ['Saturday'], opens: '09:00', closes: '01:00' }
];
export const HOURS_NOTE = 'By appointment — text, call, or WhatsApp to book your time.';

// Booking calendar. Time slots are generated from HOURS — the form collects
// a request and the studio confirms it by message, so these only shape what
// a guest can pick.
export const BOOKING = {
	timeZone: 'America/New_York',
	slotMinutes: 30, // a slot every half hour
	sessionMinutes: 60, // latest start = closing time − this
	leadMinutes: 60, // today, the earliest slot is at least this far out
	daysAhead: 60 // how far ahead guests can book
};

/** "23:00" → "11:00 PM" */
export function formatTime(hhmm) {
	const [h, m] = hhmm.split(':').map(Number);
	return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

// Services named on the studio's own channels. Order here is the order on
// the menu, in the booking form, and in the footer. `group` picks the menu
// card. Add `prices: [{ min: 60, price: 90 }, …]` once the client confirms
// rates — the menu and booking form show them automatically.
export const SERVICES = [
	{
		id: 'relaxing',
		group: 'massage',
		name: 'Relaxing Massage',
		note: 'Full body, slow and soothing — for stress, sleep, and a busy mind',
		prices: []
	},
	{
		id: 'therapeutic',
		group: 'massage',
		name: 'Therapeutic Massage',
		note: 'Focused work on knots, back pain, and tight shoulders',
		prices: []
	},
	{
		id: 'hot-stone',
		group: 'massage',
		name: 'Hot Stone Massage',
		note: 'Warm stones loosen deep tension before the hands go further',
		prices: []
	},
	{
		id: 'reflexology',
		group: 'massage',
		name: 'Reflexology',
		note: 'Pressure-point work for tired feet and calves',
		prices: []
	},
	{
		id: 'reiki',
		group: 'massage',
		name: 'Reiki Energy Healing',
		note: 'Gentle, hands-on energy work for deep calm and balance',
		prices: []
	},
	{
		id: 'facial',
		group: 'beauty',
		name: 'Facial',
		note: 'Cleansing, softening care for tired skin',
		prices: []
	},
	{
		id: 'waxing',
		group: 'beauty',
		name: 'Waxing',
		note: 'Smooth, careful hair removal',
		prices: []
	}
];

export const serviceById = (id) => SERVICES.find((s) => s.id === id);

// Real Google reviews, chosen for what they say about the massage, the care,
// and the space. Quoted verbatim; "…" marks a trim. Names are shortened to a
// first name and initial.
export const REVIEWS = [
	{
		source: 'google',
		name: 'Joseph R.',
		text: 'I cannot stop raving about my experience at Mystic Massage NYC! From the moment I walked in, I felt so welcomed. The space is spotless, and there is such calming and inviting energy the second you step through the door. … I felt so cared for throughout the session they could read exactly what my body needed.'
	},
	{
		source: 'google',
		name: 'Jose R.',
		text: 'Was suffering from chronic back pain and muscle knots. They provided me with an amazing service and professionalism. They helped me get rid of most of my muscle knots and relieved my back pain.'
	},
	{
		source: 'google',
		name: 'Jaredd M.',
		text: 'My therapist was professional, attentive, and truly skilled. They tailored the massage to my needs, addressing all my tension points and leaving me feeling rejuvenated and stress-free. The facility was clean and calming, adding to the overall comfort of the session.'
	},
	{
		source: 'google',
		name: 'Chris B.',
		text: 'This is more than a massage. It’s an experience, one that you’ll never forget. I’ve never been treated with such professionalism, kindness, and compassion ever in my life. My therapist was very personable, attentive to my every need, calm, peaceful, and serene.'
	},
	{
		source: 'google',
		name: 'Tristan G.',
		text: 'From the moment I walked in, the masseuse was incredibly welcoming and attentive. They went above and beyond to ensure I felt comfortable and catered to my specific needs. … The ambiance was clean, calm, and inviting, which made the entire experience even more enjoyable.'
	},
	{
		source: 'google',
		name: 'Gonzalo S.',
		text: 'I had a great experience at Mystic Massage NYC. The atmosphere was relaxing, and the staff was professional and attentive. The massage was excellent, leaving me feeling refreshed and rejuvenated. Highly recommended!'
	},
	{
		source: 'google',
		name: 'Sebastian C.',
		text: 'Highly recommended, Miss Linda, made me feel comfortable and confident, I am very grateful, I will definitely return'
	},
	{
		source: 'google',
		name: 'Mike G.',
		text: 'I was very pleased and surprised of how professional Mystic Massage were. If you need to take your mind off things and just be relaxed and be pampered, Mystic is the place I would recommend'
	}
];

// Free-license stock until the client supplies photos — see the images README.
const ASSETS = `${base}/assets`;
const IMG = `${ASSETS}/images`;
export const IMAGES = {
	// the logo mark, traced from the client's file (docs/brand/) — used as a
	// CSS mask so the page can colour it per background
	logoMark: `${ASSETS}/brand/logo-mark.svg`,
	hero: `${IMG}/hero.jpg`,
	about: `${IMG}/about.jpg`,
	outcalls: `${IMG}/feature-hot-stone.jpg`,
	details: [1, 2, 3, 4].map((n) => `${IMG}/detail-${n}.jpg`)
};

// The reviews wall: written reviews and still-life photos in one masonry.
// `i` indexes REVIEWS / IMAGES.details; `ratio` follows each photo's own
// orientation.
export const FEED = [
	{ kind: 'review', i: 0 },
	{ kind: 'photo', i: 0, ratio: '2 / 3' },
	{ kind: 'review', i: 1 },
	{ kind: 'review', i: 2 },
	{ kind: 'review', i: 3 },
	{ kind: 'photo', i: 1, ratio: '4 / 5' },
	{ kind: 'review', i: 4 },
	{ kind: 'photo', i: 2, ratio: '1 / 1' },
	{ kind: 'review', i: 5 },
	{ kind: 'review', i: 6 },
	{ kind: 'photo', i: 3, ratio: '1 / 1' },
	{ kind: 'review', i: 7 }
];

// LocalBusiness structured data, generated from the facts above.
export const SCHEMA = {
	'@context': 'https://schema.org',
	'@type': 'HealthAndBeautyBusiness',
	name: NAME,
	alternateName: 'Mystic Massage NYC',
	description:
		'Women- and Latina-owned massage studio in Flushing, Queens: relaxing, therapeutic, and hot stone massage, reflexology, Reiki, facials, and waxing — by appointment, with out-calls across NYC.',
	telephone: PHONE.e164,
	address: {
		'@type': 'PostalAddress',
		streetAddress: ADDRESS.street,
		addressLocality: ADDRESS.city,
		addressRegion: ADDRESS.region,
		postalCode: ADDRESS.zip,
		addressCountry: 'US'
	},
	geo: { '@type': 'GeoCoordinates', latitude: ADDRESS.geo.lat, longitude: ADDRESS.geo.lng },
	hasMap: LINKS.google,
	sameAs: Object.values(SOCIAL).map((s) => s.url),
	openingHoursSpecification: HOURS.map((h) => ({
		'@type': 'OpeningHoursSpecification',
		dayOfWeek: h.days,
		opens: h.opens,
		closes: h.closes
	}))
};
