import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

// On Vercel the adapter uses the build image's Node version. Locally it only
// accepts Node 18, 20 or 22 unless a runtime is given, so name one there.
const adapterOptions = process.env.VERCEL ? {} : { runtime: 'nodejs22.x' };

const config = {
	preprocess: vitePreprocess(),
	kit: { adapter: adapter(adapterOptions) }
};

export default config;
