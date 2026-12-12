import { REPORT_PATH } from "@/lib/report";

const CAMPAIGN_TAGS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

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
 * Where a request sent from the box at `place` came from. On the report page
 * that is the page and place the visitor clicked to get there; anywhere else
 * it is the page the box itself is on.
 */
export function requestSource(place: string): { page: string; referral?: { source: string; medium: string } } {
	const here = window.location;
	if (here.pathname === REPORT_PATH) return reportSource(here.search);
	const site = new URLSearchParams(here.search).get("src")?.trim() || outsideHost(document.referrer);
	return {
		page: `${here.pathname}#${place}`.slice(0, 100),
		...(site ? { referral: { source: site.slice(0, 100), medium: "referral" } } : {}),
	};
}

/** Where a request came from, as the report page's address and referrer tell it. */
export function reportSource(search: string): { page: string; referral?: { source: string; medium: string } } {
	const params = new URLSearchParams(search);
	const page = params.get("from")?.trim().slice(0, 100) || "direct";
	const site = params.get("src")?.trim() || (typeof document === "undefined" ? null : outsideHost(document.referrer));
	return { page, ...(site ? { referral: { source: site.slice(0, 100), medium: "referral" } } : {}) };
}
