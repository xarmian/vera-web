<script lang="ts">
	import { onMount, tick } from 'svelte';
	import Coast from '$lib/components/Coast.svelte';
	import Result from '$lib/components/qr/Result.svelte';
	import {
		buildUri,
		defaults,
		fromFragment,
		keyLabels,
		networks,
		setField,
		type Form
	} from '$lib/qr/uri';
	import { switchDraft, type Drafts } from '$lib/qr/drafts';
	import { parsePartkey } from '$lib/qr/partkey';

	const title = 'QR code generator | Voi Wallet';
	const description =
		'Create QR codes for payments, key registration, and addresses on Voi and Algorand in your browser.';
	const keys = ['votekey', 'selkey', 'sprfkey'] as const;
	const types = { payment: 'Payment', keyreg: 'Key registration', address: 'Address' };
	const modes = ['online', 'offline'] as const;
	const labels = {
		address: 'Address',
		amount: 'Amount',
		asset: 'Asset ID',
		decimals: 'Decimals',
		label: 'Label',
		note: 'Note',
		...keyLabels
	};
	type Field = keyof typeof labels;

	let form = $state<Form>({ ...defaults });
	let drafts: Drafts = {};
	let invalidLink = $state(false);
	let touched = $state<Partial<Record<Field, boolean>>>({});
	let attempted = $state(false);
	let pasteStatus = $state('');
	let details = $state('');
	let editor: HTMLFormElement;
	const result = $derived(buildUri(form));
	const native = $derived(form.network === 'voi' ? 'VOI' : 'ALGO');
	const registration = $derived(form.type === 'keyreg');

	onMount(restoreLink);

	function resetEditor() {
		attempted = false;
		pasteStatus = '';
		details = '';
		invalidLink = false;
	}

	function restoreLink() {
		if (!location.hash.includes('=')) return;
		const restored = fromFragment(location.hash);
		form = restored ? { ...restored, imported: true } : { ...defaults };
		drafts = {};
		touched = {};
		resetEditor();
		invalidLink = !restored;
	}

	function markFilled() {
		touched = {};
		for (const field of Object.keys(labels) as Field[]) {
			if (form[field]) touched[field] = true;
		}
	}

	function selectDraft(type: Form['type'], mode = form.mode) {
		({ drafts, form } = switchDraft(drafts, form, type, mode));
		resetEditor();
		markFilled();
	}

	function clearAsset() {
		form.asset = '';
		form.decimals = '';
		delete touched.asset;
		delete touched.decimals;
	}

	function edit(field: Field, value: string) {
		const { decimals } = form;
		setField(form, field, value);
		if (decimals && !form.decimals) touched.decimals = true;
	}

	function error(field: Field) {
		return (attempted || touched[field]) && result.errors[field];
	}

	async function showErrors() {
		attempted = true;
		await tick();
		editor.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
	}

	function paste(text: string) {
		details = text;
		pasteStatus = '';
		if (!text) return;
		const { fields, count, missing, unsupported = [] } = parsePartkey(text);
		if (!count) {
			pasteStatus = 'No participation key found. Your existing details are unchanged.';
			return;
		}
		if (unsupported.length) {
			pasteStatus = `This link has details the generator can't keep: ${unsupported.join(', ')}. Your existing details are unchanged.`;
			return;
		}
		if (fields.mode === 'offline') selectDraft('keyreg', 'offline');
		form = { ...defaults, type: 'keyreg', network: form.network, ...fields, imported: true };
		markFilled();
		if (count > 1) pasteStatus = `Found ${count} keys. Used the one with the highest last round. `;
		if (missing.length)
			pasteStatus += 'Missing ' + missing.map((key) => labels[key].toLowerCase()).join(', ') + '.';
		else if (count === 1) pasteStatus = 'Key registration details filled in.';
	}
</script>

<svelte:window onhashchange={restoreLink} />

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
</svelte:head>

