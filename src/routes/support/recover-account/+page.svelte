<script>
	// Any component-specific logic would go here
	const title = 'Recover Your Account - Voi Wallet Support';
	const description =
		'Learn how to recover or import a Voi account with your recovery passphrase in Voi Wallet.';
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
				Recover or Import an Account with Recovery Passphrase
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
								<strong class="dark:text-primary-300">Before You Begin:</strong> This guide will help
								you recover or import an account using its 25-word recovery passphrase. Please have your
								recovery passphrase ready.
							</p>
						</div>
					</div>
				</div>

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
								<strong class="dark:text-red-300">Warning:</strong> If you don't have a 25-word recovery
								passphrase, you will be unable to recover your account. Voi Wallet is a non-custodial
								wallet and cannot provide assistance if you've lost your passphrase.
							</p>
						</div>
					</div>
				</div>

				<p>If this is not what you're trying to do, you may be looking for:</p>
				<ul>
					<li>
						<a
							href="/support/create-new-account"
							class="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
							>Create a new account</a
						>
					</li>
					<li>
						<a
							href="/support/passphrase"
							class="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
							>Backing up your recovery passphrase</a
						>
					</li>
				</ul>

				<h2>Recover an Account in Voi Mobile</h2>

				<p>If you're using Voi Wallet for the first time, follow these steps:</p>

				<ol>
					<li>
						<p>
							<strong class="dark:text-white">Open the Voi Wallet app</strong> and click "I already have
							an account"
						</p>
					</li>
					<li>
						<p>
							<strong class="dark:text-white">Select "Recover an account"</strong> from the options
						</p>
					</li>
					<li>
						<p>
							<strong class="dark:text-white">Enter your 25-word recovery passphrase</strong> in the
							correct order
						</p>
						<div
							class="my-3 border-l-4 border-primary-400 bg-primary-50 p-4 dark:border-primary-700 dark:bg-primary-900/20"
						>
							<p class="text-sm text-primary-700 dark:text-primary-300">
								<strong class="dark:text-primary-300">Tip:</strong> Alternative input options are available
								in the menu (three dots) if needed.
							</p>
						</div>
					</li>
					<li>
						<p>
							<strong class="dark:text-white">Double-check your entries</strong> for any errors and click
							"Recover"
						</p>
					</li>
					<li>
						<p>
							<strong class="dark:text-white">Name your account</strong> - this name is only visible
							to you and will not appear on the blockchain or to others
						</p>
					</li>
				</ol>

				<p>
					Your account is now ready to use in Voi Wallet. You can find it on your Home Screen, where
					you can fund it or explore the Voi ecosystem.
				</p>

				<p>If you already have accounts in your Voi Wallet and want to add another one:</p>

				<ol>
					<li>
						<p>
							<strong class="dark:text-white">Tap the plus symbol (+)</strong> at the top of your accounts
							list on the Home Screen
						</p>
					</li>
					<li>
						<p>
							<strong class="dark:text-white">Select "Recover an account"</strong> and follow the same
							steps as above
						</p>
					</li>
				</ol>

				<h2>Common Questions</h2>

				<div class="mt-8 space-y-6">
					<div
						class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
					>
						<h3 class="text-lg font-medium text-gray-900 dark:text-white">
							What if I mistyped a word in my recovery passphrase?
						</h3>
						<p class="mt-2 text-gray-600 dark:text-gray-300">
							If you receive an error when trying to recover your account, double-check each word in
							your passphrase. Make sure the words match exactly those from the official word list,
							including spelling.
						</p>
					</div>

					<div
						class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
					>
						<h3 class="text-lg font-medium text-gray-900 dark:text-white">
							Can I recover multiple accounts with one passphrase?
						</h3>
						<p class="mt-2 text-gray-600 dark:text-gray-300">
							Yes, if you created multiple accounts within your original wallet, they can all be
							recovered using the same passphrase. However, you'll need to import each account
							individually.
						</p>
					</div>

					<div
						class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
					>
						<h3 class="text-lg font-medium text-gray-900 dark:text-white">
							Is it safe to enter my recovery passphrase in the app?
						</h3>
						<p class="mt-2 text-gray-600 dark:text-gray-300">
							Yes, Voi Wallet is designed with security in mind. Your passphrase is never sent to
							any server and is only used locally to generate your private keys. However, always
							ensure you're in a private location without anyone watching when entering your
							passphrase.
						</p>
					</div>
				</div>

				<h2>Need More Help?</h2>
				<p>
					If you have additional questions about recovering your account or need further assistance,
					please visit our <a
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
