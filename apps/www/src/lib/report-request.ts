import { REPORT_ENDPOINT } from "@/lib/report";
import { reportSource } from "@/lib/report-source";

/*
 * What the free report's steps send, and what the API says back. A report is
 * asked for in two calls: the first checks the request and emails a six-digit
 * code to the address, the second takes the code back and asks for the report.
 * The checks here are the API's own rules, run in the browser first: the API
 * takes only a few requests an hour from one address, so a slip in a field
 * should not spend one. They never refuse what the API would take.
 */

const EMAIL = /^[^@\s]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
const HOST = /^(?=.{3,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;
const PERSON_NAME = /^\p{L}[\p{L}\p{M} '’-]*$/u;

export type ReportField = "website" | "email" | "firstName" | "lastName";
export type ReportProblems = Partial<Record<ReportField, string>>;

const PROBLEMS: Record<ReportField, string> = {
	website: "Enter a website, such as example.com.",
	email: "Enter your email address, such as jane@example.com.",
	firstName: "Enter your first name, in letters only.",
	lastName: "Enter your last name.",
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

export function firstNameProblem(name: string): string | undefined {
	return name.length > 0 && name.length <= 60 && PERSON_NAME.test(name) ? undefined : PROBLEMS.firstName;
}

export function lastNameProblem(name: string): string | undefined {
	return name.length > 0 && name.length <= 60 ? undefined : PROBLEMS.lastName;
}

/** Who is asking: a brand for itself, or an agency for itself or for a client. */
export type Audience = "brand" | "agency" | "agency-client";

/* Kept with the request as what the person is, in the request's own words. */
const AUDIENCE_NOTE: Record<Audience, string> = {
	brand: "Brand",
	agency: "Agency, for itself",
	"agency-client": "Agency, for a client",
};

export interface ReportAsk {
	website: string;
	email: string;
	firstName: string;
	lastName: string;
	audience: Audience;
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

/** What sending the details can come to: a code on its way, a field to put right, or a refusal to explain. */
export type CodeOutcome =
	| { kind: "sent"; token: string }
	| { kind: "fields"; problems: ReportProblems }
	| { kind: "refused"; code: RefusalCode };

/** What sending the code back can come to: the report asked for, a code that did not fit, or a refusal. */
export type VerifyOutcome =
	| { kind: "accepted"; code: AcceptedCode; site?: string; id?: string }
	| { kind: "code"; problem: "wrong" | "expired" | "spent" }
	| { kind: "fields"; problems: ReportProblems }
	| { kind: "refused"; code: RefusalCode };

const text = (value: unknown) => (typeof value === "string" && value ? value : undefined);
const REFUSALS: RefusalCode[] = ["bot_check", "rate_limited", "unavailable", "forbidden"];

/** The fields an "invalid" answer names. */
function refusedFields(
	fields: unknown,
): { kind: "fields"; problems: ReportProblems } | { kind: "refused"; code: "invalid" } {
	const named = fields && typeof fields === "object" ? Object.keys(fields) : [];
	const problems: ReportProblems = {};
	for (const field of ["website", "email", "firstName", "lastName"] as const) {
		if (named.includes(field)) problems[field] = PROBLEMS[field];
	}
	return Object.keys(problems).length > 0 ? { kind: "fields", problems } : { kind: "refused", code: "invalid" };
}

/* The API checks the website opens and asks Cloudflare about the bot check before it answers, each for up to eight seconds. */
const LONGEST_WAIT_MS = 60_000;

/** One call to the report API. A text/plain body is read as JSON there, and needs no leave asked first. */
async function post(path: string, body: unknown): Promise<Record<string, unknown> | RefusalCode> {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), LONGEST_WAIT_MS);
	try {
		const response = await fetch(`${REPORT_ENDPOINT}${path}`, {
			method: "POST",
			headers: { "Content-Type": "text/plain" },
			body: JSON.stringify(body),
			signal: controller.signal,
		});
		const answer: unknown = await response.json().catch(() => null);
		return answer && typeof answer === "object" ? (answer as Record<string, unknown>) : "error";
	} catch {
		// A request the API refuses for its origin never reaches the page, so it looks the same as no connection.
		return controller.signal.aborted ? "timeout" : "network";
	} finally {
		clearTimeout(timer);
	}
}

function refusal(code: unknown): { kind: "refused"; code: RefusalCode } {
	return { kind: "refused", code: REFUSALS.includes(code as RefusalCode) ? (code as RefusalCode) : "error" };
}

/**
 * Sends the details and has a code emailed to the address. Where the visitor
 * started rides in the steps' own address. The country is the visitor's own
 * when the site could read it: the API asks the AI tools from there, and from
 * the United States when it is left out.
 */
export async function requestCode(
	ask: ReportAsk,
	sent: { botToken?: string; country?: string | null },
): Promise<CodeOutcome> {
	const { page, referral } = reportSource(window.location.search);
	const utm = campaign(window.location.search) ?? referral;
	const answer = await post("/code", {
		website: ask.website,
		email: ask.email,
		firstName: ask.firstName,
		lastName: ask.lastName,
		title: AUDIENCE_NOTE[ask.audience],
		...(sent.country ? { targetCountry: sent.country } : {}),
		// Every step says the report is emailed along with our occasional updates, under a link to the privacy policy.
		consentPrivacy: true,
		consentMarketing: true,
		...(sent.botToken ? { botToken: sent.botToken } : {}),
		page,
		...(utm ? { utm } : {}),
	});
	if (typeof answer === "string") return { kind: "refused", code: answer };
	const token = text(answer.token);
	if (answer.code === "verify" && token) return { kind: "sent", token };
	if (answer.code === "site_unreachable") {
		return { kind: "fields", problems: { website: unreachable(text(answer.domain)) } };
	}
	if (answer.code === "invalid") return refusedFields(answer.fields);
	return refusal(answer.code);
}

/** Sends the code back. With the right one, the report is asked for and its id comes back. */
export async function confirmCode(token: string, code: string): Promise<VerifyOutcome> {
	const answer = await post("/verify", { token, code });
	if (typeof answer === "string") return { kind: "refused", code: answer };
	switch (answer.code) {
		case "queued":
		case "resent":
		case "daily_cap":
			return { kind: "accepted", code: answer.code, site: text(answer.domain), id: text(answer.id) };
		case "code_wrong":
			return { kind: "code", problem: "wrong" };
		case "code_expired":
			return { kind: "code", problem: "expired" };
		case "code_spent":
		case "code_invalid":
			return { kind: "code", problem: "spent" };
		case "site_unreachable":
			return { kind: "fields", problems: { website: unreachable(text(answer.domain)) } };
		case "invalid":
			return refusedFields(answer.fields);
		default:
			return refusal(answer.code);
	}
}
