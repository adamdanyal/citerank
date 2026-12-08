import { PRODUCT_PLANS, TRIAL, usd } from "@/data/product";
import { getMarketingOgImage } from "./og";
import { SOCIAL_URLS } from "./socials";

export const SITE_URL = "https://citerank.com";
export const SITE_NAME = "CiteRank.com";
// Fallback description for pages without their own, and the description on the
// WebSite/Organization/SoftwareApplication entities. Spells out "answer engine
// optimization" because answer engines expand the acronym when they search, and
// carries no pricing so it stays true wherever it is reused.
export const SITE_DESCRIPTION =
	"Answer engine optimization (AEO) platform: track how AI answers mention and cite your brand.";
const SITE_LOGO_URL = `${SITE_URL}/brand/icons/citerank-icon-512.png`;
/* The designed brand card. Networks and our own edge keep the file for hours, so the number goes up with each new picture and they fetch it again. */
export const BRAND_SHARE_IMAGE = "/og-cover.jpg?v=3";

export function canonicalUrl(path: string): string {
	return `${SITE_URL}${path}`;
}

export function ogMeta({
	title,
	description,
	path,
	image,
	imageHeight = 630,
	type = "website",
	label,
}: {
	title: string;
	description: string;
	path: string;
	image?: string;
	/** For an `image` that isn't the generated card's height. */
	imageHeight?: number;
	type?: "website" | "article";
	/** Section shown on the generated share image, e.g. "Blog". Ignored when `image` is given. */
	label?: string;
}) {
	const url = canonicalUrl(path);
	const resolvedImage = image ?? getMarketingOgImage({ title, description, label });
	const absoluteImage = resolvedImage.startsWith("http") ? resolvedImage : canonicalUrl(resolvedImage);

	return [
		{ property: "og:title", content: title },
		{ property: "og:description", content: description },
		{ property: "og:url", content: url },
		{ property: "og:site_name", content: SITE_NAME },
		{ property: "og:type", content: type },
		{ property: "og:locale", content: "en_US" },
		{ property: "og:image", content: absoluteImage },
		{ property: "og:image:width", content: "1200" },
		{ property: "og:image:height", content: String(imageHeight) },
		{ property: "og:image:alt", content: title },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:title", content: title },
		{ name: "twitter:description", content: description },
		{ name: "twitter:image", content: absoluteImage },
	];
}

function jsonLd(data: Record<string, unknown>): {
	type: string;
	children: string;
} {
	return {
		type: "application/ld+json",
		children: JSON.stringify({ "@context": "https://schema.org", ...data }),
	};
}

/* The @id on these two is what every other entity points at, so the graph resolves to one site and one company. */
export function websiteJsonLd() {
	return jsonLd({
		"@type": "WebSite",
		"@id": `${SITE_URL}/#website`,
		name: SITE_NAME,
		url: SITE_URL,
		description: SITE_DESCRIPTION,
		inLanguage: "en",
		publisher: { "@id": `${SITE_URL}/#organization` },
	});
}

export function organizationJsonLd() {
	return jsonLd({
		"@type": "Organization",
		"@id": `${SITE_URL}/#organization`,
		name: SITE_NAME,
		alternateName: ["CiteRank"],
		legalName: "Danx Digital Limited",
		description: SITE_DESCRIPTION,
		url: SITE_URL,
		logo: SITE_LOGO_URL,
		email: "team@citerank.com",
		sameAs: SOCIAL_URLS,
		founder: [
			{ "@type": "Person", name: "Adam Danyal", sameAs: ["https://www.linkedin.com/in/adamdanyal/"] },
			{ "@type": "Person", name: "Julia Danyal", sameAs: ["https://www.linkedin.com/in/juliadanyal/"] },
		],
		address: {
			"@type": "PostalAddress",
			streetAddress: "86-90 Paul Street",
			addressLocality: "London",
			postalCode: "EC2A 4NE",
			addressCountry: "GB",
		},
	});
}

