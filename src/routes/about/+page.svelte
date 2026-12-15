<script lang="ts">
	import Coast from '$lib/components/Coast.svelte';

	const title = 'About Voi Wallet | Voi and Algorand';
	const description =
		'Learn how Voi Wallet keeps you in control of your accounts on Voi and Algorand with on-device keys, flexible signing, and open-source code.';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
</svelte:head>

<div class="site">
	<div class="wash">
		<Coast />
		<div class="wrap intro">
			<p class="eyebrow">About Voi Wallet</p>
			<h1>Built for Voi<br />and Algorand.</h1>
			<p>
				Voi Wallet is a non-custodial wallet for iOS and Android. Your address works on both
				networks, and your keys stay on your device.
			</p>
		</div>
	</div>
	<div class="wrap details">
		<section>
			<h2>One tap to switch</h2>
			<div>
				<p>
					Create a new account or import an existing one with its 25-word recovery phrase. Tap to
					switch between Voi and Algorand, or turn on a combined fiat total to see your holdings
					across both networks.
				</p>
				<a class="text-link" href="/#networks">Compare network features →</a>
			</div>
		</section>
		<section>
			<h2>Control over signing</h2>
			<div>
				<p>
					Connect a Ledger over Bluetooth or sign with an offline device using QR codes. You can
					also rekey an account to another account, a Ledger, or an air-gapped signer.
				</p>
				<p>
					Just want to follow an address? Add a watch account to view its balance and history
					without signing transactions.
				</p>
				<a class="text-link" href="/support">Find a wallet guide →</a>
			</div>
		</section>
		<section>
			<h2>Open source</h2>
			<div>
				<p>
					Voi Wallet is available under the MIT license. You can read the source code, report
					issues, and contribute on GitHub.
				</p>
				<a class="text-link" href="https://github.com/xarmian/voi_wallet">View on GitHub ↗</a>
			</div>
		</section>
	</div>
</div>

<style>
	.details {
		max-width: 1000px;
		margin-block: 2rem 4rem;
	}
	section {
		display: grid;
		grid-template-columns: 2fr 3fr;
		gap: 2rem;
		padding-block: 3rem;
	}
	section + section {
		border-top: 1px solid var(--line);
	}
	section p {
		font-size: 1.125rem;
		margin-bottom: 1rem;
	}
	@media (max-width: 735px) {
		section {
			grid-template-columns: auto;
			gap: 1rem;
			padding-block: 2rem;
		}
	}
</style>
