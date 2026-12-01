<script>
	// Booking request → a pre-filled text message to the studio. There's no
	// backend: on submit we open `sms:` with the request in the body, so it
	// reaches the studio's real phone the moment the guest hits send. Desktop
	// browsers without a messaging app just see the success panel, which
	// repeats the number to call or text.
	import { tick } from 'svelte';
	import { booking, closeBooking } from '$lib/booking.svelte.js';
	import { PHONE, SERVICES, serviceById } from '$lib/business.js';
	import { COPY } from '$lib/copy.js';

	const C = COPY.booking;

	let name = $state('');
	let service = $state('');
	let length = $state(0);
	let date = $state('');
	let time = $state('');
	let notes = $state('');
	let error = $state('');
	let done = $state(false);
	let dialog = $state(null);

	const picked = $derived(serviceById(service));

	// a Book button can preselect a massage; keep the length valid for it
	$effect(() => {
		if (booking.open) {
			service = booking.service;
			tick().then(() => dialog?.querySelector('input')?.focus());
		}
	});
	$effect(() => {
		if (picked && !picked.prices.some((p) => p.min === length)) length = picked.prices[0].min;
	});

	function when() {
		if (!date && !time) return '';
		const d = date
			? new Date(`${date}T12:00`).toLocaleDateString('en-US', {
					weekday: 'short',
					month: 'short',
					day: 'numeric'
				})
			: '';
		const t = time
			? new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
					hour: 'numeric',
					minute: '2-digit'
				})
			: '';
		return [d, t].filter(Boolean).join(', ');
	}

	function submit(ev) {
		ev.preventDefault();
		if (!name.trim()) {
			error = C.errName;
			return;
		}
		error = '';
		const body = C.message({
			service: picked ? `${picked.name}, ${length} min` : C.serviceAny,
			when: when(),
			name: name.trim(),
			notes: notes.trim()
		});
		done = true;
		// `?&body=` is the form both iOS and Android Messages accept
		window.location.href = `${PHONE.sms}?&body=${encodeURIComponent(body)}`;
	}

	function close() {
		closeBooking();
		// reset once the fade-out is done
		setTimeout(() => {
			done = false;
			error = '';
			name = notes = date = time = '';
			length = 0;
		}, 260);
	}
</script>

<svelte:window onkeydown={(e) => booking.open && e.key === 'Escape' && close()} />

{#if booking.open}
	<!-- a click on the dim backdrop itself (not inside the dialog) closes it -->
	<div class="modal-backdrop" onclick={(e) => e.target === e.currentTarget && close()} role="presentation">
		<div class="modal" role="dialog" aria-modal="true" aria-label={C.title} tabindex="-1" bind:this={dialog}>
			<button class="modal-x" onclick={close} aria-label="Close">
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6L6 18" /></svg>
			</button>
			<div class="modal-inner">
				{#if done}
					<div class="form-success">
						<div class="check-circle">
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 13l4 4L19 7" /></svg>
						</div>
						<h3>{C.successTitle}</h3>
						<p>{C.successBody}</p>
						<div class="form-actions">
							<a class="btn btn-ghost" href={PHONE.tel}>{C.call}</a>
							<button class="btn btn-primary" onclick={close}>{C.done}</button>
						</div>
					</div>
				{:else}
					<span class="eyebrow">{C.eyebrow}</span>
					<h3>{C.title}</h3>
					<p class="modal-sub">{C.sub}</p>
					<form onsubmit={submit} novalidate>
						<div class="form-grid">
							<div class="field full" class:invalid={error}>
								<label for="b-name">{C.name}</label>
								<input id="b-name" bind:value={name} oninput={() => (error = '')} autocomplete="name" />
								<span class="err">{error}</span>
							</div>
							<div class="field" class:full={!picked}>
								<label for="b-service">{C.service}</label>
								<select id="b-service" bind:value={service}>
									<option value="">{C.serviceAny}</option>
									{#each SERVICES as s (s.id)}
										<option value={s.id}>{s.name}</option>
									{/each}
								</select>
							</div>
							{#if picked}
								<div class="field">
									<label for="b-length">{C.length}</label>
									<select id="b-length" bind:value={length}>
										{#each picked.prices as p}
											<option value={p.min}>{p.min} min — ${p.price}</option>
										{/each}
									</select>
								</div>
							{/if}
							<div class="field">
								<label for="b-date">{C.date}</label>
								<input id="b-date" type="date" bind:value={date} />
							</div>
							<div class="field">
								<label for="b-time">{C.time}</label>
								<input id="b-time" type="time" step="900" bind:value={time} />
							</div>
							<div class="field full">
								<label for="b-notes">{C.notes}</label>
								<textarea id="b-notes" bind:value={notes} placeholder={C.notesPlaceholder}></textarea>
							</div>
						</div>
						<div class="form-actions">
							<button type="submit" class="btn btn-primary">{C.submit}</button>
							<a class="btn btn-ghost" href={PHONE.tel}>{C.call}</a>
						</div>
					</form>
				{/if}
			</div>
		</div>
	</div>
{/if}
