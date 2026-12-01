<script>
	// Booking request → a pre-filled WhatsApp message or text to the studio.
	// There's no backend: the studio's own booking link (Linktree) is
	// WhatsApp, so "Send on WhatsApp" opens wa.me with the request filled in
	// (works on desktop too, via WhatsApp Web), and "Send as Text" opens the
	// phone's messages app. Either way it reaches the studio's real phone the
	// moment the guest hits send.
	import { tick } from 'svelte';
	import { booking, closeBooking } from '$lib/booking.svelte.js';
	import { PHONE, SERVICES, serviceById } from '$lib/business.js';
	import { COPY } from '$lib/copy.js';

	const C = COPY.booking;

	let name = $state('');
	let service = $state('');
	let length = $state(0);
	let where = $state('studio');
	let area = $state('');
	let date = $state('');
	let time = $state('');
	let notes = $state('');
	let error = $state('');
	let done = $state(false);
	let dialog = $state(null);

	const picked = $derived(serviceById(service));
	// lengths appear only once the client's prices are in business.js
	const lengths = $derived(picked?.prices ?? []);

	// a Book button can preselect a service and/or an out-call
	$effect(() => {
		if (booking.open) {
			service = booking.service;
			where = booking.where;
			tick().then(() => dialog?.querySelector('input')?.focus());
		}
	});
	$effect(() => {
		if (lengths.length && !lengths.some((p) => p.min === length)) length = lengths[0].min;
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
			service: picked ? (lengths.length ? `${picked.name}, ${length} min` : picked.name) : C.serviceAny,
			where: where === 'outcall' ? `Out-call — ${area.trim() || 'location to confirm'}` : C.whereStudio,
			when: when(),
			name: name.trim(),
			notes: notes.trim()
		});
		done = true;
		const text = encodeURIComponent(body);
		if (ev.submitter?.value === 'sms') {
			// `?&body=` is the form both iOS and Android Messages accept
			window.location.href = `${PHONE.sms}?&body=${text}`;
		} else {
			window.open(`${PHONE.whatsapp}?text=${text}`, '_blank', 'noopener');
		}
	}

	function close() {
		closeBooking();
		// reset once the fade-out is done
		setTimeout(() => {
			done = false;
			error = '';
			name = notes = date = time = area = '';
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
							<div class="field" class:full={!lengths.length}>
								<label for="b-service">{C.service}</label>
								<select id="b-service" bind:value={service}>
									<option value="">{C.serviceAny}</option>
									{#each SERVICES as s (s.id)}
										<option value={s.id}>{s.name}</option>
									{/each}
								</select>
							</div>
							{#if lengths.length}
								<div class="field">
									<label for="b-length">{C.length}</label>
									<select id="b-length" bind:value={length}>
										{#each lengths as p}
											<option value={p.min}>{p.min} min — ${p.price}</option>
										{/each}
									</select>
								</div>
							{/if}
							<div class="field" class:full={where !== 'outcall'}>
								<label for="b-where">{C.where}</label>
								<select id="b-where" bind:value={where}>
									<option value="studio">{C.whereStudio}</option>
									<option value="outcall">{C.whereOutcall}</option>
								</select>
							</div>
							{#if where === 'outcall'}
								<div class="field">
									<label for="b-area">{C.area}</label>
									<input id="b-area" bind:value={area} placeholder={C.areaPlaceholder} />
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
							<button type="submit" value="whatsapp" class="btn btn-primary">{C.whatsapp}</button>
							<button type="submit" value="sms" class="btn btn-ghost">{C.sms}</button>
						</div>
						<p class="form-note"><a href={PHONE.tel}>{C.call}</a></p>
					</form>
				{/if}
			</div>
		</div>
	</div>
{/if}
