// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	// Subset of the Chrome extension messaging API used by the /wc page.
	const chrome:
		| {
				runtime: {
					sendMessage<R>(
						extensionId: string,
						message: unknown,
						callback: (response: R | undefined) => void
					): void;
					lastError?: { message?: string };
				};
		  }
		| { runtime?: undefined }
		| undefined;

	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
