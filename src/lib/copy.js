// PAGE COPY — the sentences on the page, section by section (English only).
// Facts (phone, address, hours, services, rating, reviews) come from
// business.js; anything here that mentions one is derived, not retyped.
// Voice: calm, warm, unhurried, professional — drawn from the studio's own
// description: tranquil, immaculate, hospitable, personal, restorative.

import { NAME, ADDRESS, PHONE, RATING, HOURS } from '$lib/business.js';

const openDaily = HOURS.reduce((n, h) => n + h.days.length, 0) === 7;
// the number never splits across lines inside running text
const phone = PHONE.display.replace(' ', ' ');

export const COPY = {
	announcement: {
		text: 'By appointment — text, call, or WhatsApp to book.',
		// phones: one line
		short: 'Text, call, or WhatsApp',
		cta: PHONE.display
	},
	nav: [
		{ label: 'About', href: '#about' },
		{ label: 'Reviews', href: '#reviews' },
		{ label: 'Services', href: '#services' },
		{ label: 'Visit', href: '#visit' },
		{ label: 'Out-calls', href: '#outcalls' }
	],
	book: 'Book a Massage',
	bookShort: 'Book',
	// small spaced line under the header wordmark (the logo file's own
	// subline is deliberately not reproduced — see docs/content-brief.md)
	logoSub: 'FLUSHING · NEW YORK',
	hero: {
		// the two giant display lines over the hero image
		line1: 'Unwind,',
		line2: 'a little deeper.',
		eyebrow: 'Flushing, Queens',
		introTitle: 'A calm room upstairs on Union Street.',
		sub: 'Relaxing, therapeutic, and hot stone massage, reflexology, and Reiki in a private, spotless room on Union Street — or at your home or hotel anywhere in NYC.',
		view: 'See Services',
		// visually hidden SEO H1
		h1: `${NAME} — Massage Studio in Flushing, Queens, NY`,
		imageAlt: 'A guest resting face-down during a massage in a softly lit room',
		// proof points under the hero buttons (the first links to Google)
		trust: [`${RATING.score} on ${RATING.source} · ${RATING.count} reviews`, 'Women- & Latina-owned', 'Out-calls across NYC']
	},
	about: {
		eyebrow: 'About Mystic',
		title: 'The city stays downstairs.',
		paragraphs: [
			`${NAME} is a women- and Latina-owned massage studio one flight up on Union Street. Step off the busiest blocks in Flushing, climb the stairs, and the noise drops away — a tranquil, spotless room that’s yours for the session.`,
			'Every visit is built around you. Your therapist starts by asking what your body needs — where you’re holding tension, how much pressure feels right — then shapes the session around it with careful, unhurried attention to detail.',
			'Expect professional, hospitable care from the moment you walk in, and a session designed to leave you calm, restored, and genuinely looked after.'
		],
		quote: '“Come in tense. Leave a little lighter.”',
		cta: 'Plan Your Visit',
		imageAlt: 'A therapist’s hand resting on a guest’s towel-draped shoulder',
		stats: [
			{ stat: `${RATING.score}★`, label: `${RATING.source} rating` },
			{ stat: String(RATING.count), label: `${RATING.source} reviews` },
			{ stat: '1:1', label: 'Private sessions' },
			openDaily ? { stat: '7', label: 'Days a week' } : { stat: 'NYC', label: 'Out-calls' }
		]
	},
	marquee: [
		'Unwind, a little deeper',
		'Relaxing · Therapeutic · Hot Stone · Reflexology · Reiki',
		'Upstairs on Union Street'
	],
	reviews: {
		eyebrow: 'Guest reviews',
		title: 'In their words',
		rating: `${RATING.score} on ${RATING.source} · ${RATING.count} reviews`,
		google: 'Read All Reviews on Google',
		srGoogle: 'Review from Google'
	},
	services: {
		eyebrow: 'What we offer',
		title: 'Services',
		massageTitle: 'Massage & energy work',
		beautyTitle: 'Beauty & body',
		// shown in the price column for any service without `prices` yet
		noPrice: 'Text for rates',
		ratesNote: 'Every session is tailored, so rates depend on the service and length — text or WhatsApp for current pricing.',
		outcallsNote: 'Prefer to stay in? Most services are also available as an out-call.',
		outcallsLink: 'About out-calls'
	},
	visit: {
		eyebrow: 'Visit',
		title: 'Upstairs on Union Street',
		directions: 'Get Directions',
		labels: { call: 'Call or text', whatsapp: 'WhatsApp', instagram: 'Instagram' },
		hoursTitle: 'Hours',
		bookOnline: 'Book a Massage',
		text: 'Text Us'
	},
	outcalls: {
		eyebrow: 'Out-calls',
		title: 'We’ll come to you.',
		body: 'Can’t make it to Flushing? Book an out-call and your therapist comes to your home or hotel anywhere in New York City — the same private, unhurried session, with nowhere to be afterward.',
		perks: ['Home and hotel in-room sessions across NYC', 'Send your neighborhood or hotel with a preferred time'],
		claim: 'Book an Out-call',
		whatsapp: 'Message on WhatsApp',
		reassurance: 'Travel times and availability vary — we’ll confirm by message.',
		imageAlt: 'A guest resting face-down with warm stones along her spine in a dim room'
	},
	footer: {
		tagline: 'Unwind, a little deeper.',
		servicesTitle: 'Services',
		studioTitle: 'Studio',
		studio: [
			{ label: 'About', href: '#about' },
			{ label: 'Reviews', href: '#reviews' },
			{ label: 'Services', href: '#services' },
			{ label: 'Visit', href: '#visit' },
			{ label: 'Out-calls', href: '#outcalls' }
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
		sub: `Fill this in and we’ll open WhatsApp or a text to ${phone} with your request ready — just hit send. Prefer to talk? Call us.`,
		name: 'Your name',
		service: 'Service',
		serviceAny: 'Not sure yet — help me choose',
		length: 'Length',
		where: 'Where',
		whereStudio: 'At the studio',
		whereOutcall: 'Home or hotel visit',
		area: 'Neighborhood or hotel',
		areaPlaceholder: 'e.g. Midtown hotel, Astoria apartment',
		date: 'Preferred date',
		time: 'Preferred time',
		notes: 'Notes (optional)',
		notesPlaceholder: 'Pressure preference, areas to focus on, anything to avoid…',
		whatsapp: 'Send on WhatsApp',
		sms: 'Send as Text',
		call: `Or call ${phone}`,
		errName: 'Please tell us your name.',
		successTitle: 'Your message is ready',
		successBody: `WhatsApp or your messages app should open with the request filled in — send it and we’ll confirm your time. Nothing opened? Text or call ${phone}.`,
		done: 'Done',
		// the message body; `r` is the filled-in form
		message: (r) =>
			[
				`Hi ${NAME}! I’d like to book.`,
				`Service: ${r.service}`,
				`Where: ${r.where}`,
				r.when && `When: ${r.when}`,
				`Name: ${r.name}`,
				r.notes && `Notes: ${r.notes}`
			]
				.filter(Boolean)
				.join('\n')
	},
	seo: {
		title: `${NAME} | Massage Studio in Flushing, Queens, NY`,
		description: `Relaxing, therapeutic, and hot stone massage, reflexology, Reiki, facials, and waxing at ${NAME} — ${ADDRESS.oneLine}, with out-calls across NYC. ${RATING.score}★ on ${RATING.source}. Text, call, or WhatsApp ${PHONE.display}.`
	}
};
