<script>
	// Any component-specific logic would go here
	const title = 'How to Rekey an Account - Voi Wallet Support';
	const description =
		'Learn how to rekey an account in Voi Wallet to enhance the security of your assets on the Voi Network.';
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
				How to Rekey an Account with Voi Wallet
			</h1>

			<div
				class="prose prose-lg prose-headings:dark:text-white mx-auto mt-8 text-gray-500 dark:text-gray-400"
			>
				<h2>Understanding Rekeying</h2>

				<p>
					Rekeying is a unique feature of AVM (Algorand Virtual Machine) Networks, such as Voi,
					which allows you to assign a new private key to an account without transferring or
					removing your assets. This powerful security feature lets you change the authorization for
					an account while maintaining its address and contents.
				</p>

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
								class="h-5 w-5 text-primary-600"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
								/>
							</svg>
						</div>
						<div class="ml-3">
							<p class="mb-1 text-sm text-primary-700">
								<strong>Key Points:</strong>
							</p>
							<ul class="mb-0 mt-0 text-sm text-primary-700">
								<li>Rekeying enhances the security of your assets on the Voi Network</li>
								<li>
									You can use rekeying to assign a new private key to an account that you believe
									has been compromised
								</li>
								<li>
									To use the rekeying feature, you must have both the account you want to rekey and
									the new account added to your wallet
								</li>
								<li>
									After rekeying, make sure to keep both the rekeyed (from) account and the rekey
									(to) account in your wallet
								</li>
							</ul>
						</div>
					</div>
				</div>

				<div
					class="my-6 border-l-4 border-amber-400 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-900/20"
				>
					<div class="flex">
						<div class="flex-shrink-0">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
								stroke-width="1.5"
								stroke="currentColor"
								class="h-5 w-5 text-amber-600 dark:text-amber-400"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
								/>
							</svg>
						</div>
						<div class="ml-3">
							<p class="text-sm text-amber-700 dark:text-amber-300">
								<strong class="dark:text-amber-300">Note:</strong> You can also move your assets directly
								to a new, secure account if you don't want to rekey. Rekeying is especially recommended
								if you have a large number of assets or if you have locked assets (for example, in staking).
							</p>
						</div>
					</div>
				</div>

				<h2>How to Rekey to a Standard Account</h2>

				<p>
					A rekey applies only to your current network, Voi or Algorand. The same address on the
					other network keeps its own key until you rekey it there too. Check or change your network
					in <strong>Settings → Current Network</strong>.
				</p>

				<p>You can't rekey a post-quantum account yet.</p>

				<ol>
					<li>
						<p><strong>Make sure the new signing account is in your wallet.</strong></p>
						<ul>
							<li>Choose another account already in your wallet.</li>
							<li>Import an existing account with its recovery phrase.</li>
							<li>Create a new account.</li>
						</ul>
					</li>
					<li>
						<p>
							Tap the <strong>account selector</strong> at the top of the Home Screen. Switch to the
							account you want to rekey.
						</p>
					</li>
					<li>
						<p>
							Open <strong>Settings</strong>. Under Account, tap <strong>"Rekey Account"</strong>.
						</p>
					</li>
					<li>
						<p>
							Check the address under "Account to Rekey". Under "Rekey Method", tap
							<strong>"Rekey to Wallet Account"</strong>.
						</p>
					</li>
					<li>
						<p>
							Under <strong>"Select New Signing Account"</strong>, choose the account from step 1.
							Only accounts whose keys are in your wallet appear here. Watch accounts and
							post-quantum accounts aren't listed.
						</p>
					</li>
					<li>
						<p>
							Tap <strong>"Rekey Account"</strong>. In "Confirm Rekey Operation", check both
							addresses.
						</p>
					</li>
					<li>
						<p>
							Tap <strong>"Continue"</strong> and unlock your wallet with your PIN, passphrase, or biometrics.
						</p>
					</li>
				</ol>

				<p>
					Your account is now rekeyed, and all transactions will be signed by the rekeyed-to account
					(the "authorized account").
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
								class="h-5 w-5 text-red-400"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
								/>
							</svg>
						</div>
						<div class="ml-3">
							<p class="text-sm text-red-700">
								<strong>Important Warning:</strong> After rekeying, you must keep the "authorized account"
								(the one you rekeyed to) in your wallet. If you delete this account from your wallet,
								you will not be able to sign transactions for the rekeyed account, even if the rekeyed
								account is still in your wallet.
							</p>
						</div>
					</div>
				</div>

				<h2>How to Rekey to a Ledger Account</h2>

				<ol>
					<li>
						<p><strong>Make sure the Ledger account is in your wallet.</strong></p>
						<p>
							To add it, tap the account selector at the top of the Home Screen. Tap "Add", then
							"Connect Ledger". See how to
							<a href="/support/ledger" class="text-primary-600 hover:text-primary-700"
								>set up your Ledger device</a
							>.
						</p>
					</li>
					<li>
						<p>
							Use the <strong>account selector</strong> at the top of the Home Screen to switch to the
							account you want to rekey.
						</p>
					</li>
					<li>
						<p>
							Open <strong>Settings</strong>. Under Account, tap <strong>"Rekey Account"</strong>.
						</p>
					</li>
					<li>
						<p>
							Check the address under "Account to Rekey". Under "Rekey Method", tap
							<strong>"Rekey to Ledger Device"</strong>.
						</p>
					</li>
					<li>
						<p>If your Ledger isn't connected, tap <strong>"Connect Ledger"</strong>.</p>
						<div
							class="my-3 border-l-4 border-primary-400 bg-primary-50 p-4 dark:border-primary-700 dark:bg-primary-900/20"
						>
							<p class="text-sm text-primary-700">
								<strong>Tip:</strong> Keep your Ledger on and unlocked with the Algorand app open, even
								on Voi. Turn on Bluetooth for a Nano X, Stax, or Flex.
							</p>
						</div>
					</li>
					<li>
						<p>Choose your Ledger account and tap <strong>"Rekey to Ledger"</strong>.</p>
					</li>
					<li>
						<p>
							Check both addresses. Tap <strong>"Continue"</strong> and unlock your wallet with your
							PIN, passphrase, or biometrics.
						</p>
					</li>
				</ol>

				<p>
					The account's current key approves the rekey. You'll only see an approval request on a
					Ledger if a Ledger already controls the account. After the rekey, you'll approve every
					transaction on your Ledger.
				</p>

				<div
					class="my-6 border-l-4 border-amber-400 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-900/20"
				>
					<div class="flex">
						<div class="flex-shrink-0">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
								stroke-width="1.5"
								stroke="currentColor"
								class="h-5 w-5 text-amber-600"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
								/>
							</svg>
						</div>
						<div class="ml-3">
							<p class="text-sm text-amber-700">
								<strong>Security Benefit:</strong> Rekeying to a Ledger device adds an extra layer of
								security, as your private keys remain on the hardware wallet and all transactions must
								be physically approved.
							</p>
						</div>
					</div>
				</div>

				<h2>Undoing a Rekey</h2>

				<p>
					Your wallet needs both the account that signs now and the original account with its own
					key. If the original account is missing, add it the way its key is kept:
				</p>

				<ul>
					<li>
						<strong>Recovery phrase:</strong>
						<a href="/support/recover-account" class="text-primary-600 hover:text-primary-700"
							>import the account</a
						> with its phrase.
					</li>
					<li>
						<strong>Ledger:</strong>
						<a href="/support/ledger" class="text-primary-600 hover:text-primary-700"
							>import the account</a
						> from that Ledger.
					</li>
					<li>
						<strong>Air-gapped signer:</strong>
						<a href="/support/airgap" class="text-primary-600 hover:text-primary-700"
							>pair the account</a
						> with your signer.
					</li>
				</ul>

				<p>
					If the account is in your wallet only as a watch account, or was added by "Search for
					Rekeyed Accounts", delete it from the account list first (tap the trash icon), then add it
					as above. Your assets stay where they are.
				</p>

				<ol>
					<li>
						Tap the account selector at the top of the Home Screen and switch to the rekeyed
						account.
					</li>
					<li>
						Open <strong>Settings</strong>. Under Account, tap <strong>"Rekey Account"</strong>.
					</li>
					<li>
						Tap <strong>"Remove Rekey (Return to Self)"</strong>. This option appears only while the
						account is rekeyed.
					</li>
					<li>
						If you see <strong>"Verify Airgap Signer"</strong>, tap it first and follow the steps on
						both devices. It appears when the original account is on an air-gapped signer.
					</li>
					<li>Tap <strong>"Remove Rekey"</strong>, confirm, and unlock your wallet.</li>
				</ol>

				<p>
					The account that signs now approves the change. If it's a Ledger account, approve the
					change on your Ledger. If it's on an air-gapped signer, sign with your signer.
				</p>

				<p>
					Undoing a rekey gives control back to the account's original key. If you rekeyed because
					someone may have seen its recovery phrase, don't undo it.
				</p>

				<h2>Common Questions</h2>

				<div class="mt-8 space-y-6">
					<div
						class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
					>
						<h3 class="text-lg font-medium text-gray-900">
							What happens to my assets when I rekey?
						</h3>
						<p class="mt-2 text-gray-600">
							Nothing happens to your assets during the rekeying process. Your assets remain in the
							same account with the same address. Only the authorization method (which private key
							can sign transactions) changes.
						</p>
					</div>

					<div
						class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
					>
						<h3 class="text-lg font-medium text-gray-900">
							Can I rekey multiple accounts to the same target account?
						</h3>
						<p class="mt-2 text-gray-600">
							Yes, you can rekey multiple different accounts to the same target account. This allows
							you to manage several accounts using a single private key, which can be particularly
							useful for consolidating authorization to a Ledger device.
						</p>
					</div>

					<div
						class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
					>
						<h3 class="text-lg font-medium text-gray-900">
							Why would I use rekeying instead of just transferring assets?
						</h3>
						<p class="mt-2 text-gray-600">
							Rekeying is beneficial when you want to maintain the same public address but change
							the authorization method. This is particularly useful if your account is already
							linked to various services, has locked assets, or contains many different assets that
							would be cumbersome to transfer individually.
						</p>
					</div>

					<div
						class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
					>
						<h3 class="text-lg font-medium text-gray-900">Is there a fee for rekeying?</h3>
						<p class="mt-2 text-gray-600">
							Yes, rekeying requires a transaction on the Voi Network, so the standard transaction
							fee applies. This fee is typically minimal.
						</p>
					</div>
				</div>

				<h2>Need More Help?</h2>
				<p>
					If you have additional questions about rekeying or need further assistance, please visit
					our <a href="/support" class="text-primary-600 hover:text-primary-700">Support Center</a>
					or join our
					<a href="https://discord.gg/vnFbrJrHeW" class="text-primary-600 hover:text-primary-700"
						>Discord community</a
					>.
				</p>
			</div>
		</div>
	</div>
</div>
