import { REPORT_ENDPOINT } from "@/lib/report";
import { reportSource } from "@/lib/report-source";

/*
 * What the report form sends, and what the API says back. The checks here are
 * the API's own rules, run in the browser first: the API takes only a few
 * requests an hour from one address, so a slip in a field should not spend one.
 * They never refuse what the API would take.
 */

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

/** Every country, under the name the visitor's own browser gives it, in A to Z order. */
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

export interface ReportAnswers {
	firstName: string;
	lastName: string;
	email: string;
	website: string;
	companyName: string;
	title: string;
	linkedinUrl: string;
	companySize: string;
	targetCountry: string;
	industry: string;
	reportLanguage: string;
	/** The amount as typed; empty when no sale value is given. */
	dealValue: string;
	dealCurrency: string;
	consentPrivacy: boolean;
	consentOwnSite: boolean;
	consentMarketing: boolean;
}

/** A field the API can refuse, under the name the API gives it. The form's inputs carry the same names. */
export type ReportField = Exclude<keyof ReportAnswers, "dealCurrency" | "consentMarketing">;

export type ReportProblems = Partial<Record<ReportField, string>>;

/** The fields in the order the form shows them, so the first one with a problem can take the focus. */
export const REPORT_FIELDS: ReportField[] = [
	"firstName",
	"lastName",
	"email",
	"website",
	"companyName",
	"title",
	"linkedinUrl",
	"companySize",
	"targetCountry",
	"industry",
	"reportLanguage",
	"dealValue",
	"consentPrivacy",
	"consentOwnSite",
];

const PROBLEMS: Record<ReportField, string> = {
	firstName: "Enter your first name, in letters only.",
	lastName: "Enter your last name.",
	email: "Enter your work email address.",
	website: "Enter your company’s website, such as example.com.",
	companyName: "Enter your company’s name.",
	title: "Enter your job title.",
	linkedinUrl: "Paste the link to your LinkedIn profile. It starts with linkedin.com/in/.",
	companySize: "Choose your company’s size.",
	targetCountry: "Choose a country.",
	industry: "Choose an industry from the list, or leave it empty.",
	reportLanguage: "Choose a language from the list.",
	dealValue: "Enter an amount above zero, or leave it empty.",
	consentPrivacy: "Tick this box so we may make your report.",
	consentOwnSite: "Tick this box to confirm the website is your company’s.",
};

const FREE_EMAIL = "Use your work email. Free addresses such as Gmail or Outlook are not accepted.";
const OTHER_COMPANY = "Use your own company’s website. It must be on the same domain as your work email.";
const unreachable = (site?: string) =>
	`We could not open ${site ?? "that website"}. Check the address is right and the website is online.`;

