<script lang="ts">
	import '../app.css';
	import DarkModeToggle from '$lib/components/DarkModeToggle.svelte';
	import { guides } from '$lib/guides';
	import { jsonLdScript } from '$lib/jsonLd';
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';

	const canonical = $derived('https://getvoi.app' + page.url.pathname);
	const website = {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: 'Voi Wallet',
		url: 'https://getvoi.app/'
	};
	const image = 'https://getvoi.app/share-card.png';
	const imageAlt =
		'Voi Wallet: Voi and Algorand, one wallet. Both network logos over a coast scene with a lighthouse and a sailboat, and getvoi.app below.';
	let { children } = $props();
	let isMenuOpen = $state(false);
	let menuButton: HTMLButtonElement;
	const links = [
		['Home', '/'],
		['Networks', '/#networks'],
		['About', '/about'],
		['QR codes', '/qr'],
		['Support', '/support']
	];

	afterNavigate(() => {
		isMenuOpen = false;
	});
	function closeOnEscape(event: KeyboardEvent) {
		if (event.key === 'Escape' && isMenuOpen) {
			isMenuOpen = false;
			menuButton.focus();
		}
	}
</script>

<svelte:head>
	<link rel="canonical" href={canonical} />
	<meta property="og:url" content={canonical} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:site_name" content="Voi Wallet" />
	<meta property="og:type" content="website" />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:alt" content={imageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@Voi_Wallet" />
	<meta name="twitter:image" content={image} />
	<meta name="twitter:image:alt" content={imageAlt} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- The JSON-LD content is a constant. -->
	{@html jsonLdScript(website)}
</svelte:head>

<svelte:window onkeydown={closeOnEscape} />

