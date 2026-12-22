import type { GlossaryTerm, ProductPointer } from "@/data/glossary";

/* What a rival's entry says about it is what its own website showed when the comparison pages were last checked. */
const CHECKED = "December 2026";

function compared(slug: string, name: string): ProductPointer {
	return {
		title: "How CiteRank.com compares",
		text: `The comparison page sets CiteRank.com beside ${name}: price, free options, AI tools tracked and features, with ${name}'s side taken from its own website.`,
		href: `/compare/citerank-vs-${slug}`,
		label: `CiteRank.com vs ${name}`,
	};
}

const COMPARISONS: ProductPointer = {
	title: "How CiteRank.com compares",
	text: "The comparison pages set CiteRank.com beside other AI visibility tools, with each rival's side taken from its own website.",
	href: "/compare",
	label: "All comparisons",
};

function connects(slug: string, name: string, text: string): ProductPointer {
	return { title: "How CiteRank.com connects", text, href: `/integration/${slug}`, label: `${name} integration` };
}

function alongside(text: string, href: string, label: string): ProductPointer {
	return { title: "What CiteRank.com does here", text, href, label };
}

const OWN_EDITOR =
	"Its own content editor drafts a page with an AI agent, lets you accept each change, and scores the page before it goes to your CMS as a draft.";
const OWN_TRAFFIC =
	"Its own AI traffic analytics counts the visits that reach your site from AI assistants and the pages they land on.";

