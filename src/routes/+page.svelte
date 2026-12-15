<script lang="ts">
	import Coast from '$lib/components/Coast.svelte';
	import Seascape from '$lib/components/Seascape.svelte';
	import { jsonLdScript } from '$lib/jsonLd';

	const title = 'Voi Wallet | Mobile wallet for Voi and Algorand';
	const description =
		'Use one address on Voi and Algorand. Switch networks in one tap with Voi Wallet, an open-source, non-custodial wallet for iOS and Android.';
	const mobileApplication = {
		'@context': 'https://schema.org',
		'@type': 'MobileApplication',
		name: 'Voi Wallet',
		url: 'https://getvoi.app/',
		description,
		operatingSystem: 'iOS, Android',
		applicationCategory: 'FinanceApplication',
		image: 'https://getvoi.app/android-chrome-512x512.png',
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
		sameAs: [
			'https://apps.apple.com/us/app/voi-wallet/id6752960399',
			'https://play.google.com/store/apps/details?id=com.voinetwork.wallet'
		]
	};
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- The JSON-LD content is a constant. -->
	{@html jsonLdScript(mobileApplication)}
</svelte:head>

{#snippet token(network: 'Voi' | 'Algorand')}
	<span class="token">
		{#if network === 'Voi'}
			<img src="/images/voi-token.png" width="72" height="72" alt="" />
		{:else}
			<img src="/images/algo-token.svg" width="36" height="36" alt="" />
		{/if}
	</span>
	{network}
{/snippet}

{#snippet stores()}
	<div class="stores">
		<a href="https://apps.apple.com/us/app/voi-wallet/id6752960399">
			<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
				<path
					d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z"
				/>
			</svg>
			<span><small>Download on the</small>App Store</span>
		</a>
		<a href="https://play.google.com/store/apps/details?id=com.voinetwork.wallet">
			<svg width="26" height="30" viewBox="0 0 26 30" aria-hidden="true">
				<path d="M1 1 15 15 1 29Q0 28 0 26V4Q0 2 1 1" fill="#56c9ff" />
				<path d="M1 1Q2 0 4 1L20 10 15 15Z" fill="#49da92" />
				<path d="M1 29Q2 30 4 29L20 20 15 15Z" fill="#ff505b" />
				<path d="M15 15 20 10 25 13Q27 15 25 17L20 20Z" fill="#ffcb38" />
			</svg>
			<span><small>GET IT ON</small>Google Play</span>
		</a>
	</div>
{/snippet}

<div class="site">
	<section class="hero">
		<Seascape />
		<div class="wrap">
			<div class="pair">
				{@render token('Voi')} <span class="plus">+</span>
				{@render token('Algorand')}
			</div>
			<h1>Two networks.<br /><span>One wallet.</span></h1>
			<p>
				Use one address on Voi and Algorand. Switch networks in one tap and keep your keys on your
				device.
			</p>
			{@render stores()}
		</div>
	</section>

	<section class="wrap benefits">
		<h2 class="sr-only">On both networks</h2>
		<article>
			<svg viewBox="0 0 32 32" aria-hidden="true"
				><path d="M16 2 4 7v8q0 10 12 15 12-5 12-15V7z" /><path d="m11 16 3 3 7-7" /></svg
			>
			<div>
				<h3>Non-custodial</h3>
				<p>Unlock with a PIN or biometrics. You control your private keys.</p>
			</div>
		</article>
		<article>
			<svg viewBox="0 0 32 32" aria-hidden="true"
				><path d="M2 13Q16 0 30 13M6 17l6 6 4-4 4 4 6-6m-16 0 2 2 4-4 4 4 2-2" /></svg
			>
			<div>
				<h3>WalletConnect v2</h3>
				<p>Connect to decentralized apps on either network.</p>
			</div>
		</article>
		<article>
			<svg viewBox="0 0 32 32" aria-hidden="true"
				><path d="m9 8-7 8 7 8m14-16 7 8-7 8M19 4l-6 24" /></svg
			>
			<div>
				<h3>Open source</h3>
				<p>
					Read the wallet code <a class="text-link" href="https://github.com/xarmian/voi_wallet"
						>on GitHub</a
					>. It’s available under the MIT license.
				</p>
			</div>
		</article>
	</section>

	<section id="networks">
		<div class="wrap">
			<p class="eyebrow">Network features</p>
			<h2 class="display">One address for both.</h2>
			<p class="shared">
				On both networks, you can opt in to standard assets, send and receive them, and check your
				transaction history. Request payments with ARC-90 links or QR codes. Turn on an optional
				fiat total across both networks.
			</p>
			<div class="networks">
				<article>
					<h3>{@render token('Voi')}</h3>
					<p>
						Claim ARC-200 tokens, use an enVoi name, and customize your wallet with themes based on
						ARC-72 NFTs.
					</p>
					<div>
						<h4>Experimental, opt-in in Settings</h4>
						<p>Swaps via Snowball and encrypted on-chain messaging.</p>
					</div>
				</article>
				<article>
					<h3>{@render token('Algorand')}</h3>
					<p>
						Use WalletConnect v1 to connect to older Algorand dApps that haven’t switched to v2.
					</p>
					<div>
						<h4>Experimental, opt-in in Settings</h4>
						<p>Réti staking pools and swaps via Deflex.</p>
					</div>
				</article>
			</div>
		</div>
	</section>
	<section class="wrap signing">
		<div>
			<p class="eyebrow">Signing on both networks</p>
			<h2 class="display">Choose how you sign.</h2>
		</div>
		<div>
			<p>
				Pair a Ledger over Bluetooth or sign offline with QR codes. Rekey an account to change the
				signer while keeping your address.
			</p>
			<a class="text-link" href="/support">Explore the guides →</a>
		</div>
	</section>
	<section id="download" class="wash">
		<Coast />
		<div class="wrap">
			<h2 class="display">Get Voi Wallet</h2>
			<p>For Voi and Algorand on iOS and Android.</p>
			{@render stores()}
		</div>
	</section>
</div>

<style>
	.hero {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		margin-top: calc(-1 * var(--header));
		padding-top: var(--header);
		background: linear-gradient(var(--sky) 9%, #daecff 42%, #fff3df 80%, #fcecd1);
	}
	:global(.dark) .hero {
		background: linear-gradient(var(--sky) 9%, #162854 46%, #514c94 80%);
	}
	.hero .wrap {
		position: relative;
		padding-block: clamp(50px, 5.1vw, 92px) clamp(166px, 14.8vw, 254px);
	}
	.pair,
	h3 {
		display: flex;
		align-items: center;
		gap: 0.5em;
	}
	.pair {
		font-size: 1.125rem;
		font-weight: 600;
		letter-spacing: -0.025em;
	}
	.plus {
		font-weight: 400;
		color: var(--copy);
		margin: 0 0.25em;
	}
	.token {
		display: grid;
		place-items: center;
		width: 1.6em;
		height: 1.6em;
		border-radius: 100%;
		overflow: hidden;
		background: #101322;
	}
	.token img {
		width: 100%;
	}
	.token img[src$='svg'] {
		width: 59%;
		filter: invert(1);
	}
	h1 {
		margin: 0.245em 0 0.26em;
		font-size: clamp(3.8rem, 6.5vw, 6.2rem);
		letter-spacing: -0.061em;
		word-spacing: 0.035em;
		line-height: 0.99;
	}
	h1 span {
		color: var(--accent);
	}
	.hero p {
		max-width: min(40vw, 510px);
		font-size: clamp(1.06rem, 1.47vw, 1.35rem);
		line-height: 1.52;
		letter-spacing: -0.016em;
		color: #303f64;
		text-wrap: pretty;
	}
	:global(.dark) .hero p {
		color: #e4ecff;
	}
	.stores {
		display: flex;
		gap: 0.75rem;
		margin-top: 2rem;
	}
	.stores a {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.48em;
		color: white;
		background: #0b1021;
		border: 1px solid #ffffff54;
		font-size: 1.24rem;
		line-height: 1.1;
		letter-spacing: -0.035em;
		font-weight: 600;
		text-align: left;
		border-radius: 0.72rem;
		height: 3.05em;
		width: 9em;
		transition: transform 0.18s ease;
	}
	.stores a:hover {
		color: white;
		transform: translateY(-3px);
	}
	small {
		display: block;
		font-size: 0.55em;
		font-weight: 500;
		letter-spacing: 0.01em;
		margin-bottom: 0.17em;
	}
	.benefits {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		padding-block: clamp(3rem, 4.25vw, 5rem);
	}
	.benefits article {
		display: flex;
		gap: 1.1rem;
		padding-inline: clamp(1.25rem, 3vw, 3rem);
	}
	.benefits article:first-of-type {
		padding-left: 0;
	}
	.benefits article:last-of-type {
		padding-right: 0;
	}
	.benefits article + article {
		border-left: 1px solid var(--line);
	}
	.benefits svg {
		width: 36px;
		height: 36px;
		flex: none;
		fill: none;
		stroke: var(--accent);
		stroke-width: 2;
		stroke-linejoin: round;
		stroke-linecap: round;
	}
	.benefits h3 {
		font-size: 1.3rem;
		font-weight: 700;
		letter-spacing: -0.03em;
		margin: 0.32rem 0 0.6rem;
	}
	.benefits p {
		line-height: 1.55;
	}
	#networks {
		background: var(--wash);
		text-align: center;
	}
	#networks,
	#download,
	.signing {
		padding-block: clamp(4rem, 7vw, 7rem);
	}
	.eyebrow {
		margin-bottom: 1rem;
	}
	.shared {
		max-width: 680px;
		margin: 1.3rem auto 2.6rem;
		font-size: 1.125rem;
	}
	.networks,
	.signing {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.5rem;
		text-align: left;
	}
	.networks article {
		display: flex;
		flex-direction: column;
		border: 1px solid var(--line);
		border-radius: 1.6rem;
		background: var(--surface);
		padding: clamp(1.5rem, 3.4vw, 3.5rem);
	}
	.networks h3 {
		font-size: 2rem;
		margin-bottom: 1.25rem;
	}
	.networks article > p {
		flex: 1;
		font-size: 1.1rem;
		padding-bottom: 1.5rem;
	}
	.networks article div {
		border-top: 1px solid var(--line);
	}
	h4 {
		font-size: 1rem;
		margin: 1.35rem 0 0.3rem;
		color: var(--ink);
	}
	.signing p:not(.eyebrow),
	#download p {
		font-size: 1.16rem;
		margin-bottom: 1.1rem;
	}
	#download {
		text-align: center;
		padding-bottom: clamp(7rem, 12vw, 12rem);
	}
	#download .stores {
		justify-content: center;
	}
	#download p {
		margin-top: 1rem;
	}
	@media (max-width: 1000px) {
		.benefits article {
			display: block;
		}
		.benefits h3 {
			margin-top: 1rem;
		}
	}
	@media (max-width: 900px) {
		.hero .wrap {
			text-align: center;
			padding-block: 2.5rem clamp(314px, 70vw, 425px);
		}
		h1 {
			font-size: clamp(2.9rem, 11.2vw, 5.1rem);
			margin-block: 0.36em;
		}
		.hero p {
			margin-inline: auto;
			max-width: 470px;
		}
		.pair,
		.stores {
			justify-content: center;
		}
		.pair {
			font-size: 1rem;
		}
		.stores {
			margin-top: 1.4rem;
		}
		.benefits {
			gap: 1.5rem;
		}
		.benefits article {
			padding: 0;
		}
		.benefits article + article {
			border: 0;
		}
	}
	@media (max-width: 735px) {
		.benefits,
		.networks,
		.signing {
			grid-template-columns: 1fr;
		}
		.benefits article {
			display: flex;
		}
		.benefits h3 {
			margin-top: 0.3rem;
		}
		.stores a {
			font-size: min(4.4vw, 1.24rem);
		}
		.stores svg {
			width: 1.4em;
		}
		.stores {
			gap: 0.5rem;
		}
	}
</style>
