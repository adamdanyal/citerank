import { CLOUD_APP_URL } from "@workspace/config/referrals";

/*
 * An account begins with a website, so every start button leads to the box
 * that asks for one. A click on a link to the app's sign-up page takes the
 * visitor to the nearest box on the page and remembers the link; the box then
 * sends them on to that same address with their website added. A page with no
 * box, and a link that already carries a website, open as they are.
 */
let pending: string | undefined;

/** The sign-up address a start button was heading for, once, for the box to finish. */
export function takePendingStart(): string | undefined {
	const link = pending;
	pending = undefined;
	return link;
}

function nearestBox(): HTMLInputElement | undefined {
	const middle = window.innerHeight / 2;
	let nearest: HTMLInputElement | undefined;
	let least = Number.POSITIVE_INFINITY;
	for (const field of document.querySelectorAll<HTMLInputElement>('form input[name="website"]')) {
		const box = field.getBoundingClientRect();
		if (box.width === 0) continue;
		const gap = Math.abs(box.top + box.height / 2 - middle);
		if (gap < least) {
			nearest = field;
			least = gap;
		}
	}
	return nearest;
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

/** Starts listening for start buttons; returns what stops it. */
export function leadStartLinksToTheBox(): () => void {
	const signUp = `${CLOUD_APP_URL}/sign-up`;
	function onClick(event: MouseEvent) {
		if (!plainClick(event) || !(event.target instanceof Element)) return;
		const link = event.target.closest("a[href]");
		if (!(link instanceof HTMLAnchorElement) || !link.href.startsWith(signUp)) return;
		if (new URL(link.href).searchParams.has("website")) return;
		const field = nearestBox();
		if (!field) return;
		event.preventDefault();
		pending = link.href;
		const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		field.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" });
		field.focus({ preventScroll: true });
	}
	document.addEventListener("click", onClick);
	return () => document.removeEventListener("click", onClick);
}
