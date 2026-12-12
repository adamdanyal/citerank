/*
 * A free report's figures, as the product's report run makes them and the
 * report API sends them. The page only lays them out and picks its advice from
 * them by fixed rules (./rules.ts), the same rules the report's PDF follows.
 */

export type ReportEngine = "chatgpt-web" | "copilot-web" | "gemini-web" | "google-aio" | "google-aimode";

export type CitedSiteKind =
	| "own"
	| "competitor"
	| "marketplace"
	| "reviews"
	| "guide"
	| "publication"
	| "official"
	| "community"
	| "other";

export type Mark = "named" | "missed" | "none";

export interface ReportCard {
	companyName: string;
	/** The site measured: "acme.com". */
	domain: string;
	country: { code: string; name: string };
	/** The language the questions were asked in, in English: "Dutch". */
	language: string;
	audience?: "buyers" | "readers";
	generatedAt: string;
	questionCount: number;
	products?: { name: string; nameEn: string | null; url: string | null }[];
	/** Each AI tool's answers, and how many of them named the company. */
	engines: { engine: ReportEngine; answers: number; named: number }[];
	/** The AI tools whose answers are the headline. The rest are shown apart. */
	mainEngines?: ReportEngine[];
	competitors: { name: string; answers: number }[];
	marketplaces?: { name: string; answers: number }[];
	otherNames?: { name: string; answers: number }[];
	citedSites: { domain: string; answers: number; own: boolean; kind?: CitedSiteKind | null; competitor?: boolean }[];
	ownCitations: number;
	missedQuestions: {
		text: string;
		textEn: string | null;
		competitors: string[];
		answers?: number;
		product?: number | null;
		volume?: number | null;
	}[];
	missedCount: number;
	questionRows?: {
		text: string;
		textEn: string | null;
		product?: number | null;
		volume?: number | null;
		fit?: "core" | "related";
		named: Partial<Record<ReportEngine, Mark>>;
		instead: string | null;
	}[];
	/** The median Google Ads cost per click over the questions' keywords, in US dollars. */
	cpc: { usd: number; keywords: number } | null;
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

/**
 * The figures, when what the API sent has the parts every section reads. A
 * report that lacks one is not drawn at all, so no section shows half a truth.
 */
export function readReportCard(value: unknown): ReportCard | null {
	if (!isObject(value)) return null;
	const { companyName, domain, country, language, generatedAt, questionCount } = value;
	const lists = [value.engines, value.competitors, value.citedSites, value.missedQuestions];
	if (typeof companyName !== "string" || typeof domain !== "string" || typeof language !== "string") return null;
	if (typeof generatedAt !== "string" || typeof questionCount !== "number") return null;
	if (!isObject(country) || typeof country.code !== "string" || typeof country.name !== "string") return null;
	if (!lists.every(Array.isArray) || (value.engines as unknown[]).length === 0) return null;
	return value as unknown as ReportCard;
}
