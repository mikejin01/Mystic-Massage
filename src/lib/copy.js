// PAGE COPY — the sentences on the page, section by section (English only).
// Facts (phone, address, hours, services, rating, reviews) come from
// business.js; anything here that mentions one is derived, not retyped.
// Voice: calm, warm, unhurried, professional — drawn from the studio's own
// description: tranquil, immaculate, hospitable, personal, restorative.

import { NAME, ADDRESS, PHONE, RATING, HOURS } from '$lib/business.js';

const openDaily = HOURS.reduce((n, h) => n + h.days.length, 0) === 7;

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
		steps: ['Service', 'Date & time', 'Your details'],
		back: 'Back',
		close: 'Close',
		// step 1
		serviceTitle: 'Choose a service',
		where: 'Where would you like your session?',
		whereStudio: 'At the studio',
		whereStudioNote: `Union St, ${ADDRESS.city}`,
		whereOutcall: 'Out-call',
		whereOutcallNote: 'Your home or hotel',
		ratesByText: 'Rates by text',
		// step 2
		dateTitle: 'Pick a date & time',
		timezone: 'Times are shown in New York time (ET).',
		tzShort: 'New York time (ET)',
		prevWeek: 'Previous week',
		nextWeek: 'Next week',
		prevMonth: 'Previous month',
		nextMonth: 'Next month',
		showMonth: 'Show the full month',
		showWeek: 'Show one week',
		today: 'Today',
		tomorrow: 'Tomorrow',
		periods: { morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening' },
		noAvailability: 'No availability',
		// step 3
		detailsTitle: 'Your details',
		name: 'Full name',
		phone: 'Phone',
		phonePlaceholder: '(555) 555-5555',
		email: 'Email (optional)',
		emailPlaceholder: 'name@example.com',
		address: 'Address or hotel',
		addressPlaceholder: 'Street, apt / hotel and room number',
		notes: 'Notes (optional)',
		notesPlaceholder: 'Pressure preference, areas to focus on, anything to avoid…',
		notesLeft: (n) => `${n} character${n === 1 ? '' : 's'} left`,
		errName: 'Please tell us your name.',
		errPhone: 'Please enter a 10-digit US phone number we can text.',
		errEmail: 'Please check your email address.',
		errAddress: 'Please add the address or hotel for your out-call.',
		fine: 'We’ll confirm your time by text. Nothing is charged online.',
		confirm: 'Confirm Booking',
		// summary panel
		summaryTitle: 'Appointment summary',
		edit: 'Edit',
		pickService: 'No service chosen yet',
		pickTime: 'Date & time not chosen yet',
		// after Confirm
		doneTitle: 'Almost done!',
		doneBody: 'WhatsApp is open with your booking request — tap send and we’ll text you to confirm your time.',
		doneFallback: 'WhatsApp didn’t open?',
		doneFallbackLink: 'Open it here',
		// the message the studio receives; `r` is the finished request
		message: (r) =>
			[
				`Hi ${NAME}! I’d like to book an appointment.`,
				'',
				`Service: ${r.service}`,
				`When: ${r.when}`,
				`Where: ${r.where}`,
				'',
				`Name: ${r.name}`,
				`Phone: ${r.phone}`,
				r.email ? `Email: ${r.email}` : null,
				r.notes ? `Notes: ${r.notes}` : null
			]
				.filter((line) => line !== null)
				.join('\n')
	},
	seo: {
		title: `${NAME} | Massage Studio in Flushing, Queens, NY`,
		description: `Relaxing, therapeutic, and hot stone massage, reflexology, Reiki, facials, and waxing at ${NAME} — ${ADDRESS.oneLine}, with out-calls across NYC. ${RATING.score}★ on ${RATING.source}. Text, call, or WhatsApp ${PHONE.display}.`
	}
};
