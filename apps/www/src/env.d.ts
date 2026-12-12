/// <reference types="vite/client" />

interface ImportMetaEnv {
	/** Cloudflare Turnstile's site key, for the bot check on the free report form. */
	readonly VITE_TURNSTILE_SITE_KEY?: string;
	/** The product's API, when a local build should talk to a stand-in. */
	readonly VITE_API_URL?: string;
}

// App version injected by Vite `define` (see vite.config.ts) from this
// package's package.json, which shares the fixed workspace release version.
declare const __APP_VERSION__: string;
