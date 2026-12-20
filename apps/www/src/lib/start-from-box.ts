import { CLOUD_APP_URL } from "@workspace/config/referrals";

/*
 * An account begins with a website, so every start button leads to the box
 * that asks for one. A click on a link to the app's sign-up page is remembered
 * and the box opens in a window over the page; the box then sends the visitor
 * on to that same address with their website added. A link that already
 * carries a website opens as it is, and so does every link until the page's
 * script runs, or where the browser has no window of this kind to open.
 */
let pending: string | undefined;

/** The sign-up address a start button was heading for, once, for the box to finish. */
export function takePendingStart(): string | undefined {
	const link = pending;
	pending = undefined;
	return link;
}

/** Forgets that address when the window is closed without a website. */
export function dropPendingStart(): void {
	pending = undefined;
}

function plainClick(event: MouseEvent): boolean {
	return !(
		event.defaultPrevented ||
		event.button !== 0 ||
		event.metaKey ||
		event.ctrlKey ||
		event.shiftKey ||
		event.altKey
	);
}

/** Starts listening for start buttons and calls `open` for each; returns what stops it. */
export function leadStartLinksToTheBox(open: () => void): () => void {
	// An older browser cannot open the window, so its start buttons stay plain links to sign-up.
	if (typeof HTMLDialogElement === "undefined" || !("showModal" in HTMLDialogElement.prototype)) return () => {};
	const signUp = `${CLOUD_APP_URL}/sign-up`;
	function onClick(event: MouseEvent) {
		if (!plainClick(event) || !(event.target instanceof Element)) return;
		const link = event.target.closest("a[href]");
		if (!(link instanceof HTMLAnchorElement) || !link.href.startsWith(signUp)) return;
		if (new URL(link.href).searchParams.has("website")) return;
		event.preventDefault();
		pending = link.href;
		open();
	}
	document.addEventListener("click", onClick);
	return () => document.removeEventListener("click", onClick);
}
