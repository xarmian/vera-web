<script lang="ts">
	import { encode } from 'uqr';
	import { networks, toFragment, type Form } from '$lib/qr/uri';

	let {
		form,
		uri,
		errors,
		showErrors
	}: {
		form: Form;
		uri: string;
		errors: Partial<Record<keyof Form, string>>;
		showErrors: () => void;
	} = $props();

	const voi = $derived(form.network === 'voi');
	const qr = $derived(uri ? encode(uri, { ecc: 'M', border: 4 }) : null);
	const path = $derived(
		qr?.data
			.map((row, y) => row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : '')).join(''))
			.join('')
	);
	let tile = $state<SVGSVGElement>();
	let copied = $state('');
	let copiedUri = $state('');
	let failure = $state('');
	let timer: ReturnType<typeof setTimeout>;

	function summary() {
		const address = form.address.slice(0, 4) + '…' + form.address.slice(-3);
		const network = networks[form.network];
		if (form.type === 'address') return `Shares the address ${address} on ${network}.`;
		if (form.type === 'keyreg') return `Takes ${address} ${form.mode} on ${network}.`;
		const token = form.token === 'other' ? 'asset ' + form.asset : voi ? 'VOI' : 'ALGO';
		if (!form.amount) return `Requests a payment in ${token} to ${address} on ${network}.`;
		const unit = form.token === 'other' ? 'of ' + token : token;
		return `Requests ${form.amount} ${unit} for ${address} on ${network}.`;
	}

	function guidance() {
		if (errors.address)
			return form.address
				? 'Check the address to see your code.'
				: 'Enter an address to see your code.';
		if (errors.asset || errors.decimals) return 'Check the token details to see your code.';
		if (form.type === 'keyreg') return 'Complete the key details to see your code.';
		if (errors.amount) return 'Check the amount to see your code.';
		return `Check the ${errors.label ? 'label' : 'note'} to see your code.`;
	}

	async function copy(kind: 'link' | 'page') {
		if (!uri) return showErrors();
		failure = '';
		const currentUri = uri;
		const text = kind === 'page' ? location.origin + location.pathname + toFragment(form) : uri;
		try {
			await navigator.clipboard.writeText(text);
			copied = kind;
			copiedUri = currentUri;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = ''), 2200);
		} catch {
			failure = 'Could not copy the link. Allow clipboard access and try again.';
		}
	}

	function download(format: 'png' | 'svg') {
		if (!qr || !tile) return showErrors();
		const link = document.createElement('a');
		link.download = `${form.network}-${form.type}.${format}`;
		if (format === 'svg') {
			const svg = new XMLSerializer().serializeToString(tile);
			link.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
		} else {
			const canvas = document.createElement('canvas');
			canvas.width = canvas.height = 1024;
			const context = canvas.getContext('2d');
			if (!context) {
				failure = 'Could not create a PNG. Try downloading the SVG.';
				return;
			}
			context.fillStyle = 'white';
			context.fillRect(0, 0, 1024, 1024);
			context.fillStyle = '#101d41';
			const scale = Math.floor(1024 / qr.size);
			const offset = Math.floor((1024 - scale * qr.size) / 2);
			qr.data.forEach((row, y) =>
				row.forEach((dark, x) => {
					if (dark) context.fillRect(offset + x * scale, offset + y * scale, scale, scale);
				})
			);
			link.href = canvas.toDataURL();
		}
		link.click();
	}
</script>

