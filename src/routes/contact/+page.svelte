<script lang="ts">
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '@sveltejs/kit';

	const title = 'Contact Us - Voi Wallet';
	const description =
		'Contact the Voi Wallet team for support, feedback, or questions about our non-custodial cryptocurrency wallet.';

	let success = $state(false);
	let errorMessage = $state('');

	const handleSubmit: SubmitFunction = () => {
		return ({ formElement, result }) => {
			success = result.type === 'success';
			if (success) {
				formElement.reset();
				errorMessage = '';
				setTimeout(() => {
					success = false;
				}, 5000);
			} else {
				errorMessage =
					result.type === 'failure' && typeof result.data?.message === 'string'
						? result.data.message
						: 'We couldn’t send your message. Please email support@getvoi.app.';
			}
		};
	};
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
			<h1 class="mb-8 text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
				Contact Us
			</h1>

			<div class="prose prose-lg mx-auto text-gray-600 dark:text-gray-300">
				<p>
					Have questions, feedback, or need support with Voi Wallet? We're here to help. Choose the
					way you'd like to reach us.
				</p>

				<div class="mb-12 mt-10 grid gap-6 sm:grid-cols-2">
					<div class="rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
						<h2 class="text-xl font-semibold text-gray-900 dark:text-white">Community Support</h2>
						<p class="mt-2">Join our active community for the fastest support and updates.</p>
						<div class="mt-4 space-y-2">
							<a
								href="https://discord.gg/vnFbrJrHeW"
								class="flex items-center text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
							>
								<span class="mr-2">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										class="h-5 w-5"
										viewBox="0 0 127.14 96.36"
									>
										<path
											fill="currentColor"
											d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"
										/>
									</svg>
								</span>
								Discord
							</a>
							<a
								href="https://twitter.com/Voi_Wallet"
								class="flex items-center text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
							>
								<span class="mr-2">
									<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 300 271" aria-hidden="true">
										<path
											d="m236 0h46l-101 115 118 156h-92.6l-72.5-94.8-83 94.8h-46l107-123-113-148h94.9l65.5 86.6zm-16.1 244h25.5l-165-218h-27.4z"
										/>
									</svg>
								</span>
								X
							</a>
						</div>
					</div>

					<div class="rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
						<h2 class="text-xl font-semibold text-gray-900 dark:text-white">Email Support</h2>
						<p class="mt-2">Send us an email and we'll get back to you as soon as possible.</p>
						<a
							href="mailto:support@getvoi.app"
							class="mt-4 inline-block text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
						>
							support@getvoi.app
						</a>
					</div>
				</div>

				<h2 class="mb-6 mt-12 text-2xl font-bold text-gray-900 dark:text-white">
					Send us a message
				</h2>

				<form method="POST" action="?/contact" use:enhance={handleSubmit} class="space-y-6">
					<div>
						<label for="name" class="block text-sm font-medium text-gray-700 dark:text-gray-200"
							>Name</label
						>
						<input
							type="text"
							name="name"
							id="name"
							required
							class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-primary-500 dark:border-gray-600"
						/>
					</div>

					<div>
						<label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-200"
							>Email</label
						>
						<input
							type="email"
							name="email"
							id="email"
							required
							class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-primary-500 dark:border-gray-600"
						/>
					</div>

					<div>
						<label for="subject" class="block text-sm font-medium text-gray-700 dark:text-gray-200"
							>Subject</label
						>
						<input
							type="text"
							name="subject"
							id="subject"
							required
							class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-primary-500 dark:border-gray-600"
						/>
					</div>

					<div>
						<label for="message" class="block text-sm font-medium text-gray-700 dark:text-gray-200"
							>Message</label
						>
						<textarea
							name="message"
							id="message"
							rows="5"
							required
							class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-primary-500 dark:border-gray-600"
						></textarea>
					</div>

					<div>
						<button
							type="submit"
							class="flex w-full justify-center rounded-md border border-transparent bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
						>
							Send Message
						</button>
					</div>

					{#if success}
						<div class="border-l-4 border-green-400 bg-green-50 p-4 dark:bg-green-950">
							<div class="flex">
								<div class="flex-shrink-0">
									<svg class="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
										<path
											fill-rule="evenodd"
											d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
											clip-rule="evenodd"
										/>
									</svg>
								</div>
								<div class="ml-3">
									<p class="text-sm text-green-700 dark:text-green-200">
										Your message has been sent successfully. We'll get back to you soon.
									</p>
								</div>
							</div>
						</div>
					{/if}

					{#if errorMessage}
						<div class="border-l-4 border-red-400 bg-red-50 p-4 dark:bg-red-950">
							<div class="flex">
								<div class="flex-shrink-0">
									<svg class="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
										<path
											fill-rule="evenodd"
											d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
											clip-rule="evenodd"
										/>
									</svg>
								</div>
								<div class="ml-3">
									<p class="text-sm text-red-700 dark:text-red-200">
										{errorMessage}
									</p>
								</div>
							</div>
						</div>
					{/if}
				</form>

				<div class="mt-12 border-t border-gray-200 pt-8 dark:border-gray-700">
					<h2 class="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
						Frequently Asked Questions
					</h2>

					<div class="space-y-6">
						<div>
							<h3 class="text-lg font-medium text-gray-900 dark:text-white">
								Is Voi Wallet custodial?
							</h3>
							<p class="mt-2">
								No, Voi Wallet is a non-custodial wallet. This means we never have access to your
								funds or private keys. You maintain complete control over your assets at all times.
							</p>
						</div>

						<div>
							<h3 class="text-lg font-medium text-gray-900 dark:text-white">
								What blockchain networks does Voi Wallet support?
							</h3>
							<p class="mt-2">
								Voi Wallet supports Voi and Algorand. You can use the same address on both networks
								and switch in one tap.
							</p>
						</div>

						<div>
							<h3 class="text-lg font-medium text-gray-900 dark:text-white">
								How do I recover my wallet if I lose my device?
							</h3>
							<p class="mt-2">
								Your wallet can be recovered using your recovery phrase (also known as a seed
								phrase). It's crucial that you back up this phrase securely when you first create
								your wallet.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>