function monthlyOffer(name: string, priceUsd: number, path: string, description: string) {
	return {
		"@type": "Offer",
		name,
		description,
		price: String(priceUsd),
		priceCurrency: "USD",
		priceSpecification: {
			"@type": "UnitPriceSpecification",
			price: String(priceUsd),
			priceCurrency: "USD",
			billingIncrement: 1,
			unitCode: "MON",
		},
		availability: "https://schema.org/InStock",
		url: canonicalUrl(path),
	};
}

export function softwareApplicationJsonLd() {
	const prices = PRODUCT_PLANS.map((plan) => plan.monthlyUsd);
	return jsonLd({
		"@type": "SoftwareApplication",
		name: SITE_NAME,
		alternateName: "CiteRank",
		description: SITE_DESCRIPTION,
		applicationCategory: "BusinessApplication",
		applicationSubCategory: "AI visibility platform",
		operatingSystem: "Web",
		url: SITE_URL,
		image: SITE_LOGO_URL,
		featureList: [
			"Tracks brand mentions in ChatGPT, Gemini, Google AI Overviews, Google AI Mode and Bing AI Mode, with more AI tools as add-ons",
			"Asks every question once a day and keeps every answer in full",
			"Visibility score, share of voice, tone and position against competitors",
			"Citation analysis: which sites and pages each AI tool quotes",
			"A daily list of ranked actions, and AI agents that write and update pages for your site, for you to approve",
			"Unlimited users, an API and an MCP server on every plan",
		],
		offers: {
			"@type": "AggregateOffer",
			lowPrice: String(Math.min(...prices)),
			highPrice: String(Math.max(...prices)),
			priceCurrency: "USD",
			offerCount: PRODUCT_PLANS.length,
			offers: PRODUCT_PLANS.map((plan) =>
				monthlyOffer(
					`${plan.name} plan`,
					plan.monthlyUsd,
					"/pricing",
					`${TRIAL.days}-day free trial with a card, or ${usd(plan.yearlyUsd)} for a year paid at once.`,
				),
			),
		},
		publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
	});
}

/** The About page as an AboutPage whose subject is the company, with each founder as a Person. */
export function aboutPageJsonLd({
	path,
	founders,
}: {
	path: string;
	founders: { name: string; jobTitle: string; image: string; sameAs?: string[] }[];
}) {
	return jsonLd({
		"@type": "AboutPage",
		name: `About ${SITE_NAME}`,
		url: canonicalUrl(path),
		mainEntity: {
			"@type": "Organization",
			name: SITE_NAME,
			legalName: "Danx Digital Limited",
			url: SITE_URL,
			logo: SITE_LOGO_URL,
			founder: founders.map((founder) => ({
				"@type": "Person",
				name: founder.name,
				jobTitle: founder.jobTitle,
				image: canonicalUrl(founder.image),
				worksFor: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
				...(founder.sameAs?.length ? { sameAs: founder.sameAs } : {}),
			})),
		},
	});
}

export function articleJsonLd({ title, description, path }: { title: string; description: string; path: string }) {
	return jsonLd({
		"@type": "TechArticle",
		headline: title,
		description,
		url: canonicalUrl(path),
		publisher: {
			"@type": "Organization",
			name: SITE_NAME,
			url: SITE_URL,
		},
	});
}

export function blogPostingJsonLd({
	title,
	description,
	path,
	datePublished,
	dateModified,
	image,
	author,
}: {
	title: string;
	description: string;
	path: string;
	datePublished: string;
	dateModified?: string;
	/** The post's cover, as a path on this site. */
	image?: string;
	/** A real person. Omit for AI-generated posts — the org is credited. */
	author?: { name: string; jobTitle?: string; image?: string; url?: string };
}) {
	return jsonLd({
		"@type": "BlogPosting",
		headline: title,
		description,
		url: canonicalUrl(path),
		datePublished,
		...(dateModified ? { dateModified } : {}),
		...(image ? { image: canonicalUrl(image) } : {}),
		author: author
			? {
					"@type": "Person",
					name: author.name,
					...(author.jobTitle ? { jobTitle: author.jobTitle } : {}),
					...(author.image ? { image: canonicalUrl(author.image) } : {}),
					...(author.url ? { url: author.url, sameAs: [author.url] } : {}),
					worksFor: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
				}
			: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
		publisher: {
			"@type": "Organization",
			name: SITE_NAME,
			url: SITE_URL,
			logo: { "@type": "ImageObject", url: SITE_LOGO_URL },
		},
	});
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
	return jsonLd({
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			item: canonicalUrl(item.path),
		})),
	});
}

