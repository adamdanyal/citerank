const TURNSTILE_ORIGIN = "https://challenges.cloudflare.com";

/** The host the bot check loads from and frames, for the Content-Security-Policy. */
export const TURNSTILE_CSP = TURNSTILE_ORIGIN;

export const TURNSTILE_SITE_KEY: string | undefined = import.meta.env.VITE_TURNSTILE_SITE_KEY || undefined;

interface TurnstileOptions {
	sitekey: string;
	callback: (token: string) => void;
	/** Returning true tells Cloudflare the page has dealt with the failure. */
	"error-callback": () => boolean;
	"expired-callback": () => void;
	"timeout-callback": () => void;
	"before-interactive-callback": () => void;
	"after-interactive-callback": () => void;
	appearance: "interaction-only";
	size: "flexible" | "compact";
	theme: "light";
	"response-field": false;
}

export interface Turnstile {
	/** The new widget's id, or nothing when it could not be drawn. */
	render(container: HTMLElement, options: TurnstileOptions): string | null | undefined;
	reset(widget: string): void;
	remove(widget: string): void;
}

declare global {
	interface Window {
		turnstile?: Turnstile;
	}
}

let loading: Promise<Turnstile> | undefined;

/** Fetches Cloudflare's script on the first call, so a visitor who never uses the form never downloads it. A fetch that fails is tried again on the next call. */
export function loadTurnstile(): Promise<Turnstile> {
	loading ??= new Promise<Turnstile>((resolve, reject) => {
		const script = document.createElement("script");
		// render=explicit: the script draws nothing until the form asks it to.
		script.src = `${TURNSTILE_ORIGIN}/turnstile/v0/api.js?render=explicit`;
		script.async = true;
		const fail = () => {
			script.remove();
			loading = undefined;
			reject(new Error("The bot check did not load"));
		};
		script.onload = () => {
			if (window.turnstile) resolve(window.turnstile);
			else fail();
		};
		script.onerror = fail;
		document.head.appendChild(script);
	});
	return loading;
}