{#snippet brand()}
	<a href="/" class="brand">
		<span><img width="512" height="512" src="/android-chrome-512x512.png" alt="" /></span>
		Voi Wallet
	</a>
{/snippet}

{#snippet navigation()}
	{#each links as [label, href] (href)}
		<a
			{href}
			aria-current={page.url.pathname === href ? 'page' : undefined}
			onclick={() => (isMenuOpen = false)}>{label}</a
		>
	{/each}
{/snippet}

<header class="site" class:home={page.url.pathname === '/'}>
	<div class="wrap bar">
		{@render brand()}
		<nav class="desktop" aria-label="Main">{@render navigation()}</nav>
		<div class="actions">
			<DarkModeToggle />
			<a class="download" href="/#download" onclick={() => (isMenuOpen = false)}>
				Download
				<svg
					width="17"
					height="17"
					viewBox="0 0 20 20"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"><path d="M10 2v11m-5-5 5 5 5-5M3 14v3h14v-3" /></svg
				>
			</a>
			<button
				bind:this={menuButton}
				type="button"
				class="icon-button mobile"
				aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
				aria-expanded={isMenuOpen}
				aria-controls="mobile-menu"
				onclick={() => (isMenuOpen = !isMenuOpen)}
			>
				<svg
					width="24"
					height="24"
					viewBox="0 0 24 24"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					aria-hidden="true"
					><path d={isMenuOpen ? 'M5 5l14 14M5 19 19 5' : 'M2 6h20M2 12h20M2 18h20'} /></svg
				>
			</button>
		</div>
	</div>
	<nav id="mobile-menu" class="mobile" aria-label="Mobile" hidden={!isMenuOpen}>
		{@render navigation()}
	</nav>
</header>

<main>
	{@render children()}
</main>

<footer class="site">
	<div class="wrap">
		<div class="columns">
			<div class="identity">
				{@render brand()}
				<p>A non-custodial mobile wallet for Voi and Algorand.</p>
				<div class="social">
					<a href="https://github.com/xarmian/voi_wallet">GitHub ↗</a>
					<a href="https://discord.gg/vnFbrJrHeW">Discord ↗</a>
					<a href="https://twitter.com/Voi_Wallet">X ↗</a>
				</div>
			</div>
			<div>
				<h2>Wallet</h2>
				<a href="/about">About</a>
				<a href="/#networks">Networks</a>
				<a href="/qr">QR code generator</a>
				<a href="/#download">Download</a>
			</div>
			<div>
				<h2><a href="/support">Support</a></h2>
				{#each guides.Accounts as guide (guide.href)}
					<a href={guide.href}>{guide.title}</a>
				{/each}
			</div>
			<div>
				<h2>Signing</h2>
				{#each guides.Signing as guide (guide.href)}
					<a href={guide.href}>{guide.title}</a>
				{/each}
			</div>
			<div>
				<h2>Legal</h2>
				<a href="/privacy-policy">Privacy Policy</a>
				<a href="/terms-of-service">Terms of Service</a>
			</div>
		</div>
		<p class="copyright">© {new Date().getFullYear()} Voi Wallet for Voi and Algorand</p>
	</div>
</footer>

<style>
	header {
		position: relative;
		z-index: 2;
		border-bottom: 1px solid var(--line);
	}
	.home {
		border: 0;
	}
	.bar,
	.brand,
	.actions,
	.desktop,
	.download,
	.social {
		display: flex;
		align-items: center;
	}
	.bar {
		height: var(--header);
		justify-content: space-between;
	}
	.brand {
		width: fit-content;
		gap: 0.55rem;
		color: var(--ink);
		font-size: 1.55rem;
		letter-spacing: -0.055em;
		font-weight: 700;
	}
	.brand span {
		width: 39px;
		height: 44px;
		overflow: hidden;
		position: relative;
	}
	.brand img {
		width: 202%;
		max-width: none;
		position: absolute;
		top: -42%;
		left: -52%;
	}
	.desktop {
		gap: clamp(1.6rem, 3.2vw, 3.25rem);
	}
	nav a {
		font-size: 0.98rem;
		font-weight: 600;
		padding-block: 0.5rem;
	}
	nav a[aria-current] {
		text-decoration: underline;
		text-underline-offset: 9px;
		text-decoration-color: var(--accent);
		text-decoration-thickness: 2px;
	}
	.actions {
		gap: 1.1rem;
	}
	.actions .download {
		background: #254ace;
		color: white;
		padding: 0.75rem 1.3rem;
		border-radius: 2rem;
		font-size: 0.94rem;
		font-weight: 600;
		gap: 0.6rem;
	}
	.actions .download:hover {
		background: #1738af;
		color: white;
	}
	.mobile {
		display: none;
	}
	footer {
		border-top: 1px solid var(--line);
		font-size: 0.94rem;
		background: var(--surface);
	}
	.columns {
		display: grid;
		grid-template-columns: 2fr 1fr 1.25fr 1.25fr 1fr;
		gap: 2rem;
		color: var(--copy);
		padding-block: 4rem;
	}
	.identity p {
		margin: 1rem 0;
		max-width: 16rem;
	}
	.social {
		gap: 1rem;
		color: var(--ink);
		font-weight: 600;
	}
	.columns h2 {
		color: var(--ink);
		font-size: 1rem;
		letter-spacing: -0.02em;
		margin: 0.75rem 0 1.25rem;
	}
	.columns div:not(.identity) > a {
		display: block;
		width: fit-content;
		padding-block: 0.35rem;
	}
	.copyright {
		border-top: 1px solid var(--line);
		padding: 1.5rem 0;
		font-size: 0.875rem;
	}
	@media (max-width: 1000px) {
		.columns {
			grid-template-columns: repeat(4, 1fr);
		}
		.identity {
			grid-column: 1/-1;
		}
	}
	@media (max-width: 860px) {
		.desktop {
			display: none;
		}
		.mobile:not([hidden]) {
			display: flex;
		}
		#mobile-menu {
			position: absolute;
			top: 100%;
			width: 100%;
			flex-direction: column;
			background: var(--surface);
			padding: 12px 24px 22px;
			box-shadow: 0 18px 28px #0b154623;
		}
		.mobile a {
			padding-block: 0.8rem;
		}
		.brand {
			font-size: 1.2rem;
			gap: 0.35rem;
		}
		.brand span {
			width: 31px;
			height: 35px;
		}
		.actions {
			gap: 0.2rem;
		}
		.actions .download {
			font-size: 0.82rem;
			padding: 0.62rem 0.9rem;
		}
		.download svg {
			display: none;
		}
		.columns {
			grid-template-columns: repeat(2, 1fr);
			gap: 1rem;
			padding-block: 2.5rem;
		}
	}
</style>
