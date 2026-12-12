import { REPORT_ENDPOINT } from "@/lib/report";
import { requestSource } from "@/lib/report-source";

/*
 * What the free report's box sends, and what the API says back. The two checks
 * here are the API's own rules, run in the browser first: the API takes only a
 * few requests an hour from one address, so a slip in a field should not spend
 * one. They never refuse what the API would take.
 */

const EMAIL = /^[^@\s]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
const HOST = /^(?=.{3,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;

export type ReportField = "website" | "email";
export type ReportProblems = Partial<Record<ReportField, string>>;

const PROBLEMS: Record<ReportField, string> = {
	website: "Enter your website, such as example.com.",
	email: "Enter your email address, such as you@example.com.",
};

const unreachable = (site?: string) =>
	`We could not open ${site ?? "that website"}. Check the address is right and the website is online.`;

/** A website as typed ("https://www.Acme.com/about"), as the bare host the report measures ("acme.com"). */
export function websiteHost(website: string): string | null {
	let address = website.trim();
	if (!address) return null;
	if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(address)) address = `https://${address}`;
	let url: URL;
	try {
		url = new URL(address);
	} catch {
		return null;
	}
	if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) return null;
	const host = url.hostname
		.toLowerCase()
		.replace(/\.$/, "")
		.replace(/^www\./, "");
	return HOST.test(host) ? host : null;
}

export function websiteProblem(website: string): string | undefined {
	return website.length <= 300 && websiteHost(website) !== null ? undefined : PROBLEMS.website;
}

export function emailProblem(email: string): string | undefined {
	return email.length <= 254 && EMAIL.test(email) ? undefined : PROBLEMS.email;
}

export interface ReportAsk {
	website: string;
	email: string;
	/** The visitor ticked the box for our own updates. */
	updates: boolean;
}

const CAMPAIGN_TAGS = ["source", "medium", "campaign", "term", "content"];

/** The campaign tags on the page's own address, which say where the visitor came from. The API takes 100 characters of each. */
function campaign(search: string): Record<string, string> | undefined {
	const params = new URLSearchParams(search);
	const tags = CAMPAIGN_TAGS.flatMap((tag) => {
		const value = params.get(`utm_${tag}`)?.trim().slice(0, 100);
		return value ? [[tag, value]] : [];
	});
	return tags.length > 0 ? Object.fromEntries(tags) : undefined;
}

/**
 * The request body. `place` names the box that sent it ("hero"), and the
 * country is the visitor's own when the site could read it: the API asks the
 * AI tools from there, and from the United States when it is left out.
 */
export function reportRequest(ask: ReportAsk, sent: { botToken?: string; country?: string | null; place: string }) {
	const { page, referral } = requestSource(sent.place);
	const utm = campaign(window.location.search) ?? referral;
	return {
		website: ask.website,
		email: ask.email,
		...(sent.country ? { targetCountry: sent.country } : {}),
		// The visitor sent the box with the line about their email and the privacy policy under it.
		consentPrivacy: true,
		consentMarketing: ask.updates,
		...(sent.botToken ? { botToken: sent.botToken } : {}),
		page,
		...(utm ? { utm } : {}),
	};
}

export type AcceptedCode = "queued" | "resent" | "daily_cap";
export type RefusalCode =
	| "invalid"
	| "bot_check"
	| "rate_limited"
	| "unavailable"
	| "forbidden"
	| "error"
	| "network"
	| "timeout";

export type ReportOutcome =
	| { kind: "accepted"; code: AcceptedCode; site?: string; id?: string }
	| { kind: "fields"; problems: ReportProblems }
	| { kind: "refused"; code: RefusalCode };

/** The fields an "invalid" answer names. */
function refusedFields(fields: unknown): ReportOutcome {
	const named = fields && typeof fields === "object" ? Object.keys(fields) : [];
	const problems: ReportProblems = {};
	for (const field of ["website", "email"] as const) {
		if (named.includes(field)) problems[field] = PROBLEMS[field];
	}
	return Object.keys(problems).length > 0 ? { kind: "fields", problems } : { kind: "refused", code: "invalid" };
}

const text = (value: unknown) => (typeof value === "string" && value ? value : undefined);

/** The API's answer, by its code: a report on its way, a field to put right, or a refusal to explain. */
function readAnswer(answer: unknown): ReportOutcome {
	const { code, domain, id, fields } = (answer && typeof answer === "object" ? answer : {}) as Record<string, unknown>;
	const site = text(domain);
	switch (code) {
		case "queued":
		case "resent":
		case "daily_cap":
			return { kind: "accepted", code, site, id: text(id) };
		case "site_unreachable":
			return { kind: "fields", problems: { website: unreachable(site) } };
		case "invalid":
			return refusedFields(fields);
		case "bot_check":
		case "rate_limited":
		case "unavailable":
		case "forbidden":
			return { kind: "refused", code };
		default:
			return { kind: "refused", code: "error" };
	}
}

/* The API checks the website opens and asks Cloudflare about the bot check before it answers, each for up to eight seconds. */
const LONGEST_WAIT_MS = 60_000;

export async function sendReportRequest(body: ReturnType<typeof reportRequest>): Promise<ReportOutcome> {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), LONGEST_WAIT_MS);
	try {
		const response = await fetch(REPORT_ENDPOINT, {
			method: "POST",
			// The API reads a text/plain body as JSON. Sent as application/json, the browser would first ask the API's leave in a request of its own.
			headers: { "Content-Type": "text/plain" },
			body: JSON.stringify(body),
			signal: controller.signal,
		});
		return readAnswer(await response.json().catch(() => null));
	} catch {
		// A request the API refuses for its origin never reaches the page, so it looks the same as no connection.
		return { kind: "refused", code: controller.signal.aborted ? "timeout" : "network" };
	} finally {
		clearTimeout(timer);
	}
}
