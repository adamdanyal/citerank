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
const LINKEDIN_PROFILE = /^(?:https?:\/\/)?(?:[a-z]{2,3}\.|www\.)?linkedin\.com\/in\/([^/?#\s]*)/i;
const LINKEDIN_NAME = /^[^/?#\s:@]{2,100}$/;

export const COMPANY_SIZES = [
	{ value: "1-10", label: "1 to 10 people" },
	{ value: "11-50", label: "11 to 50 people" },
	{ value: "51-200", label: "51 to 200 people" },
	{ value: "201-500", label: "201 to 500 people" },
	{ value: "501-1000", label: "501 to 1,000 people" },
	{ value: "1001-5000", label: "1,001 to 5,000 people" },
	{ value: "5000+", label: "More than 5,000 people" },
];

/** The languages the PDF and its email can be written in, each under its own name. */
export const REPORT_LANGUAGES = [
	{ value: "en", label: "English" },
	{ value: "de", label: "Deutsch" },
	{ value: "es", label: "Español" },
	{ value: "fr", label: "Français" },
	{ value: "it", label: "Italiano" },
	{ value: "nl", label: "Nederlands" },
	{ value: "pt", label: "Português" },
	{ value: "tr", label: "Türkçe" },
];

export const SALE_CURRENCIES = ["USD", "EUR", "GBP", "AUD", "CAD", "CHF", "JPY", "INR", "SGD", "AED", "SEK", "BRL"];

const COUNTRY_CODES =
	"AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW".split(
		" ",
	);

export interface Country {
	code: string;
	name: string;
}

/** Every country, under its English name, in A to Z order. */
export function countryOptions(): Country[] {
	let nameOf = (code: string): string | undefined => code;
	try {
		const names = new Intl.DisplayNames(["en"], { type: "region" });
		nameOf = (code) => names.of(code);
	} catch {
		// A browser without the names lists the codes.
	}
	return COUNTRY_CODES.map((code) => ({ code, name: nameOf(code) ?? code })).sort((a, b) =>
		a.name.localeCompare(b.name, "en"),
	);
}

export type ReportField =
	| "website"
	| "companyName"
	| "companySize"
	| "targetCountry"
	| "firstName"
	| "lastName"
	| "title"
	| "linkedinUrl"
	| "industry"
	| "reportLanguage"
	| "dealValue"
	| "email"
	| "consentPrivacy"
	| "consentOwnSite";
export type ReportProblems = Partial<Record<ReportField, string>>;

const PROBLEMS: Record<ReportField, string> = {
	website: "Enter a website address, such as example.com.",
	companyName: "Enter the company’s name.",
	companySize: "Choose the company’s size.",
	targetCountry: "Choose a country.",
	firstName: "Enter your first name, in letters only.",
	lastName: "Enter your last name.",
	title: "Enter your job title.",
	linkedinUrl: "Enter the end of your LinkedIn profile’s address, after linkedin.com/in/.",
	industry: "Choose an industry from the list, or leave it empty.",
	reportLanguage: "Choose a language from the list.",
	dealValue: "Enter an amount above zero, or leave it empty.",
	email: "Enter your email address, such as jane@example.com.",
	consentPrivacy: "Tick this box so we may make your report.",
	consentOwnSite: "Tick this box to confirm the website is your company’s.",
};

/* An agency asking about a client's website confirms something else in the same box. */
const CLIENT_AGREES = "Tick this box to confirm your client agrees.";

const unreachable = (site?: string) =>
	`We could not open ${site ?? "that website"}. Check the address is right and the website is online.`;

/** Sites where a page is someone's profile. The app holds the same list (its website-address.ts). */
const PROFILE_SITES = new Set([
	"facebook.com",
	"fb.com",
	"instagram.com",
	"linkedin.com",
	"linktr.ee",
	"pinterest.com",
	"reddit.com",
	"snapchat.com",
	"t.me",
	"telegram.me",
	"threads.net",
	"tiktok.com",
	"twitter.com",
	"wa.me",
	"whatsapp.com",
	"x.com",
	"youtube.com",
]);

/** A website as typed ("https://www.Acme.com/about"), as the bare host the report measures ("acme.com"). */
export function websiteHost(website: string): string | null {
	let address = website.trim();
	if (!address || address.includes("@")) return null;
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
	if (PROFILE_SITES.has(host.split(".").slice(-2).join(".")) && url.pathname.length > 1) return null;
	return HOST.test(host) ? host : null;
}

export function websiteProblem(website: string): string | undefined {
	return website.length <= 300 && websiteHost(website) !== null ? undefined : PROBLEMS.website;
}

export function emailProblem(email: string): string | undefined {
	return email.length <= 254 && EMAIL.test(email) ? undefined : PROBLEMS.email;
}

export function consentProblem(
	field: "consentPrivacy" | "consentOwnSite",
	ticked: boolean,
	forClient = false,
): string | undefined {
	if (ticked) return undefined;
	return field === "consentOwnSite" && forClient ? CLIENT_AGREES : PROBLEMS[field];
}

export function firstNameProblem(name: string): string | undefined {
	return name.length > 0 && name.length <= 60 && PERSON_NAME.test(name) ? undefined : PROBLEMS.firstName;
}

export function lastNameProblem(name: string): string | undefined {
	return name.length > 0 && name.length <= 60 ? undefined : PROBLEMS.lastName;
}

export function companyNameProblem(name: string): string | undefined {
	return name.length > 0 && name.length <= 100 ? undefined : PROBLEMS.companyName;
}

export function companySizeProblem(size: string): string | undefined {
	return COMPANY_SIZES.some((option) => option.value === size) ? undefined : PROBLEMS.companySize;
}

export function countryProblem(code: string): string | undefined {
	return COUNTRY_CODES.includes(code) ? undefined : PROBLEMS.targetCountry;
}

export function titleProblem(title: string): string | undefined {
	return title.length > 0 && title.length <= 100 ? undefined : PROBLEMS.title;
}

/** The end of a LinkedIn profile's address: "jane-doe" in linkedin.com/in/jane-doe. A whole link is cut down to it. */
export function linkedinName(typed: string): string {
	const text = typed.trim();
	const profile = LINKEDIN_PROFILE.exec(text);
	return profile ? (profile[1] ?? "") : text;
}

export function linkedinNameProblem(name: string): string | undefined {
	return LINKEDIN_NAME.test(name) ? undefined : PROBLEMS.linkedinUrl;
}

/** The profile's whole address, as the API takes it. */
export const linkedinProfile = (name: string): string => `https://www.linkedin.com/in/${name}`;

/** An amount left empty is no answer, which is allowed. */
export function dealValueProblem(typed: string): string | undefined {
	if (typed === "") return undefined;
	const amount = Number(typed);
	return Number.isFinite(amount) && amount > 0 && amount <= 1_000_000_000 ? undefined : PROBLEMS.dealValue;
}

/** Who is asking: a brand for itself, or an agency for itself or for a client. */
export type Audience = "brand" | "agency" | "agency-client";

/* Kept beside the job title, which is the one place a request can say it. */
const AUDIENCE_NOTE: Record<Audience, string> = {
	brand: "",
	agency: "Agency, for itself",
	"agency-client": "Agency, for a client",
};

export interface ReportAsk {
	website: string;
	companyName: string;
	companySize: string;
	targetCountry: string;
	firstName: string;
	lastName: string;
	title: string;
	linkedinUrl: string;
	/** Empty when no industry is chosen. */
	industry: string;
	/** Empty for English. */
	reportLanguage: string;
	/** The amount as typed; empty when no sale value is given. */
	dealValue: string;
	dealCurrency: string;
	email: string;
	consentMarketing: boolean;
	audience: Audience;
}

/** The job title as kept: an agency's says whose website it asked about. The API takes 100 characters. */
function titleKept({ title, audience }: ReportAsk): string {
	const note = AUDIENCE_NOTE[audience];
	return note ? `${title.slice(0, 97 - note.length)} (${note})` : title;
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
	for (const field of Object.keys(PROBLEMS) as ReportField[]) {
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
 * started rides in the steps' own address. A choice left empty is left out,
 * since the API refuses an empty one.
 */
export async function requestCode(ask: ReportAsk, sent: { botToken?: string }): Promise<CodeOutcome> {
	const { page, referral } = reportSource(window.location.search);
	const utm = campaign(window.location.search) ?? referral;
	const answer = await post("/code", {
		website: ask.website,
		companyName: ask.companyName,
		companySize: ask.companySize,
		targetCountry: ask.targetCountry,
		firstName: ask.firstName,
		lastName: ask.lastName,
		title: titleKept(ask),
		linkedinUrl: ask.linkedinUrl,
		...(ask.industry ? { industry: ask.industry } : {}),
		...(ask.reportLanguage ? { reportLanguage: ask.reportLanguage } : {}),
		...(ask.dealValue
			? { dealValue: { amount: Number(ask.dealValue), currency: ask.dealCurrency || SALE_CURRENCIES[0] } }
			: {}),
		email: ask.email,
		// The last step sends nothing until both of its required boxes are ticked. An agency's client's website is not its own.
		consentPrivacy: true,
		consentOwnSite: ask.audience !== "agency-client",
		consentMarketing: ask.consentMarketing,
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
