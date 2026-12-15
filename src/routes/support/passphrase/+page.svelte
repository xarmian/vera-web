<script>
	// Any component-specific logic would go here
	const title = 'Passphrase Information - Voi Wallet Support';
	const description = 'Learn how to secure and manage your recovery passphrase in Voi Wallet.';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
</svelte:head>

<div class="bg-white py-16 dark:bg-gray-900 sm:py-24">
	<div class="container mx-auto px-4 sm:px-6 lg:px-8">
		<div class="mx-auto max-w-3xl">
			<a
				href="/support"
				class="mb-8 inline-flex items-center text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="1.5"
					stroke="currentColor"
					class="mr-2 h-5 w-5"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
					/>
				</svg>
				Back to Support
			</a>

			<h1 class="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
				Understanding Your Recovery Passphrase
			</h1>

			<div
				class="prose prose-lg prose-headings:dark:text-white mx-auto mt-8 text-gray-500 dark:text-gray-400"
			>
				<div
					class="mb-6 border-l-4 border-primary-400 bg-primary-50 p-4 dark:border-primary-700 dark:bg-primary-900/20"
				>
					<div class="flex">
						<div class="flex-shrink-0">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
								stroke-width="1.5"
								stroke="currentColor"
								class="h-5 w-5 text-primary-600 dark:text-primary-400"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
								/>
							</svg>
						</div>
						<div class="ml-3">
							<p class="text-sm text-primary-700 dark:text-primary-300">
								<strong class="dark:text-primary-300">Important:</strong> Your recovery passphrase is
								the only way to restore access to your wallet if you lose your device or need to reinstall
								the app. Keep it safe and secure.
							</p>
						</div>
					</div>
				</div>

				<h2>What is a Recovery Passphrase?</h2>
				<p>
					A recovery passphrase (sometimes called a seed phrase or mnemonic) is a series of 25 words
					that serves as a backup to your Voi Wallet. These words, generated when you first create
					your wallet, are derived from your private key and follow a specific standard.
				</p>

				<h2>Why is Your Passphrase Important?</h2>
				<p>
					Your recovery passphrase is the <strong class="dark:text-white">only way</strong> to restore
					access to your funds if:
				</p>
				<ul>
					<li>You lose your mobile device</li>
					<li>Your device gets damaged</li>
					<li>You need to reinstall the Voi Wallet app</li>
					<li>You want to access your wallet on another device</li>
				</ul>

				<div
					class="my-6 border-l-4 border-red-400 bg-red-50 p-4 dark:border-red-700 dark:bg-red-900/20"
				>
					<div class="flex">
						<div class="flex-shrink-0">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
								stroke-width="1.5"
								stroke="currentColor"
								class="h-5 w-5 text-red-400 dark:text-red-300"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
								/>
							</svg>
						</div>
						<div class="ml-3">
							<p class="text-sm text-red-700 dark:text-red-300">
								<strong class="dark:text-red-300">Warning:</strong> If you lose your recovery passphrase
								and your device, you will permanently lose access to your wallet and all funds within
								it. There is no way to recover your passphrase if lost.
							</p>
						</div>
					</div>
				</div>

				<h2>How to Secure Your Passphrase</h2>
				<p>Follow these best practices to keep your recovery passphrase secure:</p>

				<div class="my-8 grid grid-cols-1 gap-6 md:grid-cols-2">
					<div
						class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
					>
						<div class="mb-4 flex items-center">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
								stroke-width="1.5"
								stroke="currentColor"
								class="mr-2 h-6 w-6 text-green-500 dark:text-green-400"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
								/>
							</svg>
							<h3 class="m-0 text-lg font-medium text-gray-900 dark:text-white">Do</h3>
						</div>
						<ul class="space-y-2 text-gray-600 dark:text-gray-300">
							<li class="flex items-start">
								<span class="mr-2 text-green-500 dark:text-green-400">✓</span>
								Write down your passphrase on paper and store it in a secure location
							</li>
							<li class="flex items-start">
								<span class="mr-2 text-green-500 dark:text-green-400">✓</span>
								Consider using a metal backup for fire and water resistance
							</li>
							<li class="flex items-start">
								<span class="mr-2 text-green-500 dark:text-green-400">✓</span>
								Store multiple copies in different secure locations
							</li>
							<li class="flex items-start">
								<span class="mr-2 text-green-500 dark:text-green-400">✓</span>
								Double-check each word when writing it down
							</li>
						</ul>
					</div>

					<div
						class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
					>
						<div class="mb-4 flex items-center">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
								stroke-width="1.5"
								stroke="currentColor"
								class="mr-2 h-6 w-6 text-red-500 dark:text-red-400"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
								/>
							</svg>
							<h3 class="m-0 text-lg font-medium text-gray-900 dark:text-white">Don't</h3>
						</div>
						<ul class="space-y-2 text-gray-600 dark:text-gray-300">
							<li class="flex items-start">
								<span class="mr-2 text-red-500 dark:text-red-400">✗</span>
								Take a screenshot or photo of your passphrase
							</li>
							<li class="flex items-start">
								<span class="mr-2 text-red-500 dark:text-red-400">✗</span>
								Store your passphrase in a digital document or cloud storage
							</li>
							<li class="flex items-start">
								<span class="mr-2 text-red-500 dark:text-red-400">✗</span>
								Share your passphrase with anyone, including Voi support
							</li>
							<li class="flex items-start">
								<span class="mr-2 text-red-500 dark:text-red-400">✗</span>
								Enter your passphrase on any website or untrusted application
							</li>
						</ul>
					</div>
				</div>

				<h2>Viewing Your Passphrase in Voi Wallet</h2>
				<p>If you need to view your recovery passphrase within the Voi Wallet app:</p>
				<ol>
					<li>Open the Voi Wallet app</li>
					<li>
						Tap on the <strong class="dark:text-white">Settings</strong> icon in the bottom navigation
					</li>
					<li>Select <strong class="dark:text-white">Security</strong> from the settings menu</li>
					<li>Tap on <strong class="dark:text-white">View Recovery Passphrase</strong></li>
					<li>
						Verify your identity using your device's authentication method (PIN, fingerprint, or
						face recognition)
					</li>
					<li>Your recovery passphrase will be displayed</li>
				</ol>

				<div
					class="my-6 border-l-4 border-primary-400 bg-primary-50 p-4 dark:border-primary-700 dark:bg-primary-900/20"
				>
					<div class="flex">
						<div class="flex-shrink-0">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
								stroke-width="1.5"
								stroke="currentColor"
								class="h-5 w-5 text-primary-600 dark:text-primary-400"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
								/>
							</svg>
						</div>
						<div class="ml-3">
							<p class="text-sm text-primary-700 dark:text-primary-300">
								<strong class="dark:text-primary-300">Tip:</strong> Only view your recovery passphrase
								in a private location where no one can see your screen, and ensure no cameras or recording
								devices are present.
							</p>
						</div>
					</div>
				</div>

				<h2>Further Questions</h2>
				<p>
					If you have additional questions about your recovery passphrase or need further
					assistance, please visit our <a
						href="/support"
						class="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
						>Support Center</a
					>
					or join our
					<a
						href="https://discord.gg/voiapp"
						class="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
						>Discord community</a
					>.
				</p>
			</div>
		</div>
	</div>
</div>
