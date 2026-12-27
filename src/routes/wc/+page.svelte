<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { qrCode } from '$lib/qr/code';
	import { readLink } from '$lib/walletconnect/link';

	const EXTENSION_ID = 'cijcldniodackbkgpoklfkohjhbkpnpc';

	type Status =
		| 'checking'
		| 'sending'
		| 'success'
		| 'mobile'
		| 'phone'
		| 'request'
		| 'missing'
		| 'invalid';

	let status = $state<Status>('checking');
	let wcUri = $state('');
	let copyStatus = $state<'idle' | 'copied' | 'failed'>('idle');
	let extensionAsked = $state(false);
	let attempt = 0;
	let extensionTimer: ReturnType<typeof setTimeout>;
	let copyTimer: ReturnType<typeof setTimeout>;

	onMount(() => {
		const link = readLink(page.url.searchParams);
		if (link.kind === 'missing' || link.kind === 'invalid') {
			status = link.kind;
			return;
		}

		wcUri = link.uri;
		const mobile =
			/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) ||
			(navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1);
		if (mobile) {
			status = 'mobile';
			const redirect = setTimeout(openMobileApp, 1500);
			return () => clearTimeout(redirect);
		}

		if (link.kind === 'request') {
			status = 'request';
			return;
		}

		tryConnectToExtension();
		return () => {
			attempt++;
			clearTimeout(extensionTimer);
			clearTimeout(copyTimer);
		};
	});

	function openMobileApp() {
		window.location.href = wcUri;
	}

	function tryConnectToExtension() {
		const current = ++attempt;
		clearTimeout(copyTimer);
		copyStatus = 'idle';

		try {
			const runtime = typeof chrome === 'undefined' ? undefined : chrome?.runtime;
			if (!runtime) {
				status = 'phone';
				return;
			}

			extensionAsked = true;
			status = 'sending';
			// A late acknowledgment still counts until another attempt starts.
			extensionTimer = setTimeout(() => {
				if (current === attempt) status = 'phone';
			}, 3000);
			runtime.sendMessage<{ received?: boolean }>(
				EXTENSION_ID,
				{ type: 'WALLETCONNECT_URI', uri: wcUri },
				(response) => {
					const error = runtime.lastError;
					if (current !== attempt) return;
					clearTimeout(extensionTimer);
					status = !error && response?.received ? 'success' : 'phone';
				}
			);
		} catch {
			clearTimeout(extensionTimer);
			status = 'phone';
		}
	}

	async function copyToClipboard() {
		const current = attempt;
		try {
			await navigator.clipboard.writeText(wcUri);
			if (current !== attempt) return;
			copyStatus = 'copied';
			clearTimeout(copyTimer);
			copyTimer = setTimeout(() => (copyStatus = 'idle'), 2000);
		} catch {
			if (current !== attempt) return;
			clearTimeout(copyTimer);
			copyStatus = 'failed';
		}
	}
</script>

<svelte:head>
	<title>Connect to Voi Wallet</title>
	<meta name="description" content="Connect your dApp to Voi Wallet via WalletConnect" />
</svelte:head>