const PERSON_NAME = /^\p{L}[\p{L}\p{M} '’-]*$/u;
const EMAIL = /^[^@\s]+@([a-z0-9.-]+\.[a-z]{2,})$/i;
const HOST = /^(?=.{3,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;
const LINKEDIN_PROFILE = /^(?:https?:\/\/)?(?:[a-z]{2,3}\.|www\.)?linkedin\.com\/in\/([^/?#\s]{2,100})\/?(?:[?#].*)?$/i;
/* The commonest free mail providers, caught before the form is sent. The API holds the full list and has the last word. */
const FREE_MAIL =
	/^(gmail|googlemail|hotmail|outlook|live|msn|yahoo|ymail|aol|proton|protonmail|gmx|yandex)\.(com|net|org|co|[a-z]{2})(\.[a-z]{2})?$|^(icloud|me|mac)\.com$/;

export function emailDomain(email: string): string | null {
	return EMAIL.exec(email.trim())?.[1].toLowerCase() ?? null;
}

export function isFreeMail(email: string): boolean {
	const domain = emailDomain(email);
	return domain !== null && FREE_MAIL.test(domain);
}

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

/** The website is the email's own domain, or one sits inside the other: shop.acme.com and acme.com. */
function ownWebsite({ website, email }: ReportAnswers): boolean {
	const host = websiteHost(website);
	const domain = emailDomain(email)?.replace(/^www\./, "");
	if (!host || !domain) return true;
	return host === domain || host.endsWith(`.${domain}`) || domain.endsWith(`.${host}`);
}

const filled = (value: string, longest: number) => value.length > 0 && value.length <= longest;

function saleAmount(typed: string): boolean {
	const amount = Number(typed);
	return Number.isFinite(amount) && amount > 0 && amount <= 1_000_000_000;
}

/* A field's first failing check names its problem, so the order within a field matters. */
const CHECKS: [field: ReportField, passes: (answers: ReportAnswers) => boolean, problem: string][] = [
	["firstName", (a) => filled(a.firstName, 60) && PERSON_NAME.test(a.firstName), PROBLEMS.firstName],
	["lastName", (a) => filled(a.lastName, 60), PROBLEMS.lastName],
	["email", (a) => a.email.length <= 254 && emailDomain(a.email) !== null, PROBLEMS.email],
	["email", (a) => !isFreeMail(a.email), FREE_EMAIL],
	["website", (a) => a.website.length <= 300 && websiteHost(a.website) !== null, PROBLEMS.website],
	["website", ownWebsite, OTHER_COMPANY],
	["companyName", (a) => filled(a.companyName, 100), PROBLEMS.companyName],
	["title", (a) => filled(a.title, 100), PROBLEMS.title],
	["linkedinUrl", (a) => a.linkedinUrl.length <= 300 && LINKEDIN_PROFILE.test(a.linkedinUrl), PROBLEMS.linkedinUrl],
	["companySize", (a) => COMPANY_SIZES.some((size) => size.value === a.companySize), PROBLEMS.companySize],
	["targetCountry", (a) => COUNTRY_CODES.includes(a.targetCountry), PROBLEMS.targetCountry],
	["dealValue", (a) => a.dealValue === "" || saleAmount(a.dealValue), PROBLEMS.dealValue],
	["consentPrivacy", (a) => a.consentPrivacy, PROBLEMS.consentPrivacy],
	["consentOwnSite", (a) => a.consentOwnSite, PROBLEMS.consentOwnSite],
];

export function checkAnswers(answers: ReportAnswers): ReportProblems {
	const problems: ReportProblems = {};
	for (const [field, passes, problem] of CHECKS) {
		if (!problems[field] && !passes(answers)) problems[field] = problem;
	}
	return problems;
}

export function answersFrom(form: FormData): ReportAnswers {
	const typed = (name: keyof ReportAnswers) => {
		const value = form.get(name);
		return typeof value === "string" ? value.trim() : "";
	};
	return {
		firstName: typed("firstName"),
		lastName: typed("lastName"),
		email: typed("email").toLowerCase(),
		website: typed("website"),
		companyName: typed("companyName"),
		title: typed("title"),
		linkedinUrl: typed("linkedinUrl"),
		companySize: typed("companySize"),
		targetCountry: typed("targetCountry"),
		industry: typed("industry"),
		reportLanguage: typed("reportLanguage"),
		dealValue: typed("dealValue"),
		dealCurrency: typed("dealCurrency"),
		consentPrivacy: form.has("consentPrivacy"),
		consentOwnSite: form.has("consentOwnSite"),
		consentMarketing: form.has("consentMarketing"),
	};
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

/** The request body. A choice left empty is left out, since the API refuses an empty one. */
export function reportRequest(answers: ReportAnswers, sent: { botToken?: string; search: string }) {
	const { page, referral } = reportSource(sent.search);
	const utm = campaign(sent.search) ?? referral;
	return {
		firstName: answers.firstName,
		lastName: answers.lastName,
		title: answers.title,
		email: answers.email,
		linkedinUrl: answers.linkedinUrl,
		companyName: answers.companyName,
		website: answers.website,
		targetCountry: answers.targetCountry,
		companySize: answers.companySize,
		...(answers.industry ? { industry: answers.industry } : {}),
		...(answers.reportLanguage ? { reportLanguage: answers.reportLanguage } : {}),
		...(answers.dealValue
			? { dealValue: { amount: Number(answers.dealValue), currency: answers.dealCurrency || SALE_CURRENCIES[0] } }
			: {}),
		consentPrivacy: answers.consentPrivacy,
		consentOwnSite: answers.consentOwnSite,
		consentMarketing: answers.consentMarketing,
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
	| { kind: "accepted"; code: AcceptedCode; site?: string }
	| { kind: "fields"; problems: ReportProblems }
	| { kind: "refused"; code: RefusalCode };

/** The fields an "invalid" answer names. A website it names beside the email's domain is another company's. */
function refusedFields(fields: unknown, otherCompany: boolean): ReportOutcome {
	const named = fields && typeof fields === "object" ? Object.keys(fields) : [];
	const problems: ReportProblems = {};
	for (const field of REPORT_FIELDS) {
		if (named.includes(field)) problems[field] = field === "website" && otherCompany ? OTHER_COMPANY : PROBLEMS[field];
	}
	return Object.keys(problems).length > 0 ? { kind: "fields", problems } : { kind: "refused", code: "invalid" };
}

/** The API's answer, by its code: a report on its way, fields to put right, or a refusal to explain. */
function readAnswer(answer: unknown): ReportOutcome {
	const { code, domain, fields } = (answer && typeof answer === "object" ? answer : {}) as Record<string, unknown>;
	const site = typeof domain === "string" ? domain : undefined;
	switch (code) {
		case "queued":
		case "resent":
		case "daily_cap":
			return { kind: "accepted", code, site };
		case "free_email":
			return { kind: "fields", problems: { email: FREE_EMAIL } };
		case "site_unreachable":
			return { kind: "fields", problems: { website: unreachable(site) } };
		case "invalid":
			return refusedFields(fields, site !== undefined);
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