/**
 * FAQPage schema — the question/answer pairs an answer engine is most likely to
 * lift verbatim. Pair it with a visibly rendered FAQ (the <Faq> component, or
 * the blog FAQ block) so the markup and the content stay in sync.
 */
export function faqJsonLd(items: { question: string; answer: string }[]) {
	return jsonLd({
		"@type": "FAQPage",
		mainEntity: items.map((item) => ({
			"@type": "Question",
			name: item.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: item.answer,
			},
		})),
	});
}

/**
 * ItemList schema for roundup/listicle and directory pages. Provide `path` for a
 * site-relative item (canonicalized here) or `url` for an absolute one (e.g. an
 * external vendor); `description` is optional.
 */
export function itemListJsonLd(items: { name: string; path?: string; url?: string; description?: string }[]) {
	return jsonLd({
		"@type": "ItemList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			...(item.path
				? { url: canonicalUrl(item.path) }
				: item.url
					? { url: item.url.startsWith("http") ? item.url : canonicalUrl(item.url) }
					: {}),
			...(item.description ? { description: item.description } : {}),
		})),
	});
}

/** A page that lists other pages, with the day its data last changed. */
export function collectionPageJsonLd({
	title,
	description,
	path,
	dateModified,
}: {
	title: string;
	description: string;
	path: string;
	dateModified: string;
}) {
	return jsonLd({
		"@type": "CollectionPage",
		name: title,
		description,
		url: canonicalUrl(path),
		dateModified,
		isPartOf: { "@id": `${SITE_URL}/#website` },
	});
}

/** The same day as meta tags, for readers of the head that skip structured data. */
export function modifiedTimeMeta(date: string) {
	return [
		{ property: "article:modified_time", content: date },
		{ property: "og:updated_time", content: date },
	];
}

/** CiteRank.com's entry for a comparison ItemList. */
export const ELMO_LISTING = { name: SITE_NAME, url: SITE_URL };

/**
 * ItemList of the software products weighed on a comparison page, each as a
 * SoftwareApplication. Honest structured data for "X vs Y" and "X vs Y vs Z"
 * pages: it names the tools compared so answer engines can parse the matchup,
 * without asserting prices or ratings we don't have for other vendors. Pair it
 * with softwareApplicationJsonLd() so CiteRank.com's prices are stated explicitly.
 */
export function comparisonJsonLd(tools: { name: string; url?: string }[]) {
	return jsonLd({
		"@type": "ItemList",
		itemListElement: tools.map((tool, index) => ({
			"@type": "ListItem",
			position: index + 1,
			item: {
				"@type": "SoftwareApplication",
				name: tool.name,
				applicationCategory: "BusinessApplication",
				...(tool.url ? { url: tool.url } : {}),
			},
		})),
	});
}

/**
 * DefinedTermSet schema for the glossary. Each term is a DefinedTerm; `url` is
 * an optional "see also" target (canonicalized when site-relative).
 */
export function definedTermSetJsonLd({
	name,
	description,
	path,
	terms,
}: {
	name: string;
	description?: string;
	path?: string;
	terms: { term: string; definition: string; url?: string }[];
}) {
	return jsonLd({
		"@type": "DefinedTermSet",
		name,
		...(description ? { description } : {}),
		...(path ? { url: canonicalUrl(path) } : {}),
		hasDefinedTerm: terms.map((t) => ({
			"@type": "DefinedTerm",
			name: t.term,
			description: t.definition,
			...(t.url ? { url: t.url.startsWith("http") ? t.url : canonicalUrl(t.url) } : {}),
		})),
	});
}