{#snippet storeLinks()}
	<div class="flex justify-center gap-3 pt-2">
		<a
			href="https://apps.apple.com/us/app/voi-wallet/id6752960399"
			target="_blank"
			rel="noopener noreferrer"
			class="text-sm text-primary-600 hover:underline dark:text-primary-400"
		>
			Get on App Store
		</a>
		<span class="text-gray-300 dark:text-gray-600">|</span>
		<a
			href="https://play.google.com/store/apps/details?id=com.voinetwork.wallet"
			target="_blank"
			rel="noopener noreferrer"
			class="text-sm text-primary-600 hover:underline dark:text-primary-400"
		>
			Get on Google Play
		</a>
	</div>
{/snippet}

<section class="flex min-h-[80vh] items-center justify-center bg-white dark:bg-gray-900">
	<div class="container mx-auto px-4 py-16">
		<div class="mx-auto max-w-md text-center">
			<div class="mb-8">
				<img src="/android-chrome-192x192.png" alt="Voi Wallet" class="mx-auto h-20 w-20" />
			</div>

			{#if status === 'checking'}
				<div class="space-y-4">
					<div
						class="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent"
					></div>
					<h1 class="text-2xl font-bold text-gray-900 dark:text-white">Connecting...</h1>
					<p class="text-gray-500 dark:text-gray-400">Looking for Voi Wallet extension</p>
				</div>
			{:else if status === 'sending'}
				<div class="space-y-4">
					<div
						class="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent"
					></div>
					<h1 class="text-2xl font-bold text-gray-900 dark:text-white">Connecting...</h1>
					<p class="text-gray-500 dark:text-gray-400">Opening Voi Wallet</p>
				</div>
			{:else if status === 'success'}
				<div class="space-y-4">
					<div
						class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30"
					>
						<svg
							class="h-8 w-8 text-green-600 dark:text-green-400"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M5 13l4 4L19 7"
							/>
						</svg>
					</div>
					<h1 class="text-2xl font-bold text-gray-900 dark:text-white">Connection Sent!</h1>
					<p class="text-gray-500 dark:text-gray-400">
						Voi Wallet should open automatically. Please check the wallet to approve the connection.
					</p>
				</div>
			{:else if status === 'mobile'}
				<div class="space-y-6">
					<h1 class="text-2xl font-bold text-gray-900 dark:text-white">Opening Voi Wallet...</h1>
					<p class="text-gray-500 dark:text-gray-400">Redirecting to the Voi Wallet app</p>
					<div
						class="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent"
					></div>

					<div class="space-y-3 pt-4">
						<p class="text-sm text-gray-500 dark:text-gray-400">App didn't open?</p>
						<button
							onclick={openMobileApp}
							class="btn btn-primary w-full rounded-lg px-6 py-3 font-medium dark:text-white"
						>
							Open Voi Wallet
						</button>
						{@render storeLinks()}
					</div>
				</div>
			{:else if status === 'phone'}
				{@const qr = qrCode(wcUri)}
				<div class="space-y-6">
					<div class="space-y-2">
						<h1 class="text-2xl font-bold text-gray-900 dark:text-white">
							Connect with your phone
						</h1>
						<p class="text-gray-500 dark:text-gray-400">
							Scan this code with Voi Wallet to connect.
						</p>
					</div>
					<svg
						class="mx-auto aspect-square h-auto w-full max-w-72 rounded-2xl"
						viewBox={`0 0 ${qr.size} ${qr.size}`}
						shape-rendering="crispEdges"
						role="img"
						aria-label="QR code to connect Voi Wallet"
					>
						<rect width="100%" height="100%" fill="white" />
						<path fill="#101d41" d={qr.path} />
					</svg>
					<ol class="space-y-2 text-left text-gray-700 dark:text-gray-300">
						<li>Open Voi Wallet on your phone.</li>
						<li>On the Home screen, tap the QR code button at the top right.</li>
						<li>Scan this code, then approve the connection.</li>
					</ol>
					<div class="space-y-2">
						<button
							onclick={copyToClipboard}
							class="btn btn-primary w-full rounded-lg px-6 py-3 font-medium dark:text-white"
						>
							<span aria-live="polite">
								{copyStatus === 'copied' ? 'Copied!' : 'Copy connection link'}
							</span>
						</button>
						{#if copyStatus === 'failed'}
							<p role="alert" class="text-sm text-red-600 dark:text-red-400">
								Could not copy the link. Allow clipboard access and try again.
							</p>
						{/if}
						<p class="text-sm text-gray-500 dark:text-gray-400">
							Can't scan it? Copy the link and paste it in the wallet's scanner.
						</p>
					</div>
					<p class="text-sm text-gray-500 dark:text-gray-400">
						Connection codes expire after a few minutes. If this one stops working, go back to the
						dApp and connect again.
					</p>
					<div>
						<p class="mb-0 text-sm text-gray-500 dark:text-gray-400">Don't have Voi Wallet yet?</p>
						{@render storeLinks()}
					</div>
					{#if extensionAsked}
						<p class="text-sm text-gray-500 dark:text-gray-400">
							Using the browser extension?
							<button
								onclick={tryConnectToExtension}
								class="min-h-11 px-1 text-primary-600 shadow-none hover:underline dark:text-primary-400"
							>
								Try again
							</button>
						</p>
					{/if}
				</div>
			{:else}
				<div class="space-y-4">
					<div
						class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800"
					>
						<svg
							class="h-8 w-8 text-gray-400"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
							/>
						</svg>
					</div>
					{#if status === 'missing'}
						<h1 class="text-2xl font-bold text-gray-900 dark:text-white">Nothing to connect yet</h1>
						<p class="text-gray-500 dark:text-gray-400">
							This page connects dApps to Voi Wallet. Open a dApp, choose Voi Wallet there, and it
							brings you back here.
						</p>
						<a
							href="/"
							class="btn btn-primary mt-4 inline-block rounded-lg px-6 py-3 font-medium dark:text-white"
						>
							Go to Homepage
						</a>
					{:else if status === 'invalid'}
						<h1 class="text-2xl font-bold text-gray-900 dark:text-white">This link doesn't work</h1>
						<p class="text-gray-500 dark:text-gray-400">
							It's incomplete or no longer supported. Go back to the dApp and connect again.
						</p>
					{:else}
						<h1 class="text-2xl font-bold text-gray-900 dark:text-white">Check Voi Wallet</h1>
						<p class="text-gray-500 dark:text-gray-400">
							A dApp is waiting for you to review something. Open Voi Wallet on the device you
							connected with.
						</p>
					{/if}
				</div>
			{/if}
		</div>
	</div>
</section>