{#snippet icon(name: string)}
	<svg
		width="18"
		height="18"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-linecap="round"
		stroke-linejoin="round"
		stroke-width="1.9"
		aria-hidden="true"
	>
		{#if name === 'copy'}
			<rect x="8" y="8" width="13" height="13" rx="3" /><path
				d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"
			/>
		{:else if name === 'open'}
			<path d="M14 4h6v6m0-6L10 14m0-10H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
		{:else if name === 'link'}
			<path
				d="M10 13a5 5 0 0 0 7 .5l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7-.5l-3 3a5 5 0 0 0 7 7l2-2"
			/>
		{:else}
			<path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
		{/if}
	</svg>
{/snippet}

<section aria-label="QR code preview" class:empty={!uri}>
	<h2 class="eyebrow">Your QR code</h2>
	{#if qr}
		<svg
			bind:this={tile}
			class="tile"
			viewBox={'0 0 ' + qr.size + ' ' + qr.size}
			shape-rendering="crispEdges"
			role="img"
			aria-label="QR code for Voi Wallet"
		>
			<rect width="100%" height="100%" fill="white" />
			<path fill="#101d41" d={path} />
		</svg>
		<p class="summary">{summary()}</p>
		{#if voi && form.type === 'payment' && form.token === 'other' && form.amount}
			<p class="scan">For an ARC-200 token, the payer enters the amount.</p>
		{/if}
		<div class="uri">{uri}</div>
	{:else}
		<div class="tile placeholder">
			<svg
				class="corners"
				viewBox="0 0 240 240"
				fill="none"
				stroke="currentColor"
				stroke-width="2.5"
				stroke-linecap="round"
				aria-hidden="true"
			>
				<path
					d="M2 28V15Q2 2 15 2H28M212 2H225Q238 2 238 15V28M238 212V225Q238 238 225 238H212M28 238H15Q2 238 2 225V212"
				/>
			</svg>
			<svg
				width="66"
				height="66"
				viewBox="0 0 36 36"
				fill="none"
				stroke="currentColor"
				stroke-width="3"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<rect x="3" y="3" width="11" height="11" rx="2" />
				<rect x="22" y="3" width="11" height="11" rx="2" />
				<rect x="3" y="22" width="11" height="11" rx="2" />
				<path d="M7 8.5h3m16 0h3m-22 19h3M20 21h6v6h-5v7m11-14v6m-6 6h8" />
			</svg>
			<p>{guidance()}</p>
		</div>
	{/if}
	<div class="actions" class:single={!voi}>
		<button class="copy" onclick={() => copy('link')}>
			{@render icon('copy')}
			<span aria-live="polite"
				>{copiedUri === uri && copied === 'link' ? 'Copied!' : 'Copy link'}</span
			>
		</button>
		{#if voi}
			{#if uri}
				<a class="open" href={uri} data-sveltekit-reload
					>Open in Voi Wallet {@render icon('open')}</a
				>
			{:else}
				<button class="open" onclick={showErrors}>Open in Voi Wallet {@render icon('open')}</button>
			{/if}
		{/if}
	</div>
	{#if !voi}
		<p class="scan">
			Scan this one from inside Voi Wallet. Phones can't open Algorand links in it yet.
		</p>
	{/if}
	<div class="downloads">
		<button onclick={() => download('png')}>{@render icon('download')} Download PNG</button>
		<button onclick={() => download('svg')}>{@render icon('download')} Download SVG</button>
	</div>
	<div class="share">
		<button onclick={() => copy('page')}
			>{@render icon('link')}<span aria-live="polite"
				>{copiedUri === uri && copied === 'page' ? 'Page link copied!' : 'Copy page link'}</span
			></button
		>
		<p>Anyone with this link can see what you entered.</p>
	</div>
	{#if failure}<p role="alert">{failure}</p>{/if}
</section>

<style>
	section {
		text-align: center;
		overflow-wrap: anywhere;
	}
	h2.eyebrow {
		margin: 0 0 0.65rem;
	}
	.tile {
		display: block;
		width: min(100%, 18rem);
		aspect-ratio: 1;
		height: auto;
		margin: auto;
		border-radius: 1rem;
	}
	.placeholder {
		position: relative;
		background:
			radial-gradient(circle, var(--line) 1px, transparent 1.2px) 50% 50%/15px 15px,
			var(--wash);
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 1rem;
		color: var(--accent);
		margin-block: 2.5rem 3.5rem;
	}
	.corners {
		position: absolute;
		inset: 0;
		opacity: 0.55;
	}
	.placeholder p {
		width: 11rem;
		font-weight: 500;
		line-height: 1.45;
		text-wrap: balance;
	}
	section .summary {
		margin-top: 0.45rem;
		color: var(--ink);
		font-size: 1rem;
		font-weight: 600;
		line-height: 1.45;
	}
	.uri {
		padding: 0.625rem 0.875rem;
		margin: 0.65rem 0;
		background: var(--wash);
		border-radius: 0.65rem;
		font:
			0.855rem/1.45 ui-monospace,
			monospace;
		text-align: left;
		word-break: break-all;
		max-height: 14rem;
		overflow: auto;
		user-select: all;
	}
	button,
	a.open,
	.downloads {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 44px;
		gap: 0.45rem;
		padding: 0;
		font-weight: 600;
		font-size: 0.93rem;
		color: var(--accent);
		box-shadow: none;
	}
	.actions {
		display: grid;
		grid-template-columns: 1fr 1.38fr;
		gap: 0.75rem;
	}
	.single {
		grid-template-columns: 1fr;
	}
	.actions > * {
		border-radius: 2rem;
		border: 1px solid var(--accent);
		min-height: 48px;
	}
	.actions .copy {
		color: white;
		background: #254ace;
		border-color: transparent;
	}
	.downloads {
		gap: 1.4rem;
		margin: 0.35rem 0 0.5rem;
	}
	.downloads button,
	.share button {
		font-size: 0.9rem;
	}
	.share {
		border-top: 1px solid var(--line);
		padding-top: 0.55rem;
	}
	.share button {
		margin: auto;
	}
	.share p,
	.scan {
		font-size: 0.88rem;
		line-height: 1.4;
	}
	.scan {
		margin-top: 0.75rem;
	}
	.empty button {
		color: var(--copy);
	}
	.empty .actions button {
		border-color: var(--line);
	}
	.empty .actions .copy {
		color: var(--copy);
		background: var(--wash);
	}
	button:hover,
	a.open:hover {
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	@media (max-width: 1000px) and (min-width: 861px), (max-width: 470px) {
		.actions {
			grid-template-columns: 1fr;
		}
		.downloads {
			gap: 0.8rem;
		}
		.downloads button {
			font-size: 0.84rem;
			gap: 0.25rem;
		}
	}
	@media (max-width: 860px), (pointer: coarse) {
		.actions:not(.single) .copy {
			color: var(--accent);
			background: transparent;
			border-color: currentColor;
		}
		.actions .open {
			order: -1;
			background: #254ace;
			color: white;
			border-color: transparent;
		}
		.empty .actions .open {
			color: var(--copy);
			background: var(--wash);
		}
		.empty .actions .copy {
			background: transparent;
			color: var(--copy);
			border-color: var(--line);
		}
	}
</style>
