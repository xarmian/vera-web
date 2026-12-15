<script lang="ts">
	import Coast from '$lib/components/Coast.svelte';
	import { guides } from '$lib/guides';

	const title = 'Support | Voi Wallet';
	const description =
		'Find help with accounts, recovery phrases, Ledger, rekeying, and air-gapped signing in Voi Wallet for Voi and Algorand.';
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
			<p class="eyebrow">Voi Wallet support</p>
			<h1>Wallet guides</h1>
			<p>Set up, recover, and manage your accounts on Voi and Algorand.</p>
		</div>
	</div>
	<div class="wrap topics">
		{#each Object.entries(guides) as [group, topics] (group)}
			<section>
				<h2>{group}</h2>
				{#each topics as guide (guide.href)}
					<a href={guide.href}>
						<div>
							<h3>{guide.title}</h3>
							<p>{guide.description}</p>
						</div>
						<span aria-hidden="true">→</span>
					</a>
				{/each}
			</section>
		{/each}
	</div>
	<section class="help">
		<h2>Need more help?</h2>
		<p>
			Ask the community on <a class="text-link" href="https://discord.gg/vnFbrJrHeW">Discord</a> or
			report an issue on
			<a class="text-link" href="https://github.com/xarmian/voi_wallet">GitHub</a>.
		</p>
	</section>
</div>

<style>
	.topics {
		max-width: 1100px;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: clamp(2rem, 7vw, 6rem);
		margin-block: clamp(3rem, 5vw, 5rem);
	}
	.topics a {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 1.5rem 0;
		border-bottom: 1px solid var(--line);
	}
	h3 {
		font-size: 1.3rem;
		letter-spacing: -0.025em;
		margin-bottom: 0.4rem;
	}
	span {
		font-size: 1.6rem;
		color: var(--accent);
		transition: transform 0.2s;
	}
	a:hover span {
		transform: translateX(4px);
	}
	.help {
		background: var(--wash);
		padding: 3rem 1.25rem;
		text-align: center;
	}
	.help p {
		margin-top: 0.8rem;
	}
	@media (max-width: 735px) {
		.topics {
			grid-template-columns: auto;
		}
	}
</style>
