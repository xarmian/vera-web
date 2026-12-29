<script>
	// Any component-specific logic would go here
	const title = 'Recovery Phrase Information - Voi Wallet Support';
	const description = 'Learn how to secure and manage your recovery phrase in Voi Wallet.';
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
				Understanding Your Recovery Phrase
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
								<strong class="dark:text-primary-300">Important:</strong> If you lose your device or
								reinstall the app, you'll need your recovery phrase, or an encrypted backup and its password,
								to restore your account. Keep them safe.
							</p>
						</div>
					</div>
				</div>

				<h2>What is a Recovery Phrase?</h2>
				<p>
					A recovery phrase is a 25-word backup of one account. It's also called a seed phrase or
					mnemonic.
				</p>

				<h2 id="which-accounts">Which Accounts Does a Phrase Restore?</h2>
				<p>
					Each account you create in Voi Wallet gets its own recovery phrase. It doesn't restore
					your other accounts, so back up each one separately.
				</p>
				<p>
					There is one exception: the same phrase can also control a post-quantum account, such as
					when you upgrade an existing account. On import, Voi Wallet checks for both accounts and
					adds the ones in use or asks which to add.
				</p>
				<p>
					Ledger accounts have no phrase in Voi Wallet (use your Ledger device's own phrase to
					restore them), and watch accounts have no phrase.
				</p>

				<h2>Why is Your Recovery Phrase Important?</h2>
				<p>Your recovery phrase restores access to your account if:</p>
				<ul>
					<li>You lose your mobile device</li>
					<li>Your device gets damaged</li>
					<li>You need to reinstall the Voi Wallet app</li>
					<li>You want to access your account on another device</li>
				</ul>
				<p>
					If you rekeyed an account, its own phrase isn't enough to use it. You also need the
					account that signs for it now.
				</p>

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
								<strong class="dark:text-red-300">Warning:</strong> If you lose your device, your recovery
								phrase, and any encrypted backup of the account, you'll permanently lose access to that
								account and its funds.
							</p>
						</div>
					</div>
				</div>

				<h2 id="encrypted-backup">Restoring From an Encrypted Backup</h2>
				<p>
					In Settings, <strong class="dark:text-white">Backup Wallet</strong> saves an encrypted file
					with the keys of the accounts in your wallet at that time. To restore them, you need the file
					and the password you chose for it.
				</p>
				<p>
					On a new phone, tap <strong class="dark:text-white">or restore from backup</strong> on the
					welcome screen. If you already use Voi Wallet there, open
					<strong class="dark:text-white">Settings</strong>
					and tap <strong class="dark:text-white">Restore from Backup</strong>.
				</p>
				<p>
					Accounts you add later aren't in an older backup file. Ledger and air-gapped accounts come
					back without keys, because their keys stay on the Ledger or signer. Still keep each
					recovery phrase: a backup is no use without its password.
				</p>

				<h2>How to Secure Your Recovery Phrase</h2>
				<p>Follow these best practices to keep your recovery phrase secure:</p>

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
								Write down your phrase on paper and store it in a secure location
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
								Take a screenshot or photo of your phrase
							</li>
							<li class="flex items-start">
								<span class="mr-2 text-red-500 dark:text-red-400">✗</span>
								Store your phrase in a digital document or cloud storage
							</li>
							<li class="flex items-start">
								<span class="mr-2 text-red-500 dark:text-red-400">✗</span>
								Share your phrase with anyone, including Voi support
							</li>
							<li class="flex items-start">
								<span class="mr-2 text-red-500 dark:text-red-400">✗</span>
								Enter your phrase on any website or untrusted application
							</li>
						</ul>
					</div>
				</div>

				<h2>Viewing Your Recovery Phrase in Voi Wallet</h2>
				<ol>
					<li>Switch to the account whose recovery phrase you want to see.</li>
					<li>Open <strong class="dark:text-white">Settings</strong>.</li>
					<li>
						Under <strong class="dark:text-white">Security</strong>, tap
						<strong class="dark:text-white">Show Recovery Phrase</strong>
						(called <strong class="dark:text-white">Recovery Phrase</strong> in newer versions).
					</li>
					<li>Unlock the app with your PIN, passphrase, or biometrics.</li>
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
								<strong class="dark:text-primary-300">Tip:</strong> Only view your recovery phrase in
								a private location where no one can see your screen, and ensure no cameras or recording
								devices are present.
							</p>
						</div>
					</div>
				</div>

				<h2>Further Questions</h2>
				<p>
					If you have additional questions about your recovery phrase or need further assistance,
					please visit our <a
						href="/support"
						class="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
						>Support Center</a
					>
					or join our
					<a
						href="https://discord.gg/vnFbrJrHeW"
						class="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
						>Discord community</a
					>.
				</p>
			</div>
		</div>
	</div>
</div>
