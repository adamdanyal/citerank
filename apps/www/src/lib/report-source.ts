import { REPORT_PATH } from "@/lib/report";

const CAMPAIGN_TAGS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

/** Where a visitor started, as the report's steps carry it in their address. */
export type FlowSource = { from: string; src?: string } & Partial<Record<(typeof CAMPAIGN_TAGS)[number], string>>;

function outsideHost(referrer: string): string | null {
	try {
		const host = new URL(referrer).hostname.replace(/^www\./, "");
		return host && host !== window.location.hostname.replace(/^www\./, "") ? host : null;
	} catch {
		return null;
	}
}

function placeOf(link: Element): string {
	const marked = link.closest("[data-cta]")?.getAttribute("data-cta");
	if (marked) return marked;
	if (link.closest("header")) return "nav";
	if (link.closest("footer")) return "footer";
	return "body";
}

/*
 * The source rides in the report page's address rather than on the visitor's
 * device, so it needs no cookie consent: which page and place was clicked, and
 * the campaign tags or outside site the visit began with.
 */
export function reportHref(link: HTMLAnchorElement): string | null {
	const here = window.location;
	const target = new URL(link.href, here.href);
	if (target.origin !== here.origin || target.pathname !== REPORT_PATH || here.pathname === REPORT_PATH) return null;
	target.searchParams.set("from", `${here.pathname}#${placeOf(link)}`.slice(0, 100));
	if (!CAMPAIGN_TAGS.some((tag) => target.searchParams.has(tag))) {
		const params = new URLSearchParams(here.search);
		for (const tag of CAMPAIGN_TAGS) {
			const value = params.get(tag);
			if (value) target.searchParams.set(tag, value);
		}
		const site = params.get("src") ?? outsideHost(document.referrer);
		if (site && !CAMPAIGN_TAGS.some((tag) => target.searchParams.has(tag))) target.searchParams.set("src", site);
	}
	return target.toString();
}

export function trackReportLinks(): () => void {
	const onClick = (event: MouseEvent) => {
		const link = (event.target as Element | null)?.closest?.("a[href]");
		if (!(link instanceof HTMLAnchorElement)) return;
		const href = reportHref(link);
		if (href) link.href = href;
	};
	document.addEventListener("click", onClick, true);
	document.addEventListener("auxclick", onClick, true);
	return () => {
		document.removeEventListener("click", onClick, true);
		document.removeEventListener("auxclick", onClick, true);
	};
}

/**
 * What the report's steps carry in their address from the box that started
 * them: the page and place of that box, and the campaign tags or outside site
 * the visit began with. The steps then read their source as the report page does.
 */
export function flowSource(place: string): FlowSource {
	const here = window.location;
	const params = new URLSearchParams(here.search);
	const carried: FlowSource = {
		// A box on the report page keeps the page and place that sent the visitor there.
		from: (here.pathname === REPORT_PATH && params.get("from")) || `${here.pathname}#${place}`.slice(0, 100),
	};
	for (const tag of CAMPAIGN_TAGS) {
		const value = params.get(tag);
		if (value) carried[tag] = value.slice(0, 100);
	}
	const site = params.get("src") ?? outsideHost(document.referrer);
	if (site && !CAMPAIGN_TAGS.some((tag) => carried[tag])) carried.src = site.slice(0, 100);
	return carried;
}

/** Where a request came from, as the report page's address and referrer tell it. */
export function reportSource(search: string): { page: string; referral?: { source: string; medium: string } } {
	const params = new URLSearchParams(search);
	const page = params.get("from")?.trim().slice(0, 100) || "direct";
	const site = params.get("src")?.trim() || (typeof document === "undefined" ? null : outsideHost(document.referrer));
	return { page, ...(site ? { referral: { source: site.slice(0, 100), medium: "referral" } } : {}) };
}