/** HowTo schema for step-by-step guides (e.g. tracking a brand in AI search). */
export function howToJsonLd({
	name,
	description,
	steps,
}: {
	name: string;
	description?: string;
	steps: { name: string; text: string }[];
}) {
	return jsonLd({
		"@type": "HowTo",
		name,
		...(description ? { description } : {}),
		step: steps.map((step, index) => ({
			"@type": "HowToStep",
			position: index + 1,
			name: step.name,
			text: step.text,
		})),
	});
}

/*
 * The engines we track, as linked entities.
 *
 * Naming a product in prose tells a crawler nothing about which product it is.
 * A sameAs to the canonical home page resolves the name to a real entity, which
 * is what lets an answer engine connect this page to a question about that
 * engine. Only engines whose canonical URL is unambiguous carry sameAs; the
 * rest are still named, which is better than leaving them out.
 */
const ENGINE_HOMEPAGES: Record<string, string> = {
	chatgpt: "https://chatgpt.com",
	claude: "https://claude.ai",
	gemini: "https://gemini.google.com",
	perplexity: "https://www.perplexity.ai",
	grok: "https://grok.com",
	mistral: "https://mistral.ai",
	deepseek: "https://www.deepseek.com",
	meta: "https://www.meta.ai",
	"google-ai-mode": "https://www.google.com",
	"google-ai-overview": "https://www.google.com",
	"bing-ai-mode": "https://www.bing.com",
};

/** The tracked engines as an ItemList, so "which AI engines does CiteRank.com track" has a machine answer. */
export function trackedEnginesJsonLd(engines: { model: string; label: string }[]) {
	return jsonLd({
		"@type": "ItemList",
		name: `AI answer engines ${SITE_NAME} tracks`,
		description: `The ${engines.length} AI answer engines ${SITE_NAME} checks for brand mentions and citations.`,
		numberOfItems: engines.length,
		itemListElement: engines.map((engine, index) => ({
			"@type": "ListItem",
			position: index + 1,
			item: {
				"@type": "SoftwareApplication",
				name: engine.label,
				applicationCategory: "AI answer engine",
				...(ENGINE_HOMEPAGES[engine.model] ? { sameAs: ENGINE_HOMEPAGES[engine.model] } : {}),
			},
		})),
	});
}

/**
 * The home page as a WebPage that states its subject and the entities it covers.
 * `mentions` is the part an answer engine reads when deciding whether this page
 * is about the thing someone asked about, and `speakable` marks the sentences
 * worth reading aloud or quoting back.
 */
export function homePageJsonLd(engines: { model: string; label: string }[]) {
	return jsonLd({
		"@type": "WebPage",
		"@id": `${SITE_URL}/#webpage`,
		url: SITE_URL,
		name: `${SITE_NAME}: AI visibility tracker`,
		description: SITE_DESCRIPTION,
		inLanguage: "en",
		isPartOf: { "@id": `${SITE_URL}/#website` },
		about: {
			"@type": "Thing",
			name: "Answer engine optimization",
			alternateName: ["AEO", "Generative engine optimization", "GEO", "AI visibility"],
			description:
				"Answer engine optimization is the practice of getting a brand mentioned and cited in the answers AI tools give, rather than ranked in a list of blue links.",
		},
		mentions: engines.map((engine) => ({
			"@type": "SoftwareApplication",
			name: engine.label,
			applicationCategory: "AI answer engine",
			...(ENGINE_HOMEPAGES[engine.model] ? { sameAs: ENGINE_HOMEPAGES[engine.model] } : {}),
		})),
		speakable: {
			"@type": "SpeakableSpecification",
			cssSelector: ["h1", "[data-speakable]"],
		},
	});
}
