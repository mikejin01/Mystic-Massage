// PAGE COPY — the sentences on the page, section by section (English only).
// Facts (phone, address, hours, services, prices, reviews) come from
// business.js; anything here that mentions one is derived, not retyped.
// Voice: calm, warm, unhurried — a little moonlit, never mystical woo.

import { NAME, ADDRESS, PHONE, SERVICES, HOURS, IMAGES, serviceById } from '$lib/business.js';

const minutes = SERVICES.flatMap((s) => s.prices.map((p) => p.min));
const couples = serviceById('couples');
const openDaily = HOURS.reduce((n, h) => n + h.days.length, 0) === 7;
// the number never splits across lines inside running text
const phone = PHONE.display.replace(' ', '\u00a0');

export const COPY = {
	announcement: {
		text: 'Now booking — call or text to reserve your room.',
		cta: PHONE.display
	},
	nav: [
		{ label: 'About', href: '#about' },
		{ label: 'Massages', href: '#massages' },
		{ label: 'Menu', href: '#menu' },
		{ label: 'Reviews', href: '#reviews' },
		{ label: 'Visit', href: '#visit' }
	],
	book: 'Book a Massage',
	bookShort: 'Book',
	// header lockup: wordmark over a small spaced subline
	wordmark: 'Mystic',
	logoSub: 'MASSAGE · FLUSHING',
	hero: {
		// the two giant display lines over the hero image
		line1: 'Unwind,',
		line2: 'a little deeper.',
		eyebrow: 'Flushing, Queens',
		introTitle: 'A calm room upstairs on Union Street.',
		sub: 'Swedish, deep tissue, hot stone, and foot reflexology in private, softly lit rooms — a short walk from Main Street, and a world away from it.',
		view: 'See the Menu',
		scroll: 'Scroll',
		// visually hidden SEO H1
		h1: `${NAME} — Massage Spa in Flushing, Queens, NY`,
		imageAlt: 'A guest resting face-down during a massage in a softly lit room'
	},
	about: {
		eyebrow: 'About Mystic',
		title: 'The city stays downstairs.',
		paragraphs: [
			`${NAME} is a small massage studio one flight up on Union Street. Step off the busiest blocks in Flushing, climb the stairs, and the noise drops away — low light, warm towels, and a room that’s yours for the hour.`,
			`Every session starts with a short check-in: where it hurts, how much pressure you like, anything you’d rather we skip. Then your therapist builds the massage around that — long Swedish strokes after a busy week, focused deep-tissue work for a stubborn shoulder, or an hour of reflexology for feet that have walked too far.`,
			`We keep it simple: clean rooms, fresh linens for every guest, clear prices, and no pressure to add anything you didn’t come in for.`
		],
		quote: '“Come in tense. Leave a little lighter.”',
		cta: 'Plan Your Visit',
		imageAlt: 'A therapist’s hand resting on a guest’s towel-draped shoulder',
		stats: [
			{ stat: String(SERVICES.length), label: 'Massage styles' },
			{ stat: `${Math.min(...minutes)}–${Math.max(...minutes)}`, label: 'Minute sessions' },
			{ stat: '1:1', label: 'Private rooms' },
			openDaily ? { stat: '7', label: 'Days a week' } : { stat: '2', label: 'Therapists for couples' }
		]
	},
	marquee: ['Unwind, a little deeper', 'Swedish · Deep Tissue · Hot Stone · Reflexology', 'Upstairs on Union Street'],
	massages: {
		eyebrow: 'Massages',
		title: 'Find your pressure',
		intro: 'Three ways to spend an hour with us. Not sure which? Tell your therapist how you feel when you arrive — they’ll steer you to the right one.',
		cards: [
			{
				title: 'Relax & Unwind',
				line: 'Swedish, aromatherapy, and hot stone — long, flowing strokes and slow warmth that settle a racing mind and loosen the whole body.',
				img: IMAGES.relaxation,
				alt: 'A relaxation massage, the therapist’s palms gliding along a guest’s back',
				service: 'swedish'
			},
			{
				title: 'Release & Recover',
				line: 'Deep tissue work and cupping for knotted shoulders, tight hips, and the desk-bound neck — firm, focused pressure, always at your pace.',
				img: IMAGES.deepTissue,
				alt: 'A therapist’s thumb and forearm pressing firmly into a guest’s back',
				service: 'deep-tissue'
			},
			{
				title: 'Feet & Pressure Points',
				line: 'Foot reflexology and the body-and-foot combo — pressure-point work that leaves tired feet, calves, and the rest of you noticeably lighter.',
				img: IMAGES.reflexology,
				alt: 'Hands working the pressure points of a guest’s foot',
				service: 'reflexology'
			}
		],
		pill: 'Book This'
	},
	menu: {
		eyebrow: 'Menu & prices',
		title: 'Massage menu',
		addOnsTitle: 'Add-ons',
		addOnsNote: 'Add to any massage. Prices are per person unless noted.'
	},
	visit: {
		eyebrow: 'Visit',
		title: 'Upstairs on Union Street',
		directions: 'Get Directions',
		labels: { call: 'Call or text', instagram: 'Instagram' },
		hoursTitle: 'Hours',
		bookOnline: 'Book a Massage',
		text: 'Text Us'
	},
	reviews: {
		marquee: 'Guest Love',
		eyebrow: 'Guest reviews',
		title: 'In their words',
		// shown while any review in business.js is still `sample: true`
		sampleNote: 'Sample reviews shown for layout — real guest reviews will replace them.',
		google: 'Read Reviews on Google',
		srGoogle: 'Review from Google',
		instagram: 'Follow on Instagram'
	},
	couples: {
		eyebrow: 'For two',
		title: 'Bring someone along.',
		body: 'Book side-by-side massages in our couples room — same time, same calm, each with your own therapist. A birthday, an anniversary, or just a long week: it’s the easiest gift to give.',
		price: couples
			? couples.prices.map((p) => `${p.min} min $${p.price}`).join('  ·  ') + ' — for two'
			: '',
		perks: [
			'Pick any style each — you don’t have to match',
			'Add hot stones or aromatherapy for either guest'
		],
		claim: 'Book for Two',
		see: 'See the Menu',
		reassurance: 'Call or text to check couples-room times.',
		imageAlt: 'A guest resting face-down with warm stones along her spine'
	},
	footer: {
		tagline: 'Unwind, a little deeper.',
		massagesTitle: 'Massages',
		studioTitle: 'Studio',
		studio: [
			{ label: 'About', href: '#about' },
			{ label: 'Massages', href: '#massages' },
			{ label: 'Menu & Prices', href: '#menu' },
			{ label: 'Reviews', href: '#reviews' },
			{ label: 'Couples', href: '#couples' },
			{ label: 'Visit', href: '#visit' }
		],
		visitTitle: 'Visit',
		hoursTitle: 'Hours',
		legal: `© ${new Date().getFullYear()} ${NAME}. All rights reserved.`,
		disclaimer:
			'Massage is not a substitute for medical care. Please tell your therapist about injuries, pregnancy, or health conditions before your session.'
	},
	booking: {
		eyebrow: 'Book',
		title: 'Request a Massage',
		sub: `Pick a time and we’ll open a text to ${phone} with your request filled in — just hit send. Prefer to talk? Call us.`,
		name: 'Your name',
		service: 'Massage',
		serviceAny: 'Not sure yet — help me choose',
		length: 'Length',
		date: 'Preferred date',
		time: 'Preferred time',
		notes: 'Notes (optional)',
		notesPlaceholder: 'Pressure preference, areas to focus on, anything to avoid…',
		submit: 'Text My Request',
		call: `Call ${PHONE.display}`,
		errName: 'Please tell us your name.',
		successTitle: 'Your text is ready',
		successBody: `Your messages app should open with the request filled in — send it and we’ll confirm your time. Nothing opened? Text or call ${phone}.`,
		done: 'Done',
		// the SMS body; `r` is the filled-in form
		message: (r) =>
			[
				`Hi ${NAME}! I’d like to book a massage.`,
				`Massage: ${r.service}`,
				r.when && `When: ${r.when}`,
				`Name: ${r.name}`,
				r.notes && `Notes: ${r.notes}`
			]
				.filter(Boolean)
				.join('\n')
	},
	seo: {
		title: `${NAME} | Massage Spa in Flushing, Queens, NY`,
		description: `Swedish, deep tissue, hot stone, aromatherapy, foot reflexology, prenatal, and couples massage at ${NAME} — ${ADDRESS.oneLine}. Call or text ${PHONE.display}.`
	}
};