export const toolTerms: GlossaryTerm[] = [
	{
		slug: "adobe-llm-optimizer",
		term: "Adobe LLM Optimizer",
		group: "tools",
		short:
			"An Adobe product for large companies that measures how a brand appears in AI assistants and suggests improvements.",
		body: [
			"Adobe announced LLM Optimizer in 2025. It sits alongside Adobe's other marketing software and is aimed at enterprises that already work with it.",
			"Like other tools in this field, it reports where a brand is mentioned and cited in AI answers, and it recommends changes to content. We have not tested it.",
		],
		related: ["llm-optimization", "ai-visibility-tracking", "ai-search-optimization"],
		product: COMPARISONS,
		faqs: [
			{
				question: "Who is Adobe LLM Optimizer for?",
				answer:
					"It is aimed at large organizations, many of which already use Adobe's marketing software. It measures a brand's presence in AI answers and recommends changes. For current features and price, see Adobe's own website.",
			},
		],
	},
	{
		slug: "ahrefs-brand-radar",
		term: "Ahrefs Brand Radar",
		group: "tools",
		short: "The AI visibility product of Ahrefs, the SEO toolset.",
		body: [
			"Ahrefs is one of the long-established SEO suites, known for its index of links and keywords. Brand Radar is the part of it that reports how brands appear in AI answers.",
			"For teams that already use Ahrefs, it puts AI visibility beside their link and keyword data.",
		],
		related: ["semrush", "moz", "ai-visibility-tracking", "domain-authority"],
		product: compared("ahrefs", "Ahrefs Brand Radar"),
		faqs: [
			{
				question: "Is Brand Radar part of Ahrefs?",
				answer:
					"Yes. Brand Radar is a product within Ahrefs, the SEO toolset known for its link and keyword data. It reports how brands show up in AI answers. Plans and limits change, so check the Ahrefs site for what is included today.",
			},
		],
	},
	{
		slug: "airops",
		term: "AirOps",
		group: "tools",
		short: "A content platform that also measures how AI answers treat a brand.",
		body: [
			"AirOps is a platform for producing and refreshing content with AI workflows. It has added measurement of how brands appear in AI answers.",
			`That description is taken from its own website, as checked in ${CHECKED}. We have not tested the product.`,
		],
		related: ["ai-workflows", "ai-content-optimization", "ai-content-strategy"],
		product: compared("airops", "AirOps"),
		faqs: [
			{
				question: "What is AirOps used for?",
				answer:
					"AirOps is used to plan, write and refresh content with AI workflows. It also measures how AI answers treat a brand. We class it as a content platform first, based on its own website as checked in December 2026.",
			},
		],
	},
	{
		slug: "amplitude",
		term: "Amplitude",
		group: "tools",
		short: "A product analytics platform for seeing how people use a website or an app.",
		body: [
			"Amplitude records what users do in a digital product: which features they open, where they drop off and what brings them back. Product and growth teams use it to decide what to build and to measure the effect.",
			"It has also added reporting on how brands appear in AI answers, which puts it beside the dedicated AI visibility tools for that one job.",
		],
		related: ["posthog", "google-analytics-ga4", "ai-traffic-analytics"],
		product: alongside(
			`CiteRank.com does not connect to Amplitude. ${OWN_TRAFFIC}`,
			"/features/ai-traffic-analytics",
			"AI traffic analytics",
		),
		faqs: [
			{
				question: "Is Amplitude an AI visibility tool?",
				answer:
					"Not mainly. Amplitude is a product analytics platform, built to show how people use a website or an app, and it has added AI visibility reporting as one feature. Its main job remains the analysis of user behavior.",
			},
		],
	},
	{
		slug: "arxiv",
		term: "arXiv",
		group: "tools",
		short: "A free online archive where researchers post scientific papers before or alongside formal publication.",
		body: [
			"arXiv has been running since 1991 and is operated by Cornell University. It hosts preprints in physics, mathematics, computer science and related fields. Papers there are moderated but not peer reviewed.",
			"Much of the research behind modern AI appeared on arXiv first, including the 2017 paper that introduced the transformer, the design behind today's language models. The paper that named generative engine optimization was posted there in 2023.",
		],
		related: ["geo-generative-engine-optimization", "large-language-models-llms", "rag-retrieval-augmented-generation"],
		faqs: [
			{
				question: "Are arXiv papers peer reviewed?",
				answer:
					"No. arXiv checks submissions for basic relevance, but it does not review them the way a journal does. Many papers are later published in peer-reviewed venues. A claim found only in a preprint deserves some extra caution.",
			},
		],
	},
	{
		slug: "athena-hq",
		term: "AthenaHQ",
		group: "tools",
		short: "An AI visibility platform whose website says it is now part of Bloomreach.",
		body: [
			"AthenaHQ reports how brands appear in AI answers and recommends actions.",
			`When we checked its website in ${CHECKED}, it stated that the company is now part of Bloomreach. We have not tested the product.`,
		],
		related: ["ai-visibility-tracking", "profound", "scrunch"],
		product: compared("athenahq", "AthenaHQ"),
		faqs: [
			{
				question: "What does AthenaHQ do?",
				answer:
					"AthenaHQ is an AI visibility platform. It reports how AI tools mention and cite a brand, and suggests what to change. Its website said in December 2026 that it is now part of Bloomreach, so check there for current terms.",
			},
		],
	},
	{
		slug: "bing-webmaster-tools",
		term: "Bing Webmaster Tools",
		group: "tools",
		short: "Microsoft's free service for site owners to see how Bing crawls, indexes and ranks their site.",
		body: [
			"Bing Webmaster Tools is to Bing what Search Console is to Google. After verifying a site, an owner can submit sitemaps, inspect pages, see search queries and clicks, and find crawl problems.",
			"It matters for AI search because Microsoft Copilot grounds its answers in Bing's index. A site that Bing cannot crawl or has not indexed is hard for Copilot to cite.",
		],
		related: ["microsoft-copilot", "google-search-console-gsc", "web-indexing", "sitemap-xml"],
		product: alongside(
			"CiteRank.com does not connect to Bing Webmaster Tools. On the Growth plan it runs your questions on Bing once a day and reads the Copilot answer there, tracked as Bing AI Mode.",
			"/features/bing-ai-mode-visibility-tracker",
			"Bing AI Mode tracker",
		),
		faqs: [
			{
				question: "Why set up Bing Webmaster Tools?",
				answer:
					"Bing's index feeds Microsoft Copilot, so it reaches people who never open Bing itself. The tools show whether Bing can crawl and index your pages. Setup is quick, and a site already in Search Console can be imported.",
			},
		],
	},
	{
		slug: "bright-data",
		term: "Bright Data",
		group: "tools",
		short: "A company that sells web data collection services, including proxy networks and scraping tools.",
		body: [
			"Bright Data provides the infrastructure for collecting public web data at scale: networks of proxy addresses, scraping APIs and ready-made data sets. Companies use it for price monitoring, market research and collecting search results.",
			"Some AI visibility tools use providers of this kind to fetch AI answers from the consumer interfaces of AI tools, where no official API returns the same result.",
		],
		related: ["dataforseo", "cloro", "ai-visibility-tracking", "llm-rank-tracker"],
		faqs: [
			{
				question: "What does Bright Data have to do with AI visibility?",
				answer:
					"Tracking tools need a way to collect AI answers at scale. Some use data collection providers such as Bright Data to fetch answers and search results. The provider supplies the collection, and the tracking tool does the analysis.",
			},
		],
		seeAlso: [{ label: "The best LLM scraping APIs", href: "/blog/best-llm-scraping-apis" }],
	},
	{
		slug: "brintial",
		term: "Brantial",
		group: "tools",
		short: "An AI visibility tracker that lists eight AI models, measured daily.",
		body: [
			"Brantial tracks how brands appear in AI answers.",
			`When we checked its website in ${CHECKED}, it listed eight AI models and said they are measured daily. We have not tested the product.`,
		],
		related: ["ai-visibility-tracking", "llm-rank-tracker", "platform-coverage"],
		product: compared("brantial", "Brantial"),
		faqs: [
			{
				question: "What is Brantial?",
				answer:
					"Brantial is an AI visibility tracker. When we checked its website in December 2026, it listed eight AI models and said it measures them daily. We have not tested it, so treat those as the company's own statements.",
			},
		],
	},
	{
		slug: "cloro",
		term: "Cloro",
		group: "tools",
		short:
			"A service that collects answers from AI tools through an API, for companies that build AI visibility products.",
		body: [
			"Cloro sells programmatic access to the answers AI tools give. A developer sends a question and receives the answer, with its sources, as data that software can work with.",
			"It is a supplier to tool makers, not a product for marketers. Its current coverage and prices are on its own website.",
		],
		related: ["dataforseo", "bright-data", "llm-rank-tracker", "ai-visibility-tracking"],
		faqs: [
			{
				question: "What is Cloro used for?",
				answer:
					"Cloro is used by developers who need AI answers as data. A program sends it a question and gets back the answer an AI tool gave, with its sources. Companies that build tracking products are its typical customers.",
			},
		],
		seeAlso: [{ label: "The best LLM scraping APIs", href: "/blog/best-llm-scraping-apis" }],
	},
	{
		slug: "cloudflare",
		term: "Cloudflare",
		group: "tools",
		short:
			"A company whose network sits in front of websites to speed them up and protect them, and which can block or allow AI crawlers.",
		body: [
			"Cloudflare provides content delivery, security and bot management for a large share of the web. Traffic to a site that uses it passes through Cloudflare's network first.",
			"That position gives it a say over AI crawlers. Cloudflare offers site owners controls to block AI bots, and in July 2025 it announced that new sites on its network would block AI crawlers by default unless the owner chooses otherwise. A site can therefore be closed to AI tools through its Cloudflare settings even when robots.txt allows them.",
		],
		related: ["ai-crawler-accessibility", "ai-crawlers", "robots-txt"],
		faqs: [
			{
				question: "Can Cloudflare block AI crawlers without my knowing?",
				answer:
					"It can, depending on the settings. Cloudflare has controls that block AI bots, and newer sites may have them on by default. Check the bot settings in your dashboard as well as robots.txt if AI tools are not reading your pages.",
			},
		],
		seeAlso: [{ label: "How many websites block AI crawlers?", href: "/blog/how-many-websites-block-ai-crawlers" }],
	},
	{
		slug: "cognizo",
		term: "Cognizo",
		group: "tools",
		short: "An AI visibility platform with content generation and technical site audits.",
		body: [
			"Cognizo reports how brands appear in AI answers.",
			`Its website, checked in ${CHECKED}, also lists content generation and technical site audits. We have not tested the product.`,
		],
		related: ["ai-visibility-tracking", "ai-content-optimization", "searchable"],
		product: compared("cognizo", "Cognizo"),
		faqs: [
			{
				question: "What does Cognizo offer?",
				answer:
					"Cognizo is an AI visibility platform. Its website, checked in December 2026, also lists content generation and technical site audits. We have not tested those features, so the comparison page reports only what its site states.",
			},
		],
	},
	{
		slug: "conductor",
		term: "Conductor",
		group: "tools",
		short: "An enterprise SEO and content platform that has added measurement of visibility in AI search.",
		body: [
			"Conductor is a long-established platform for large marketing teams. It combines keyword and content research, technical site monitoring and reporting.",
			"It has added features for tracking how a brand appears in AI answers. We have not tested them, so see its website for what they cover.",
		],
		related: ["semrush", "ai-visibility-tracking", "ai-content-strategy"],
		product: COMPARISONS,
		faqs: [
			{
				question: "Is Conductor an AI visibility tool?",
				answer:
					"Conductor is first an enterprise SEO and content platform. It has added AI search features to that base. Large teams that already use it for SEO can measure AI visibility there, beside their existing reports.",
			},
		],
	},
	{
		slug: "copy-ai",
		term: "Copy.ai",
		group: "tools",
		short:
			"An AI writing tool for marketing and sales copy, which now presents itself as a platform for go-to-market teams.",
		body: [
			"Copy.ai was among the first tools to put a language model in front of marketers, for writing product descriptions, emails and social posts. It has since widened into workflows for sales and marketing teams.",
			"It produces content. Text written with any such tool still needs a person to check the facts before it is published.",
		],
		related: ["jasper-ai", "writesonic", "ai-content-optimization", "ai-workflows"],
		product: alongside(
			`CiteRank.com does not connect to Copy.ai. ${OWN_EDITOR}`,
			"/features/agentic-content-editor",
			"Content editor",
		),
		faqs: [
			{
				question: "Does Copy.ai help with AI visibility?",
				answer:
					"Only on the writing side. Copy.ai produces drafts, and a draft is not the same as a page that AI tools cite. Whether a page gets cited depends on its substance, so it still needs facts, sources and an editor.",
			},
		],
		seeAlso: [{ label: "The best AI content writers for AEO", href: "/blog/best-ai-content-writers" }],
	},
	{
		slug: "dataforseo",
		term: "DataForSEO",
		group: "tools",
		short: "A provider of SEO data through APIs, including search results, keywords, backlinks and data on AI answers.",
		body: [
			"DataForSEO sells data to companies that build SEO software. Its APIs return search engine results, keyword volumes, backlink data and more, so a tool maker does not have to collect them itself.",
			"It has added endpoints for AI search. Many SEO and AI visibility products are built partly on suppliers like this.",
		],
		related: ["bright-data", "cloro", "rank-tracking-data", "prompt-volumes"],
		faqs: [
			{
				question: "Who uses DataForSEO?",
				answer:
					"Mostly software companies and agencies that build their own tools. They buy raw search and keyword data through its APIs and present it in their own products. Marketers usually meet its data indirectly, inside another tool.",
			},
		],
	},
	{
		slug: "framer",
		term: "Framer",
		group: "tools",
		short: "A visual website builder with its own hosting and content management, used widely for marketing sites.",
		body: [
			"Framer lets a designer build and publish a website without writing code. It includes hosting and a CMS, in which content such as blog posts is kept in collections.",
			"Framer publishes a whole site at once, so new content goes live with the next publish.",
		],
		related: ["webflow", "wix", "wordpress"],
		product: connects("framer", "Framer", "Pages from the content editor arrive in a Framer collection."),
		faqs: [
			{
				question: "Can CiteRank.com send pages to Framer?",
				answer:
					"Yes. You connect a Framer project with a key and choose a collection. Pages from the content editor then arrive in your Framer CMS, without their images. A page goes live with your next publish in Framer, not before.",
			},
		],
	},
	{
		slug: "frase",
		term: "Frase",
		group: "tools",
		short: "A content tool for researching, briefing, writing and optimizing pages for search.",
		body: [
			"Frase analyzes the pages that rank for a topic and helps a writer build a brief, draft a page and optimize it against them.",
			"It has added features aimed at AI search. We have not tested them, so see its website for what they cover.",
		],
		related: ["surfer", "ai-content-briefs", "ai-content-optimization"],
		product: alongside(
			`CiteRank.com does not connect to Frase. ${OWN_EDITOR}`,
			"/features/agentic-content-editor",
			"Content editor",
		),
		faqs: [
			{
				question: "What is Frase used for?",
				answer:
					"Frase is used to research a topic, build a content brief and write or optimize a page against what already ranks. It has added features aimed at AI search as well. It is best known as a content tool for search teams.",
			},
		],
	},
	{
		slug: "gauge",
		term: "Gauge",
		group: "tools",
		short: "An AI visibility platform with a content engine.",
		body: [
			"Gauge reports how brands appear in AI answers.",
			`Its website, checked in ${CHECKED}, describes a content engine alongside its tracking. We have not tested the product.`,
		],
		related: ["ai-visibility-tracking", "ai-content-optimization", "airops"],
		product: compared("gauge", "Gauge"),
		faqs: [
			{
				question: "What is Gauge?",
				answer:
					"Gauge is an AI visibility platform. Its website, checked in December 2026, describes a content engine alongside its tracking. We have not tested the product, so see its own site for current features and prices.",
			},
		],
	},
	{
		slug: "geogenie",
		term: "GEOgenie",
		group: "tools",
		short: "A tool marketed for generative engine optimization, the work of getting a brand into AI answers.",
		body: [
			"GEOgenie is one of many newer products in the AI visibility field. We have not tested it, and this page does not describe its features or prices, which are on its own website.",
			"When weighing any tool of this kind, ask the same questions: which AI tools it covers, how it collects answers, how often, and whether you can read the answers behind the numbers.",
		],
		related: ["geo-generative-engine-optimization", "ai-visibility-tracking", "llm-rank-tracker"],
		product: COMPARISONS,
		faqs: [
			{
				question: "How should I evaluate a GEO tool?",
				answer:
					"Ask which AI tools it tracks, how it collects their answers and how often it runs. Check that you can open the full answer behind every figure. Then try it on questions whose answers you have already checked by hand.",
			},
		],
	},
	{
		slug: "getcito",
		term: "GetCito",
		group: "tools",
		short: "An open-source AI visibility tool with a paid cloud version and a free self-hosted plan.",
		body: [
			"GetCito tracks how brands appear in AI answers.",
			`When we checked its website in ${CHECKED}, it described itself as open source, with a paid cloud and a free plan for those who host it themselves. We have not tested the product.`,
		],
		related: ["ai-visibility-tracking", "llm-rank-tracker", "otterly-ai"],
		product: compared("getcito", "GetCito"),
		faqs: [
			{
				question: "Is GetCito open source?",
				answer:
					"Yes, according to its website. When we checked in December 2026, GetCito described itself as open source, with a paid cloud version and a free self-hosted plan. Self-hosting means you run and maintain the software yourself.",
			},
		],
		seeAlso: [{ label: "GetCito vs CiteRank.com", href: "/blog/getcito-vs-citerank" }],
	},
	{
		slug: "google-analytics-ga4",
		term: "Google Analytics 4",
		aka: ["GA4"],
		group: "tools",
		short: "The current version of Google Analytics, which records visits and events on websites and apps.",
		body: [
			"Google Analytics 4, or GA4, replaced the older Universal Analytics in July 2023. It measures what visitors do as events, and reports where they came from, what they viewed and whether they converted.",
			"For AI search it shows the part that reaches your site. Visits from AI tools appear as referrals from their domains, and can be grouped into a channel of their own. What the AI tool said before the click is outside its view.",
		],
		related: ["ai-traffic-analytics", "ai-attribution", "google-search-console-gsc", "amplitude"],
		product: connects(
			"google-analytics-ga4",
			"Google Analytics",
			"With Google Analytics connected, CiteRank.com shows AI visits, engaged visits, key events and revenue, and AI's share of your traffic.",
		),
		faqs: [
			{
				question: "Can GA4 show visits from AI tools?",
				answer:
					"Yes, when the AI tool passes a referrer. Those visits appear with a source such as chatgpt.com, and a custom channel group can collect them. Visits that arrive with no referrer are counted as direct and cannot be told apart.",
			},
		],
	},
	{
		slug: "google-merchant-center",
		term: "Google Merchant Center",
		group: "tools",
		short:
			"Google's service where retailers upload their product data so that it can appear in Google Shopping and other Google surfaces.",
		body: [
			"A merchant gives Merchant Center a feed of products with titles, prices, images, stock and identifiers. Google uses that data for Shopping results, free product listings and shopping ads.",
			"The same product data informs Google's AI shopping answers. A complete, accurate feed is the base for a product being shown correctly, with the right price and availability.",
		],
		related: ["shopify", "structured-data", "ai-recommendations"],
		product: alongside(
			"CiteRank.com does not connect to Google Merchant Center. A product feed covers the catalog: give its address, which is read every day, or upload a file.",
			"/integration/product-feed",
			"Product feed",
		),
		faqs: [
			{
				question: "Does Merchant Center affect AI shopping answers?",
				answer:
					"It supplies the product data Google works from. Titles, prices, stock and images in your feed are what Google's shopping features read. Gaps or errors in the feed can mean a product is shown wrongly, or left out.",
			},
		],
	},
	{
		slug: "google-search-console-gsc",
		term: "Google Search Console",
		aka: ["GSC"],
		group: "tools",
		short:
			"Google's free service that shows a site owner how the site performs in Google Search and how Google indexes it.",
		body: [
			"Search Console reports the queries a site appears for, with clicks, impressions and average position. It also shows which pages are indexed, flags crawl problems and accepts sitemaps.",
			"It covers Google only. It was built for Search, and it does not show what an AI answer said about a brand or anything about AI tools outside Google.",
		],
		related: ["bing-webmaster-tools", "web-indexing", "organic-visibility", "google-analytics-ga4"],
		product: connects(
			"google-search-console-gsc",
			"Google Search Console",
			"With Search Console connected, CiteRank.com shows your Google clicks and queries beside what AI answers say. Access is read-only.",
		),
		faqs: [
			{
				question: "Does Search Console show my AI visibility?",
				answer:
					"Only for Google, and only in part. It can show how often links to your site appeared in Google's own AI features. It does not show what the answers said about you, and it has nothing on AI tools outside Google.",
			},
		],
		seeAlso: [{ label: "Can Search Console measure AI visibility?", href: "/blog/search-console-ai-visibility" }],
	},
	{
		slug: "hubspot-content-hub",
		term: "HubSpot Content Hub",
		group: "tools",
		short: "HubSpot's product for building websites and running content marketing, tied to its CRM.",
		body: [
			"Content Hub is the part of HubSpot used to host a website and blog, create landing pages and manage content. HubSpot renamed it from CMS Hub in 2024 and added AI features for producing and adapting content.",
			"Because it shares a database with HubSpot's CRM, a team can follow a visitor from a blog post to a contact and a deal.",
		],
		related: ["ai-attribution", "wordpress", "webflow"],
		product: connects(
			"hubspot",
			"HubSpot",
			"On the Growth plan, CiteRank.com shows which HubSpot contacts and deals began with an AI answer, and sends pages to your HubSpot blog as drafts.",
		),
		faqs: [
			{
				question: "Does CiteRank.com work with HubSpot?",
				answer:
					"Yes, on the Growth plan and above. It reads which contacts and deals began with an AI answer, and it can create draft posts on a HubSpot blog. It never publishes a page, and it does not copy names or emails.",
			},
		],
	},
	{
		slug: "jasper-ai",
		term: "Jasper",
		aka: ["Jasper AI"],
		group: "tools",
		short: "An AI writing platform for marketing teams, used to draft and adapt content in a brand's own voice.",
		body: [
			"Jasper is one of the best-known AI writing tools for marketers. It produces blog posts, ad copy, emails and social content, with controls for brand voice and style.",
			"It is a writing tool. What it drafts still needs a person to check the facts and add what only the company knows.",
		],
		related: ["copy-ai", "writesonic", "ai-content-optimization"],
		product: alongside(
			`CiteRank.com does not connect to Jasper. ${OWN_EDITOR}`,
			"/features/agentic-content-editor",
			"Content editor",
		),
		faqs: [
			{
				question: "What is Jasper used for?",
				answer:
					"Jasper is used by marketing teams to draft blog posts, ads, emails and social content with AI. It can be set up to follow a brand's voice and style. As with any AI writer, a person should check the facts before publishing.",
			},
		],
		seeAlso: [{ label: "The best AI content writers for AEO", href: "/blog/best-ai-content-writers" }],
	},
	{
		slug: "llm-pulse",
		term: "LLM Pulse",
		group: "tools",
		short: "An AI visibility tracker priced in euros.",
		body: [
			"LLM Pulse tracks how brands appear in AI answers.",
			`When we checked its website in ${CHECKED}, its plans were priced in euros. We have not tested the product.`,
		],
		related: ["ai-visibility-tracking", "llm-rank-tracker", "opttab"],
		product: compared("llm-pulse", "LLM Pulse"),
		faqs: [
			{
				question: "What is LLM Pulse?",
				answer:
					"LLM Pulse is an AI visibility tracker. When we checked its website in December 2026, its plans were priced in euros. We have not tested the product, so the comparison page reports what its own site states and no more.",
			},
		],
	},
	{
		slug: "llmrefs",
		term: "LLMrefs",
		group: "tools",
		short: "An AI visibility tracker that starts from keywords and turns them into the prompts it tracks.",
		body: [
			"LLMrefs reports how brands appear in AI answers. Its approach is keyword-based: you enter keywords, and it generates and runs the prompts around them.",
			"We have not tested it, so check its website for current coverage and prices.",
		],
		related: ["ai-visibility-tracking", "llm-rank-tracker", "prompt-monitoring"],
		product: COMPARISONS,
		faqs: [
			{
				question: "How does LLMrefs track visibility?",
				answer:
					"LLMrefs describes a keyword-based approach. You enter keywords, and it generates the prompts it then runs on AI tools. We have not tested it, so check its website for the AI tools it covers and for current prices.",
			},
		],
	},
	{
		slug: "moz",
		term: "Moz",
		group: "tools",
		short: "An SEO software company, best known for creating the Domain Authority score.",
		body: [
			"Moz has made SEO tools since the mid-2000s. Its products cover keyword research, link analysis, site audits and rank tracking, and its guides introduced many marketers to SEO.",
			"Its Domain Authority score, which estimates a site's strength from its links, became a common shorthand in the industry. It is Moz's own metric and is not used by Google.",
		],
		related: ["domain-authority", "semrush", "ahrefs-brand-radar", "rank-tracking-data"],
		faqs: [
			{
				question: "What is Moz known for?",
				answer:
					"Moz is known for Domain Authority, a score that estimates how strong a website is from the links pointing to it. It also makes tools for keywords, links and site audits. Its beginner guides to SEO are widely read.",
			},
		],
	},
	{
		slug: "openai",
		term: "OpenAI",
		group: "tools",
		short: "The company that makes ChatGPT and the GPT family of AI models.",
		body: [
			"OpenAI was founded in 2015 and released ChatGPT in November 2022. The assistant brought large language models to a mass audience, and it remains one of the most used AI tools.",
			"For brand visibility, three of its systems matter: the models that hold what ChatGPT knows, the search that lets it read current pages, and the crawlers that gather both. OpenAI documents its crawlers and how to control them.",
		],
		related: [
			"chatgpt-search",
			"gptbot-openai-web-crawler",
			"oai-searchbot-openai-search-crawler",
			"large-language-models-llms",
			"foundation-models",
		],
		product: {
			text: "CiteRank.com asks ChatGPT your questions once a day on Starter and Growth, and once every 7 days on Lite, and keeps each answer with the pages it cited.",
			href: "/features/chatgpt-visibility-tracker",
			label: "ChatGPT tracker",
		},
		faqs: [
			{
				question: "Is OpenAI the same as ChatGPT?",
				answer:
					"No. OpenAI is the company, and ChatGPT is its assistant. OpenAI also makes the GPT models that power ChatGPT, and it offers them to developers through an API. Many other products are built on those same models.",
			},
		],
	},
	{
		slug: "opttab",
		term: "Opttab",
		group: "tools",
		short: "An AI visibility tracker priced in euros, with a content studio.",
		body: [
			"Opttab tracks how brands appear in AI answers.",
			`When we checked its website in ${CHECKED}, its plans were priced in euros and it listed a content studio. We have not tested the product.`,
		],
		related: ["ai-visibility-tracking", "llm-pulse", "ai-content-optimization"],
		product: compared("opttab", "Opttab"),
		faqs: [
			{
				question: "What is Opttab?",
				answer:
					"Opttab is an AI visibility tracker with a content studio. Its plans were priced in euros when we checked its website in December 2026. We have not tested it, so see its own site for current features and prices.",
			},
		],
	},
	{
		slug: "otterly-ai",
		term: "OtterlyAI",
		group: "tools",
		short: "An AI visibility tracker with a Lite plan and a trial that needs no card.",
		body: [
			"OtterlyAI tracks how brands appear in AI answers.",
			`When we checked its website in ${CHECKED}, it listed a Lite plan and a trial that needs no card. We have not tested the product.`,
		],
		related: ["ai-visibility-tracking", "peec-ai", "llm-rank-tracker"],
		product: compared("otterly-ai", "OtterlyAI"),
		faqs: [
			{
				question: "Does OtterlyAI have a free trial?",
				answer:
					"Its website said so when we checked in December 2026. It listed a Lite plan and a trial that needs no card. Offers change often, so confirm the current terms on the OtterlyAI site before you rely on what we saw.",
			},
		],
	},
	{
		slug: "peec-ai",
		term: "Peec AI",
		group: "tools",
		short: "An AI visibility tracker whose plans each pick their own AI tools.",
		body: [
			"Peec AI tracks how brands appear in AI answers.",
			`When we checked its website in ${CHECKED}, each plan let the customer choose which AI tools to track. We have not tested the product.`,
		],
		related: ["ai-visibility-tracking", "otterly-ai", "platform-coverage"],
		product: compared("peec-ai", "Peec AI"),
		faqs: [
			{
				question: "How do Peec AI plans work?",
				answer:
					"When we checked its website in December 2026, each Peec AI plan let the customer pick its own set of AI tools to track. We have not tested the product. Check its site for the current plans and what each one includes.",
			},
		],
	},
	{
		slug: "posthog",
		term: "PostHog",
		group: "tools",
		short: "An open-source platform for product analytics, with session replay, feature flags and experiments.",
		body: [
			"PostHog lets a team record how people use a website or an app and analyze it in one place. It can be self-hosted or used as a cloud service, which appeals to teams that want control of their data.",
			"Like any analytics tool, it sees AI search only after the click. It can show visits referred by AI tools and what those visitors did, but not what the AI answers said.",
		],
		related: ["amplitude", "google-analytics-ga4", "ai-traffic-analytics"],
		product: alongside(
			`CiteRank.com does not connect to PostHog. ${OWN_TRAFFIC}`,
			"/features/ai-traffic-analytics",
			"AI traffic analytics",
		),
		faqs: [
			{
				question: "Can PostHog show traffic from AI tools?",
				answer:
					"It can show the visits that arrive from AI tools, by their referring domain, and what those visitors do next. It cannot show what an AI answer said before the click. For that you need to collect the answers themselves.",
			},
		],
	},
	{
		slug: "profound",
		term: "Profound",
		group: "tools",
		short: "An AI visibility platform that sells by quote only.",
		body: [
			"Profound reports how brands appear in AI answers, and is aimed at larger companies.",
			`When we checked its website in ${CHECKED}, it published no price and sold by quote only. We have not tested the product.`,
		],
		related: ["ai-visibility-tracking", "athena-hq", "scrunch"],
		product: compared("profound", "Profound"),
		faqs: [
			{
				question: "How much does Profound cost?",
				answer:
					"Profound does not publish a price. When we checked its website in December 2026, it sold by quote only, so you have to contact its sales team. The comparison page sets out what else its site states about the product.",
			},
		],
	},
	{
		slug: "promptwatch",
		term: "Promptwatch",
		group: "tools",
		short: "An AI visibility tracker that lists a wide set of AI models.",
		body: [
			"Promptwatch tracks how brands appear in AI answers.",
			`Its website, checked in ${CHECKED}, lists a wide set of AI models that it follows. We have not tested the product.`,
		],
		related: ["ai-visibility-tracking", "platform-coverage", "prompt-monitoring"],
		product: compared("promptwatch", "Promptwatch"),
		faqs: [
			{
				question: "What is Promptwatch?",
				answer:
					"Promptwatch is an AI visibility tracker. Its website, checked in December 2026, lists a wide set of AI models that it follows. We have not tested it, so see its own site for its current coverage and its prices.",
			},
		],
	},
	{
		slug: "screaming-frog-seo-spider",
		term: "Screaming Frog SEO Spider",
		group: "tools",
		short:
			"A desktop program that crawls a website the way a search engine would, and reports its technical SEO problems.",
		body: [
			"The SEO Spider is made by Screaming Frog, a UK search agency. It fetches every page of a site it can reach and lists what it finds: broken links, redirects, missing titles, duplicate content, blocked pages and more.",
			"It is useful for AI readiness because the basics overlap. A crawl shows which pages are blocked, which cannot be reached by links, and how a page looks with and without JavaScript.",
		],
		related: ["web-crawlers", "indexability", "internal-linking", "ai-crawler-accessibility"],
		product: alongside(
			"CiteRank.com does not connect to Screaming Frog. Its own site audit fetches a page, runs 49 checks on it, scores it out of 100 and writes the fixes for what failed.",
			"/features/site-audit",
			"Site audit",
		),
		faqs: [
			{
				question: "Does a Screaming Frog crawl help with AI search?",
				answer:
					"It helps with the technical base. A crawl finds blocked pages, broken links and pages that depend on JavaScript, all of which also affect AI crawlers. It does not show what AI tools say about your brand, though.",
			},
		],
	},
	{
		slug: "scrunch",
		term: "Scrunch",
		group: "tools",
		short: "An AI visibility platform whose website says Sitecore acquired it in 2026.",
		body: [
			"Scrunch reports how brands appear in AI answers.",
			`When we checked its website in ${CHECKED}, it stated that Sitecore acquired the company in 2026. We have not tested the product.`,
		],
		related: ["ai-visibility-tracking", "athena-hq", "profound"],
		product: compared("scrunch", "Scrunch"),
		faqs: [
			{
				question: "Who owns Scrunch?",
				answer:
					"Scrunch's website says that Sitecore acquired it in 2026. Scrunch is an AI visibility platform that reports how AI tools mention a brand. We read this on its site in December 2026 and have not checked it elsewhere.",
			},
		],
	},
	{
		slug: "search-engine-land",
		term: "Search Engine Land",
		group: "tools",
		short: "A trade publication that reports on search engines, SEO, paid search and AI search.",
		body: [
			"Search Engine Land has covered the search industry since the mid-2000s. It publishes news on changes at Google and Bing, guides for practitioners and commentary from people who work in the field.",
			"It is one of the places where changes in AI search are reported and explained early, which makes it a useful source for keeping up.",
		],
		related: ["ai-search", "aeo-answer-engine-optimization", "ai-seo"],
		faqs: [
			{
				question: "What does Search Engine Land cover?",
				answer:
					"It covers news and practice in search marketing. That includes updates to Google and Bing, SEO and paid search techniques, and the growth of AI answers in search. Its readers are mainly people who work in the field.",
			},
		],
	},
	{
		slug: "searchable",
		term: "Searchable",
		group: "tools",
		short: "An AI visibility tracker with site audits and a content studio.",
		body: [
			"Searchable tracks how brands appear in AI answers.",
			`Its website, checked in ${CHECKED}, also lists site audits and a content studio. We have not tested the product.`,
		],
		related: ["ai-visibility-tracking", "cognizo", "ai-content-optimization"],
		product: compared("searchable", "Searchable"),
		faqs: [
			{
				question: "What does Searchable include?",
				answer:
					"Searchable is an AI visibility tracker. Its website, checked in December 2026, also lists site audits and a content studio. We have not tested those parts, so the comparison page reports only what its site states.",
			},
		],
	},
	{
		slug: "semrush",
		term: "Semrush",
		group: "tools",
		short: "An SEO suite that sells AI visibility tracking under the name AI Visibility.",
		body: [
			"Semrush is one of the largest SEO software suites, covering keyword research, rank tracking, site audits, backlinks and advertising research.",
			`It also sells tracking of how brands appear in AI answers. When we checked its website in ${CHECKED}, that product was named AI Visibility.`,
		],
		related: ["ahrefs-brand-radar", "moz", "rank-tracking-data", "ai-visibility-tracking"],
		product: compared("semrush", "Semrush"),
		faqs: [
			{
				question: "Does Semrush track AI visibility?",
				answer:
					"Yes. Semrush is an SEO suite that sells AI visibility tracking under the name AI Visibility. It sits beside its keyword, link and audit tools. We checked its website in December 2026, so confirm current plans there.",
			},
		],
	},
	{
		slug: "shopify",
		term: "Shopify",
		group: "tools",
		short: "A platform for running an online store, from the storefront and checkout to payments and orders.",
		body: [
			"Shopify hosts online stores for businesses of every size. It provides the storefront, the product catalog, checkout and payments, with an app store for everything else.",
			"Shopify has also moved into AI shopping. It has announced arrangements that let products from its merchants be found, and in some cases bought, inside AI assistants.",
		],
		related: ["google-merchant-center", "ai-recommendations", "ai-attribution"],
		product: connects(
			"shopify",
			"Shopify",
			"Orders from AI visits reach CiteRank.com through a Shopify pixel, and your catalog through a feed or a file. A direct store connection is not available yet.",
		),
		faqs: [
			{
				question: "Does CiteRank.com connect to my Shopify store?",
				answer:
					"Not by signing in to the store, which is not available yet. Orders from AI visits arrive through a custom pixel that you add in Shopify admin. Your products arrive through a feed address or a file you upload.",
			},
		],
	},
	{
		slug: "similarweb",
		term: "Similarweb",
		group: "tools",
		short:
			"A company that estimates the traffic and audience of websites and apps, used for market and competitor research.",
		body: [
			"Similarweb publishes estimates of how many visits a website gets, where they come from and how visitors behave. The figures are modelled from several data sources, so they are approximations, best used for comparing one site with another.",
			"Its data is also used to study AI tools as a source of traffic to websites.",
		],
		related: ["ai-traffic-analytics", "ai-benchmarking", "semrush"],
		faqs: [
			{
				question: "How accurate is Similarweb's traffic data?",
				answer:
					"Its figures are estimates, modelled from several data sources. They are most useful for comparing sites and following trends, and less so as exact counts. Your own analytics remains the accurate record for your own site.",
			},
		],
	},
	{
		slug: "surfer",
		term: "Surfer",
		aka: ["Surfer SEO"],
		group: "tools",
		short: "A content optimization tool that scores a page against the pages already ranking for its keyword.",
		body: [
			"Surfer, often called Surfer SEO, analyzes the top search results for a keyword and suggests what a page should cover: terms, headings, length and structure. Its content editor shows a score that rises as the page comes closer to those suggestions.",
			"A score of this kind measures similarity to pages that rank. It is a guide, and not proof that a page will be cited by AI.",
		],
		related: ["frase", "ai-content-optimization", "yoast-seo", "ai-content-briefs"],
		product: alongside(
			`CiteRank.com does not connect to Surfer. ${OWN_EDITOR}`,
			"/features/agentic-content-editor",
			"Content editor",
		),
		faqs: [
			{
				question: "Does a high Surfer score mean AI will cite the page?",
				answer:
					"No. A content score measures how closely a page matches what already ranks for a keyword. That can help a page compete in search. Whether an AI tool cites it depends on other things too, such as clarity and trust.",
			},
		],
		seeAlso: [
			{ label: "Can a content score predict AI citations?", href: "/blog/can-content-scores-predict-ai-citations" },
		],
	},
	{
		slug: "visby-ai",
		term: "Visby AI",
		group: "tools",
		short: "A tool marketed for tracking and improving how a brand appears in AI answers.",
		body: [
			"Visby AI is one of many newer products in the AI visibility field. We have not tested it, and this page does not describe its features or prices, which are on its own website.",
			"The questions to ask are the same for any tool of this kind: which AI tools it covers, how and how often it collects answers, and whether the full answers can be read.",
		],
		related: ["ai-visibility-tracking", "llm-rank-tracker", "ai-visibility-monitoring"],
		product: COMPARISONS,
		faqs: [
			{
				question: "What should I check before choosing an AI visibility tool?",
				answer:
					"Check which AI tools it covers and whether it asks them the way a real user would. Check how often it runs and whether every answer is kept in full. Then compare the price for the number of questions you need.",
			},
		],
	},
	{
		slug: "webflow",
		term: "Webflow",
		group: "tools",
		short: "A visual website builder with hosting and a CMS, used by design and marketing teams.",
		body: [
			"Webflow lets a team design, build and host a website visually, with fine control over layout. Its CMS stores repeating content, such as blog posts, as items in collections.",
			"Collection items can be created through Webflow's API, which is how outside tools add content as drafts.",
		],
		related: ["framer", "wix", "wordpress"],
		product: connects(
			"webflow",
			"Webflow",
			"Pages from the content editor arrive in a Webflow collection as draft items.",
		),
		faqs: [
			{
				question: "Can CiteRank.com send pages to Webflow?",
				answer:
					"Yes. You connect a site with a Webflow site token and choose a collection. Each page then arrives as a draft item, with the fields you mapped. Images are not sent, and a table in the page becomes a list in Webflow.",
			},
		],
	},
	{
		slug: "wix",
		term: "Wix",
		group: "tools",
		short: "A website builder for small businesses, with hosting, templates and a built-in blog.",
		body: [
			"Wix lets someone with no technical background build and host a website from templates. It includes a blog, a store and booking tools, and a market of apps for more.",
			"Blog posts on Wix can be created through an API key made by the site's owner, which is how outside tools add drafts.",
		],
		related: ["wordpress", "webflow", "framer"],
		product: connects("wix", "Wix", "Pages from the content editor arrive in the Wix Blog as draft posts."),
		faqs: [
			{
				question: "Can CiteRank.com send pages to Wix?",
				answer:
					"Yes, to the Wix Blog. The site's owner creates an API key, and pages from the content editor then arrive as draft blog posts. Images and categories are not sent, and you publish each post yourself in Wix when ready.",
			},
		],
	},
	{
		slug: "wordpress",
		term: "WordPress",
		group: "tools",
		short: "The most widely used content management system, open source and extended by plugins and themes.",
		body: [
			"WordPress is free, open-source software for running a website. A site owner chooses a theme for the design and adds plugins for anything else, from SEO to online stores.",
			"Much of what makes a WordPress site readable by AI depends on those choices: an SEO plugin for sitemaps and schema markup, and a theme that serves its text as plain HTML.",
		],
		related: ["yoast-seo", "webflow", "wix", "schema-markup"],
		product: connects("wordpress", "WordPress", "Pages from the content editor arrive in WordPress as draft posts."),
		faqs: [
			{
				question: "Can CiteRank.com publish to WordPress?",
				answer:
					"It sends a page to WordPress as a draft post, and you publish it there. The connection uses an Application Password and needs a site on https. The featured image, categories and structured data are set in WordPress.",
			},
		],
	},
	{
		slug: "writesonic",
		term: "Writesonic",
		group: "tools",
		short: "An AI writing platform that has added tools for tracking and improving visibility in AI search.",
		body: [
			"Writesonic started as an AI writer for articles, ads and product descriptions.",
			"It has since built features for generative engine optimization on top of that. We have not tested them, so see its website for what they cover.",
		],
		related: ["jasper-ai", "copy-ai", "geo-generative-engine-optimization", "ai-content-optimization"],
		product: COMPARISONS,
		faqs: [
			{
				question: "What is Writesonic?",
				answer:
					"Writesonic is an AI writing platform for articles, ads and product copy. It has added tools for generative engine optimization to that base. We have not tested them, so check its website for current features and prices.",
			},
		],
		seeAlso: [{ label: "The best AI content writers for AEO", href: "/blog/best-ai-content-writers" }],
	},
	{
		slug: "yoast-seo",
		term: "Yoast SEO",
		group: "tools",
		short:
			"A widely used WordPress plugin that handles a site's SEO basics, such as titles, sitemaps and schema markup.",
		body: [
			"Yoast SEO adds controls to WordPress for the page title and meta description, generates an XML sitemap, outputs schema.org markup and checks each post for readability and keyword use.",
			"Those basics also serve AI search, since crawlable pages, sitemaps and structured data help any machine reader. Yoast has also added an option to generate an llms.txt file.",
		],
		related: ["wordpress", "schema-markup", "sitemap-xml", "llms-txt"],
		product: alongside(
			"CiteRank.com does not connect to Yoast SEO. Pages sent to WordPress arrive as draft posts, and the meta title and schema are set in your SEO plugin.",
			"/integration/wordpress",
			"WordPress integration",
		),
		faqs: [
			{
				question: "Does Yoast SEO help with AI search?",
				answer:
					"It covers the technical basics that AI crawlers rely on too: clean titles, a sitemap and schema markup. It has also added an option to generate an llms.txt file. It does not track what AI tools say about you.",
			},
		],
	},
];
