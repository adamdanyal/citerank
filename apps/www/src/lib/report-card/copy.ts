/*
 * Every sentence the online report prints. They are the report PDF's own
 * sentences, with "page 2" and the like turned into the section's name, so
 * the page and the PDF say the same thing about the same figures.
 */

/** "A", "A and B", "A, B and C". */
export function list(items: readonly string[]): string {
	if (items.length <= 1) return items[0] ?? "";
	return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** The answers a base falls short of its questions × AI tools by, said plainly. */
const noAnswer = (missing: number) =>
	missing === 1 ? "1 question got no answer from one AI tool" : `an AI tool gave no answer ${missing} times`;

/** Countries whose English name takes "the": "in the United States". */
const WITH_THE = new Set(["US", "GB", "NL", "AE", "PH", "CZ", "DO", "BS", "GM", "CF", "KM", "MV"]);

export const countryInSentence = (country: { code: string; name: string }) =>
	WITH_THE.has(country.code.toUpperCase()) ? `the ${country.name}` : country.name;

export type FeatureTag = "contentEditor" | "citations" | "siteAudit" | "competitors" | "brandVisibility";
export type TargetKind = "guide" | "publication" | "official" | "community" | "reviews";

interface TargetStep {
	title: (company: string, domain: string) => string;
	detail: (cited: number, answers: number) => string;
	week: (company: string, domain: string) => string;
}

/*
 * The sentence that heads each part of the online report. Each states what the
 * figures under it show, in the figures' own numbers, and nothing they don't.
 */
export const VERDICT = {
	lede: (engines: string, questions: number, readers: boolean, country: string) =>
		`We asked ${engines} ${questions} questions your ${readers ? "readers" : "buyers"} ask, in ${country}, and read every answer. Here is where you stand, who AI names instead, and what to do first.`,
	visibility: (company: string, named: number, answers: number) =>
		named === 0 ? `AI doesn’t name ${company} yet.` : `AI names ${company} in ${named} of ${answers} answers.`,
	visibilityBase: (named: number, answers: number, engines: string) =>
		`Named in ${named} of ${answers} answers from ${engines}`,
	toolsNone: (company: string) => `No AI tool names ${company} yet.`,
	toolsAlike: (company: string) => `Every AI tool names ${company} about as often.`,
	toolsBest: (tools: string, several: boolean, company: string) =>
		`${tools} ${several ? "name" : "names"} ${company} most often.`,
	rivalsNone: "No competitor was named in these answers.",
	rivalsBehind: (company: string) => `${company} is named more often than any competitor.`,
	rivalsLevel: (company: string, rival: string) => `${company} is named as often as ${rival}.`,
	rivalsAhead: (rival: string, rivalNamed: number, company: string, named: number) =>
		`${rival} is named in ${plural(rivalNamed, "answer", "answers")}, ${company} in ${named}.`,
	sourcesOwn: (company: string, cited: number, answers: number) =>
		`AI cites ${company}’s own site in ${cited} of ${answers} answers.`,
	sourcesNone: (company: string) => `AI doesn’t cite ${company}’s own site yet.`,
	questionsMissed: (missed: number, total: number, company: string) =>
		`${missed} of ${total} questions got no answer that names ${company}.`,
	questionsAll: (company: string) => `Every question got an answer that names ${company}.`,
	worth: (low: string, high: string) => `The same visits would cost ${low} to ${high} a month in Google Ads.`,
	worthUnknown: "What AI visits are worth",
	next: "Measure your own questions",
};

export const STATUS = {
	title: (company: string) => `How visible is ${company} in AI answers?`,
	oneTime: (date: string) =>
		`A one-time snapshot: we asked each question once, on ${date}. AI answers change from day to day; in CiteRank.com they are asked every day.`,
	understood: (domain: string, readers: boolean) =>
		readers ? `How we understood ${domain}: a publication on` : `How we understood ${domain}: you sell`,
	understoodNote: "The questions below are about these.",
	kpiVisibility: "AI visibility",
	kpiVisibilitySub: (engines: string, named: number, answers: number, questions: number, engineCount: number) => {
		const missing = questions * engineCount - answers;
		if (missing === 0) {
			return `Named in ${named} of ${answers} answers: ${questions} questions × ${plural(engineCount, "AI tool", "AI tools")} (${engines})`;
		}
		return `Named in ${named} of ${answers} answers from ${engines}${missing > 0 ? ` (${noAnswer(missing)})` : ""}`;
	},
	kpiQuestions: "Questions asked",
	kpiQuestionsSub: (engines: number, answers: number, unanswered: number) =>
		`In ${plural(engines, "AI tool", "AI tools")}: ${answers} answers${unanswered > 0 ? ` (${unanswered} got no answer)` : ""}`,
	kpiLeader: "Top competitor",
	kpiLeaderNone: "None named",
	kpiLeaderSub: (answers: number, total: number) => `Named in ${answers} of the same ${total} answers`,
	kpiLeaderNoneSub: "In these answers",
	kpiCited: "Your site cited",
	kpiCitedSub: (total: number) => `Of the same ${total} answers cite a page of yours`,
	startTitle: "Your starting point",
	startCited: (engines: string, cited: number) =>
		`${engines} don’t name you yet, but AI already reads your site: it cited your pages in ${plural(cited, "answer", "answers")} without saying your name. That is where to start.`,
	startNone: (engines: string) =>
		`${engines} don’t name you yet. Every brand in AI answers started here: the steps in your plan below are your first week.`,
	firstStep: "Your first step",
	byEngine: "Visibility by AI tool",
	growthBand: (starter: string) =>
		`In CiteRank.com Growth: Google’s AI tools, measured too. Starter tracks ${starter}; Growth adds these.`,
	whoNamed: "Who AI names",
	noCompetitor: "No competitor was named.",
	you: (name: string) => `${name} (you)`,
	answersCount: (n: number) => plural(n, "answer", "answers"),
	sitesCited: "Sites AI cites most",
	noSites: "No sites were cited.",
	siteTag: { own: " (you)", competitor: " (competitor)", marketplace: " (marketplace)" } as Record<string, string>,
	alsoMarketplaces: (names: string) => `Marketplaces also named: ${names}`,
	alsoOthers: (names: string) => `Other businesses named: ${names}`,
	missedTitle: "Where AI names others, not you",
	missedSub: (missed: number, total: number, shown: number) =>
		`${missed} of ${total} questions got no answer that names you. ${shown === 1 ? "The one" : `The ${shown}`} your competitors win most:`,
	missedInstead: (names: string) => `Named instead: ${names}`,
	missedNone: "Every question got an answer that names you.",
	measured: (questions: number, readers: boolean, engines: string, country: string, date: string) =>
		`How we measured: ${questions} questions a ${readers ? "reader" : "buyer"} might ask, asked once each in ${engines} in ${country}, on ${date}. Visibility is the share of answers that name you, by your name or your site; competitors and sites are counted over the same answers. All the questions are listed below.`,
};

export const WINS = {
	question: {
		title: (question: string) => `Answer “${question}” on your site`,
		detailNames: (names: string, company: string) => `AI names ${names} for it, and not ${company}.`,
		detailNone: (company: string) => `None of the answers to it names ${company}.`,
		week: (page: string | null) =>
			page
				? `Write one page that answers it directly, the question as its heading and the answer in the first paragraph, and link it from ${page}.`
				: "Write one page that answers it directly, the question as its heading and the answer in the first paragraph.",
	},
	target: {
		guide: {
			title: (company, domain) => `Get ${company} reviewed or listed on ${domain}`,
			detail: (cited, answers) =>
				`A guide AI cites in ${cited} of ${answers} answers about your market. A listing or a review there gives it a source that names you.`,
			week: (company, domain) =>
				`Find the page on ${domain} that compares businesses like ${company}, and ask to be added or reviewed.`,
		},
		publication: {
			title: (_company, domain) => `Pitch ${domain} a story or an expert comment`,
			detail: (cited, answers) =>
				`A publication AI cites in ${cited} of ${answers} answers about your market. An article or a quote there is a source it trusts.`,
			week: (_company, domain) =>
				`Send ${domain}’s editors one short pitch: a figure or a story only your business has.`,
		},
		official: {
			title: (company, domain) => `Make sure ${domain} lists ${company} correctly`,
			detail: (cited, answers) =>
				`An official source AI cites in ${cited} of ${answers} answers. Your registrations, memberships and licences there are facts it repeats.`,
			week: (_company, domain) => `Look yourself up on ${domain}, and correct or complete your listing.`,
		},
		community: {
			title: (_company, domain) => `Answer questions about your market on ${domain}`,
			detail: (cited, answers) =>
				`A community AI cites in ${cited} of ${answers} answers. Helpful, open answers from your team are what gets quoted.`,
			week: (_company, domain) =>
				`Answer two open questions about your market on ${domain}, as your team and saying so.`,
		},
		reviews: {
			title: (company, domain) => `Check and answer what customers say about ${company} on ${domain}`,
			detail: (cited, answers) =>
				`A reviews site AI cites in ${cited} of ${answers} answers. What customers say there, and how you answer, is what it reads about you.`,
			week: (_company, domain) => `Reply to the latest reviews and complaints on ${domain}, and complete your profile.`,
		},
		other: {
			title: (company, domain) => `Get ${company} mentioned on ${domain}`,
			detail: (cited, answers) =>
				`AI cites it in ${cited} of ${answers} answers about your market. A mention or a listing there puts you in front of it.`,
			week: (_company, domain) => `Find out how businesses get mentioned on ${domain}, and ask.`,
		},
	} as Record<TargetKind | "other", TargetStep>,
	ownName: {
		title: "Put your name where AI already reads you",
		detail: (cited: number, company: string) =>
			`AI cited your pages in ${plural(cited, "answer", "answers")} without naming ${company}.`,
		week: "On the pages AI cites, say who you are: your brand name in the title, the first sentence and the headings.",
	},
	ownPages: {
		title: "Make your own pages easy to cite",
		detail: (cited: number, answers: number) => `Your site is cited in ${cited} of ${answers} answers.`,
		week: "Pick the three pages AI should cite: put the answer in the first paragraph, and add a short FAQ with this report’s questions.",
	},
	gap: {
		title: (rival: string) => `Close the gap on ${rival}`,
		detail: (rival: string, rivalNamed: number, company: string, named: number) =>
			`${rival} is named in ${rivalNamed} answers, ${company} in ${named}.`,
		week: (rival: string) => `Open ${rival}’s page for a question it wins, and list what it says that yours doesn’t.`,
	},
	weakest: {
		title: (engine: string) => `Look at what ${engine} says about your market`,
		detail: (named: number, answers: number, engines: string) =>
			`It names you in ${named} of ${answers} answers, the fewest of ${engines}.`,
		week: (engine: string) => `Ask ${engine} three of this report’s questions yourself, and note the sites it cites.`,
	},
	keep: {
		title: (company: string) => `Keep ${company} where it is`,
		detail: (named: number, answers: number) =>
			`AI names you in ${named} of ${answers} answers, alike in every AI tool.`,
		week: "Track this report’s questions every day: answers change as AI tools update.",
	},
};

export const QUESTIONS = {
	title: (n: number) => `The ${n} questions, and what each AI tool said`,
	subtitle: (domain: string, country: string, language: string, products: boolean) =>
		products
			? `Written from the main products on ${domain}, kept for how closely they match what you sell and how often people search for them, and asked in ${country}, in ${language}.`
			: `As asked in ${country}, in ${language}.`,
	summaryNone: (company: string, answers: number, total: number, engines: string, engineCount: number) => {
		const missing = total * engineCount - answers;
		const base =
			missing === 0
				? `${total} questions × ${plural(engineCount, "AI tool", "AI tools")}`
				: missing > 0
					? noAnswer(missing)
					: null;
		return `${company} wasn’t named in any of the ${total} questions: ${answers} answers from ${engines}${base ? ` (${base})` : ""}.`;
	},
	summary: (named: number, answers: number, questions: number, total: number, engines: string) =>
		`Named in ${questions} of the ${total} questions: in ${named} of the ${answers} answers from ${engines}.`,
	legendNamed: "Named you",
	legendMissed: "Answered, didn’t name you",
	legendNone: "No answer",
	colSearches: "Searches a month",
	instead: (name: string) => `Named instead: ${name}`,
	also: (name: string) => `Also named: ${name}`,
	groupNamed: (named: number, total: number) => `Named you in ${named} of ${total}`,
	winsTitle: "The questions your competitors win most",
	allTitle: "Every question, by what it is about",
	ungrouped: "Questions",
	/** A question's searches a month as Google Keyword Planner's ranges, never an exact count. */
	ranges: ["10–100", "100–1K", "1K–10K", "10K–100K", "100K+"] as readonly string[],
	/** A keyword Google gave 0 or no searches for: too few to report, not none. */
	low: "Low",
	searchesNote: (low: boolean) =>
		`Searches a month: Google searches a month for the question’s keyword in your country, as Google’s range. ${low ? "Low: too few searches for Google to report; questions" : "Questions"} people ask AI are longer than Google searches, so a keyword’s count undercounts them.`,
	groupCount: (n: number) => plural(n, "question", "questions"),
	related: "A need your buyers also have",
	growthKey: "The lighter marks are Google’s AI tools, in Growth.",
};

export const PLAN = {
	title: "Your findings, and what you’d do in week one",
	subtitle: (company: string) =>
		`Picked from ${company}’s results by fixed rules: what the report found, the first thing to do about it, and where CiteRank.com helps.`,
	weekOne: "Week one",
	inProduct: "In CiteRank.com",
	feature: {
		contentEditor: "Content Editor",
		citations: "Citations",
		siteAudit: "Site Audit",
		competitors: "Competitors",
		brandVisibility: "Visibility",
	} as Record<FeatureTag, string>,
	targetsTitle: "Where AI looks: sites you can get onto",
	targetsSub: "The sites AI cites in your answers, sorted by what you can do there.",
	targetKind: {
		guide: "Guides and comparisons",
		publication: "Publications",
		official: "Official sources",
		community: "Communities",
		reviews: "Reviews",
		other: "Sites AI cites",
	} as Record<TargetKind | "other", string>,
	targetsNone: "None cited",
	targetAnswers: (n: number) => plural(n, "answer", "answers"),
	targetsLeftOut: (names: string) =>
		`Left out: ${names}. A competitor’s site or a marketplace is no place to get onto.`,
	howTitle: "How the work gets done",
	approveTitle: "You approve each step",
	approveBody:
		"Agents start in Ask me first or Auto, ask before changes: a run that would change something shows Needs you and waits for your click. Nothing turns on by itself, and every change is in the Activity log, with Undo. In every plan.",
	autoTitle: "Or let agents publish on their own",
	autoBody:
		"In Full auto, with two switches an Admin turns on, chosen agents send or publish pages to your CMS without a click, 1 to 20 a day. A page that fails Quality or your brand facts still waits for you. In Growth.",
	examplePrompt: "A prompt CiteRank.com would track for you, every day:",
};

export const VALUE = {
	title: "What AI visits are worth, and the plans for this report",
	subtitle:
		"AI visits priced at what the same clicks cost in Google Ads, the two plans side by side, and how CiteRank.com helps.",
	demand: (searches: string, country: string, keywords: number) =>
		`Your questions’ keywords get about ${searches} Google searches a month in ${country} (${plural(keywords, "keyword", "keywords")} with a volume).`,
	cpcLine: (cpc: string, keywords: number, total: number) =>
		`Google Ads’ median cost per click for them: ${cpc} (${keywords} of ${total} keywords had one).`,
	colShare: "If AI sent you",
	colVisits: "AI visits a month",
	colAds: "Same clicks in Ads, a month",
	colYear: "A year",
	share: (pct: number) => `${pct}% of those searches`,
	buying: "Buying them",
	buyingBody: (visits: string, ads: string, year: string) =>
		`${visits} visits a month cost about ${ads} in Google Ads, every month: ${year} a year, bought again each month.`,
	earning: "Earning them",
	earningBody: (plan: string, price: string) =>
		`CiteRank.com ${plan} is ${price} a month. Pages AI tools cite keep sending visits for as long as they’re cited.`,
	cheap: (ads: string, plan: string, price: string) =>
		`Clicks are cheap in your market: these visits would cost about ${ads} a month in Ads, less than ${plan} at ${price}. What ads can’t buy is being the name AI recommends when your buyers ask.`,
	slow: "AI visits build over months: the first month is setup and the first pages, not visits yet.",
	noAds: (country: string) =>
		`Not enough ad data for your questions in ${country}: no visits are priced in this report.`,
	oddAds: (cpc: string, keywords: number) =>
		`The ad prices found for your keywords look wrong (a median of ${cpc} from ${plural(keywords, "keyword", "keywords")}): no visits are priced in this report.`,
	tableNote: "Scenarios, not a forecast: what these visits would cost in ads if AI answers sent them to you.",
	planTitle: "The plans for this report",
	planName: (plan: string) => `CiteRank.com ${plan}`,
	starterTag: "Matches this report",
	growthTag: "Adds more AI tools",
	perMonth: (price: string) => `${price}/month`,
	yearly: (price: string, off: number) => `or ${price} a year, paid yearly: ${off}% off`,
	starterMatch: (engines: string, headed: boolean) =>
		headed
			? `Tracks ${engines} every day: the AI tools this report’s visibility counts.`
			: `Tracks ${engines} every day.`,
	growthAdds: (engines: string) => `Adds ${engines} every day.`,
	planLimits: (prompts: number, brands: number) =>
		`${prompts} prompts tracked every day, ${plural(brands, "brand", "brands")}.`,
	aiIncluded: "AI usage included.",
	aiMore: (times: number) =>
		`${times}× the AI usage: more content opportunities and drafts, more agent runs and more Action Center suggestions every month.`,
	siteAudits: (pages: number) => `Site Audit: ${pages} pages a month.`,
	starterAgents: "Chat, and Agents in the Action Center: agents that ask before every change.",
	growthAgents: "Full auto: the agents you choose publish on their own.",
	mcpRead: "MCP: read your CiteRank.com data from AI tools.",
	mcpReadWrite: "MCP: read and write your CiteRank.com data from AI tools.",
	workTitle: "CiteRank.com does the work with you",
	work: [
		{
			title: "Chat",
			body: "Answers from your own CiteRank.com data, prepares this report’s week-one work and reads the files you add.",
		},
		{
			title: "Agents",
			body: "Ready-to-use agents and more than 700 skills: they run routine AI-visibility work on a schedule or when something changes.",
		},
		{ title: "MCP", body: "Use your CiteRank.com data from Claude, ChatGPT, Cursor and other AI tools." },
	],
	ctaTitle: "Measure your own questions",
	ctaBody: (prompts: number, engines: string, questions: number) =>
		`Start the free trial: Starter tracks ${prompts} prompts every day in ${engines}, so this report’s ${questions} questions and ${Math.max(prompts - questions, 0)} of your own fit in.`,
	steps: (domain: string, questions: number, country: string) => [
		`Add ${domain} as your brand: the setup wizard usually takes a few minutes.`,
		`Track this report’s ${questions} questions as prompts in ${country}, and add your own.`,
		"Open the Action Center after the first run: what to do next, ranked.",
	],
	scenarios:
		"Scenarios, not a forecast or a guarantee. AI Traffic in CiteRank.com measures your real AI visits once it’s set up.",
};
