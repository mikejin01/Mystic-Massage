// Shared state for the booking modal, opened by every "Book" button.
// `service` optionally preselects a massage (an id from SERVICES).

export const booking = $state({ open: false, service: '' });

export function openBooking(service = '') {
	booking.service = typeof service === 'string' ? service : '';
	booking.open = true;
}

export function closeBooking() {
	booking.open = false;
}