{#snippet message(field: Field)}
	{#if error(field)}
		<p class="error" role="alert" id={field + '-error'}>{error(field)}</p>
	{/if}
{/snippet}

{#snippet input(
	field: Exclude<Field, 'note'>,
	placeholder: string,
	mode: 'decimal' | 'numeric' | 'text' = 'text'
)}
	<div>
		<label for={field}
			>{labels[field]}
			{#if field === 'amount' || field === 'label'}<span>Optional</span>{/if}
		</label>
		<input
			id={field}
			{placeholder}
			inputmode={mode}
			bind:value={() => form[field], (value) => edit(field, value)}
			onblur={() => {
				form[field] = form[field].trim();
				touched[field] = true;
			}}
			aria-invalid={!!error(field)}
			aria-describedby={error(field) ? field + '-error' : undefined}
		/>
		{@render message(field)}
	</div>
{/snippet}

<div class="site wash">
	<Coast />
	<div class="wrap generator">
		<h1 class="display">QR code generator</h1>
		<p class="subtitle">Create a code for Voi or Algorand in your browser.</p>
		<div class="layout">
			<form
				bind:this={editor}
				class="panel"
				autocomplete="off"
				spellcheck="false"
				oninput={() => (invalidLink = false)}
				onsubmit={(event) => event.preventDefault()}
			>
				{#if invalidLink}
					<p class="error" role="alert">This QR link is incomplete or invalid.</p>
				{/if}
				<fieldset>
					<legend>Code type</legend>
					<div class="choices">
						{#each Object.entries(types) as [value, label] (value)}
							<label>
								<input
									type="radio"
									class="sr-only"
									name="type"
									{value}
									checked={form.type === value}
									onchange={() => selectDraft(value as Form['type'])}
								/>
								<span>
									<svg
										width="19"
										height="19"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="1.8"
										stroke-linejoin="round"
										stroke-linecap="round"
										aria-hidden="true"
									>
										{#if value === 'payment'}
											<rect x="2" y="5" width="20" height="14" rx="3" /><path d="M2 10h20M6 15h4" />
										{:else if value === 'keyreg'}
											<path d="M10 13a6 6 0 1 1 3 2l-2 2H8v3H4v-4z" /><circle
												cx="16"
												cy="8"
												r="1"
											/>
										{:else}
											<path
												d="M4 7V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2M2 7h4m-4 5h4m-4 5h4M9 17a4 4 0 0 1 8 0"
											/><circle cx="13" cy="9" r="2.5" />
										{/if}
									</svg>
									{label}
								</span>
							</label>
						{/each}
					</div>
				</fieldset>
				<fieldset>
					<legend>Network</legend>
					<div class="networks">
						{#each Object.entries(networks) as [value, label] (value)}
							<label
								><input
									type="radio"
									name="network"
									{value}
									bind:group={form.network}
									onchange={clearAsset}
								/>{label}</label
							>
						{/each}
					</div>
				</fieldset>

				{#if registration}
					<fieldset>
						<legend>Registration</legend>
						<div class="choices">
							{#each modes as value (value)}
								<label>
									<input
										class="sr-only"
										type="radio"
										name="mode"
										{value}
										checked={form.mode === value}
										onchange={() => selectDraft('keyreg', value)}
									/>
									<span>Go {value}</span>
								</label>
							{/each}
						</div>
					</fieldset>
					{#if form.mode === 'online'}
						<div>
							<label for="paste">Paste key details</label>
							<textarea
								id="paste"
								rows="3"
								placeholder="Paste participation key details or a key registration link"
								value={details}
								oninput={(event) => paste(event.currentTarget.value)}
							></textarea>
						</div>
					{/if}
					{#if pasteStatus}<p role="status">{pasteStatus}</p>{/if}
				{/if}
				<div>
					{@render input('address', 'Enter a 58-character address')}
					{#if registration}<p class="help">
							The address must belong to an account in the wallet that scans this code.
						</p>{/if}
				</div>
				{#if form.type === 'payment'}
					<div class="pair">
						{@render input('amount', '0.00', 'decimal')}
						<div>
							<label for="token">Token</label>
							<select id="token" bind:value={form.token}>
								<option value="native">{native}</option>
								<option value="other">Another token</option>
							</select>
						</div>
					</div>
					{#if form.token === 'other'}
						<div class="pair">
							{@render input('asset', 'Asset ID', 'numeric')}
							{@render input('decimals', '0 to 19', 'numeric')}
						</div>
						{#if form.network === 'voi'}
							<p>
								For an ARC-200 token, Voi Wallet leaves the amount blank for the payer to enter.
							</p>
						{/if}
					{/if}
					{@render input('label', 'Name for the recipient')}
					<div>
						<label for="note">Note <span>Optional</span></label>
						<textarea
							id="note"
							rows="2"
							placeholder="Add a message to the payment"
							bind:value={form.note}
							onblur={() => (touched.note = true)}
							aria-invalid={!!error('note')}
							aria-describedby={error('note') ? 'note-error' : undefined}
						></textarea>
						{@render message('note')}
						<label class="toggle">
							<input type="checkbox" role="switch" bind:checked={form.locked} />
							Keep the payer from editing this note
						</label>
						<p class="help">
							Notes are public on the blockchain once the payment is sent, so leave out anything
							private.
						</p>
					</div>
				{:else if registration && form.mode === 'online'}
					{#each keys as key (key)}
						{@render input(key, 'Base64 or base64url')}
					{/each}
					<div class="rounds">
						{@render input('votefst', 'First round', 'numeric')}
						{@render input('votelst', 'Last round', 'numeric')}
						{@render input('votekd', 'Key dilution', 'numeric')}
					</div>
				{/if}
			</form>

			<div class="panel preview">
				<Result {form} uri={result.uri} errors={result.errors} {showErrors} />
			</div>
		</div>
	</div>
</div>

<style>
	.generator {
		position: relative;
		max-width: 1110px;
		padding: 1.625rem 0 4.75rem;
	}
	h1.display {
		font-size: clamp(2.1rem, 3.3vw, 3rem);
	}
	.site .subtitle {
		margin: 0.35rem 0 1.35rem;
		font-size: 1.1rem;
		letter-spacing: -0.015em;
	}
	.layout,
	.pair,
	.rounds {
		display: grid;
		grid-template-columns: minmax(0, 1.22fr) minmax(0, 1fr);
		gap: clamp(1rem, 2vw, 2rem);
		align-items: start;
	}
	.panel {
		background: var(--surface);
		border: 1px solid var(--line);
		border-radius: 1.5rem;
		padding: clamp(1.25rem, 2.2vw, 2rem);
		box-shadow: 0 8px 28px #132e6b08;
	}
	.preview {
		padding-block: 1.4rem;
		position: sticky;
		top: 1rem;
	}
	form.panel {
		--error: #b32332;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1rem;
		padding-bottom: 1rem;
	}
	.pair,
	.rounds {
		gap: 1rem;
	}
	.rounds {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}
	legend,
	label {
		display: block;
		margin: 0 0 0.45rem;
		color: var(--ink);
		font-size: 0.95rem;
		font-weight: 600;
		letter-spacing: -0.01em;
	}
	label span {
		margin-left: 0.3rem;
		color: var(--copy);
		font-size: 0.84rem;
		font-weight: 400;
	}
	.choices,
	.networks,
	.networks label,
	.choices span,
	.toggle {
		display: flex;
		align-items: center;
	}
	.choices {
		padding: 4px;
		border-radius: 0.95rem;
		background: var(--wash);
	}
	.choices label,
	.networks label,
	.toggle {
		cursor: pointer;
		margin: 0;
	}
	.choices label {
		flex: 1 0 auto;
	}
	.choices span {
		justify-content: center;
		gap: 0.5rem;
		margin: 0;
		min-height: 44px;
		font-size: 0.93rem;
		font-weight: 600;
		border-radius: 0.75rem;
	}
	.choices input:checked + span {
		color: white;
		background: #254ace;
		box-shadow: 0 2px 5px #1d39962e;
	}
	.choices input:focus-visible + span {
		outline: 3px solid var(--accent);
		outline-offset: 2px;
	}
	.choices label:hover input:not(:checked) + span {
		color: var(--accent);
	}
	.networks {
		gap: clamp(1rem, 2.1vw, 2rem);
		margin: -0.6rem 0 -0.45rem;
	}
	.networks label,
	.toggle {
		min-width: 44px;
		min-height: 44px;
		gap: 0.5rem;
		font-weight: 500;
	}
	.networks input {
		width: 18px;
		height: 18px;
		padding: 0;
		accent-color: var(--accent);
		cursor: pointer;
	}
	input:not([type]),
	select,
	textarea {
		display: block;
		width: 100%;
		min-height: 46px;
		border: 1px solid color-mix(in srgb, var(--copy) 28%, var(--line));
		background: var(--surface);
		color: var(--ink);
		padding: 0.625rem 0.85rem;
		border-radius: 0.75rem;
		box-shadow: none;
		font-size: 1rem;
	}
	textarea {
		resize: vertical;
	}
	input::placeholder,
	textarea::placeholder {
		color: color-mix(in srgb, var(--copy) 88%, var(--surface));
	}
	input[aria-invalid='true'],
	textarea[aria-invalid='true'] {
		border-color: var(--error);
	}
	@media (min-width: 1120px) {
		#address:not(:placeholder-shown) {
			font:
				0.875rem ui-monospace,
				monospace;
		}
	}
	:global(.dark) form {
		--error: #ffadb6;
	}
	form p,
	.site p.error {
		font-size: 0.89rem;
	}
	.site p.error {
		color: var(--error);
	}
	.help,
	.error {
		margin-top: 0.35rem;
	}
	.toggle {
		width: fit-content;
		margin-top: 0.25rem;
	}
	.toggle input {
		appearance: none;
		cursor: pointer;
		width: 38px;
		height: 22px;
		border: 0;
		padding: 3px;
		border-radius: 1rem;
		background: color-mix(in srgb, var(--copy) 75%, var(--surface));
	}
	.toggle input::before {
		content: '';
		display: block;
		width: 16px;
		height: 16px;
		background: white;
		border-radius: 50%;
	}
	.toggle input:checked {
		background: #254ace;
	}
	.toggle input:checked::before {
		transform: translateX(16px);
	}
	@media (max-width: 1100px) {
		.generator {
			width: calc(100% - 48px);
		}
		.choices svg {
			display: none;
		}
	}
	@media (max-width: 860px) {
		.generator {
			max-width: 600px;
			width: calc(100% - 32px);
		}
		.layout {
			grid-template-columns: minmax(0, 1fr);
		}
		.preview {
			position: static;
		}
		.site .subtitle {
			font-size: 1rem;
			margin-bottom: 1.2rem;
		}
	}
	@media (max-width: 500px) {
		.panel {
			padding: 1rem;
			border-radius: 1.15rem;
		}
		.choices span,
		.networks label {
			font-size: 0.85rem;
		}
		.networks {
			gap: 0.25rem;
			justify-content: space-between;
		}
		.networks label {
			gap: 0.3rem;
		}
		.networks input {
			width: 16px;
			height: 16px;
		}
		.pair {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.65rem;
		}
		.rounds {
			grid-template-columns: minmax(0, 1fr);
		}
		select {
			padding-inline: 0.4rem;
		}
	}
	@media (max-width: 370px) {
		.choices,
		.networks {
			flex-direction: column;
			align-items: stretch;
		}
		.pair {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
