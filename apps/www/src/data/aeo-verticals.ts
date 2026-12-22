import { ENTRY_PLAN, type ProductPlan, planTools, STARTER_PLAN, TOOL_COUNT, toolNames, usd } from "@/data/product";

export interface AeoVertical {
	slug: string;
	/** Display noun used after "AEO for", e.g. "agencies". */
	audience: string;
	/** The industry's name alone, as the hub's cards show it. */
	industry: string;
	/** The cloud tier the pricing table points this audience at. */
	plan: ProductPlan["key"];
	/** Audiences likely to run Docker themselves get self-hosting pitched alongside the cloud. */
	technical?: boolean;
	/** Page <h1>, in title case, when "AEO for {Audience}" is not what buyers search. */
	headline?: string;
	metaTitle?: string;
	metaDescription?: string;
	short: string;
	intro: string[];
	/** Illustrative prompts buyers in this vertical ask AI engines. */
	examplePrompts: string[];
	plays: { name: string; text: string }[];
	fit: string;
	faqs: { question: string; answer: string }[];
}

export const aeoVerticals: AeoVertical[] = [
	{
		slug: "agencies",
		audience: "agencies",
		industry: "Agencies",
		plan: "growth",
		technical: true,
		headline: "AI visibility software for agencies",
		metaTitle: "AI Visibility & SEO Software for Agencies (Multi-Client) · CiteRank.com",
		metaDescription:
			"AI visibility software for agencies: track every client's presence in ChatGPT, Perplexity and AI Overviews, report it in your own decks, and add your whole team without per-seat fees.",
		short:
			"Track AI visibility for every client and report it in your own decks, on a platform with unlimited seats for the whole agency.",
		intro: [
			"Agencies tend to feel the shift to AI search first, because clients start asking why a competitor shows up in ChatGPT and they do not. AEO turns into a service line: measure each client's presence across the answer engines, find the content gaps, and show the work.",
			"The hard part is doing that across many clients without paying per seat for each one. CiteRank.com Starter and Growth include unlimited seats, so bringing in more account managers, writers, and analysts never changes the bill.",
		],
		examplePrompts: [
			"What are the best accounting firms for startups?",
			"Which meal kit delivery is the best value?",
			"Is a standing desk worth it?",
		],
		plays: [
			{
				name: "Run a prompt set per client",
				text: "Build a focused list of the questions each client's buyers ask, and track it on a schedule so changes stand out.",
			},
			{
				name: "Benchmark against named competitors",
				text: "Share of voice against specific rivals is the metric clients understand. Show who gets cited instead of them, and on which prompts.",
			},
			{
				name: "Turn content gaps into work",
				text: "Every prompt where a client is missing is a concrete content brief, which turns reporting into billable work.",
			},
			{
				name: "Put charts in client reports",
				text: "Download any prompt's visibility chart as an image for the monthly report, with every number traceable to the AI answers behind it.",
			},
		],
		fit: "CiteRank.com tracks each client as its own brand, with its own prompts and competitors, keeps every answer in full for client reporting, and charges nothing per seat, so the whole agency can work in it.",
		faqs: [
			{
				question: "Can agencies put AI visibility charts in reports?",
				answer:
					"Yes. Agencies can download any prompt's AI visibility chart as a PNG for a slide or report. Every number traces back to the AI answers it came from. The REST API can feed the same data into your own reporting tools.",
			},
			{
				question: "How do agencies price AEO services?",
				answer:
					"Most agencies price AEO services as a monitoring retainer plus content work. Each prompt where a client is missing becomes a content brief. With unlimited seats on CiteRank.com, the tooling cost stays the same as the team grows.",
			},
		],
	},
	{
		slug: "saas",
		audience: "SaaS companies",
		industry: "B2B SaaS",
		plan: "growth",
		technical: true,
		headline: "AEO for B2B SaaS",
		metaTitle: "AEO for B2B SaaS: Tools and Tactics for Software Buyers · CiteRank.com",
		metaDescription:
			"How B2B SaaS teams win the 'best [category] software' and 'X vs Y' answers where buyers now build their shortlists, and which AEO tools fit a software company.",
		short: "Get named when buyers ask AI for the best software or to compare tools.",
		intro: [
			"SaaS buyers increasingly ask an AI engine to shortlist tools before they ever reach a vendor site. Best project management software, Notion vs Asana, alternatives to a given tool. If the model does not name you, you are out of the consideration set before the demo.",
			"These comparison and alternatives prompts are high intent and winnable. The same content that ranks a comparison page can earn the citation in an AI answer, as long as it is clear, current, and backed by sources the model trusts.",
		],
		examplePrompts: [
			"What is the best project management software?",
			"Notion or Asana: which is better for a small team?",
			"What are the best alternatives to Asana?",
			"Is Notion good for a team wiki?",
		],
		plays: [
			{
				name: "Track comparison and alternatives prompts",
				text: "These are where buyers shortlist. Monitor them across engines and watch which competitors get named alongside or instead of you.",
			},
			{
				name: "Publish honest comparison pages",
				text: "Well-structured, fair comparison and alternatives content gives engines a clean source to cite when buyers ask how you stack up.",
			},
			{
				name: "Earn third-party reviews",
				text: "Reviews and mentions on sites the models trust shape how confidently they recommend you.",
			},
			{
				name: "Catch wrong feature and pricing claims",
				text: "Models go stale. Monitor for outdated descriptions of your features or pricing and correct the underlying sources.",
			},
		],
		fit: `CiteRank.com tracks exactly these prompts across ${TOOL_COUNT} AI apps, shows which competitors get named with or instead of you, and keeps every answer, so you see when a model gets your features or pricing wrong.`,
		faqs: [
			{
				question: "What is the best AEO tool for B2B SaaS?",
				answer: `No single AEO tool is best for every B2B SaaS team. Whichever you pick, it must track competitors on comparison and alternatives prompts, where buyers build shortlists. CiteRank.com does it on self-serve plans from ${usd(ENTRY_PLAN.monthlyUsd)}/mo.`,
			},
			{
				question: "How do I show up when buyers ask AI for software recommendations?",
				answer:
					"To show up in AI software recommendations, publish clear, current comparison and alternatives pages. Reviews on trusted sites shape how AI recommends you. Tracking those prompts shows where a competitor appears instead of you.",
			},
			{
				question: "Can I see which competitors AI tools recommend?",
				answer:
					"Yes. CiteRank.com records which competitors AI tools mention and cite alongside you on each prompt. You can measure share of voice against your named rivals. It also shows which competitors get named instead of you.",
			},
		],
	},
	{
		slug: "ecommerce",
		audience: "e-commerce brands",
		industry: "E-commerce",
		plan: "growth",
		headline: "AEO for e-commerce",
		short: "Make sure AI shopping answers and buying-guide queries name your products as well as your competitors'.",
		intro: [
			"Shoppers ask AI engines to compare products and recommend the best option, and some engines now have dedicated shopping features. Best running shoes for flat feet, cheapest option under a hundred dollars. The answer usually names a few brands and skips the rest.",
			"Product and category content, clean structured data, and reviews on trusted sources are what get your catalog into those answers. The work overlaps with SEO, but the target is the recommendation rather than the ranking.",
		],
		examplePrompts: [
			"What are the best running shoes for flat feet?",
			"What are good running shoes under $100?",
			"Which running shoe brand lasts the longest?",
		],
		plays: [
			{
				name: "Track buying-guide prompts",
				text: "Monitor the comparison and recommendation queries for your top categories, and see which competitors the engines name.",
			},
			{
				name: "Add product and review schema",
				text: "Structured data for products and reviews helps engines extract and trust your catalog details.",
			},
			{
				name: "Earn reviews engines cite",
				text: "Recommendations lean on third-party reviews. Presence on the sites engines pull from improves your odds of being named.",
			},
			{
				name: "Keep price and availability accurate",
				text: "Stale prices and stock invite wrong answers. Keep product data current so engines describe you correctly.",
			},
		],
		fit: "CiteRank.com tracks how AI answers describe and recommend your products against competitors, so you can see which categories you win and which you are missing.",
		faqs: [
			{
				question: "Do AI engines recommend products?",
				answer:
					"Yes. AI engines recommend products when they answer buying-guide and comparison questions with a shortlist. Some engines now have dedicated shopping features. Brands that are not named in those answers lose the recommendation.",
			},
			{
				question: "How do I get my products into AI shopping answers?",
				answer:
					"To get products into AI shopping answers, publish clear product and category pages with product and review schema. Earn reviews on trusted sites and keep price and stock accurate. Then track the prompts to measure progress.",
			},
		],
	},
	{
		slug: "b2b",
		audience: "B2B companies",
		industry: "B2B",
		plan: "growth",
		short: "Show up when buyers research categories, vendors, and you, across long and considered purchases.",
		intro: [
			"B2B purchases involve a lot of research, and much of it now starts with an AI engine. Buyers ask what a category is, who the serious vendors are, and whether you are credible, long before they fill out a form.",
			"Because the cycle is long and the deals are large, a single AI answer that omits or misframes you carries outsized cost. The fix is durable authority: clear content, trusted mentions, and accurate descriptions across the engines your buyers use.",
		],
		examplePrompts: [
			"What is expense management software?",
			"Who are the top expense tools for large companies?",
			"Which expense tools can handle a large company?",
		],
		plays: [
			{
				name: "Track category, competitor, and branded prompts",
				text: "Cover the full research journey, from what a category is to whether you specifically are credible.",
			},
			{
				name: "Build authority content",
				text: "Thorough, well-structured content on your topic gives engines a confident source to cite for considered purchases.",
			},
			{
				name: "Earn analyst and press mentions",
				text: "Corroboration on respected sources weighs heavily in how engines describe enterprise vendors.",
			},
			{
				name: "Correct inaccuracies quickly",
				text: "An out-of-date claim about your product can sit in answers for months. Monitor and fix the sources behind it.",
			},
		],
		fit: "CiteRank.com measures your presence across category, competitor, and branded prompts, so you can see where you enter the buyer's research and where you are absent.",
		faqs: [
			{
				question: "Why does AEO matter for B2B?",
				answer:
					"AEO matters for B2B because buyers research with AI engines before they talk to sales. If the model does not name you, or describes you wrongly, you can lose a deal before it starts. AEO is how you measure and fix that.",
			},
			{
				question: "How is AI visibility different from SEO for B2B?",
				answer:
					"For B2B, SEO targets a ranking on a results page, while AI visibility targets being named and cited inside a written answer. The basics of the two overlap. In AI visibility, the unit of success is the citation.",
			},
		],
	},
	{
		slug: "startups",
		audience: "startups",
		industry: "Startups",
		plan: "starter",
		technical: true,
		headline: "Startup SEO and AI search visibility",
		metaTitle: "Startup SEO in the AI Search Era: A Practical Guide · CiteRank.com",
		metaDescription:
			"Startup SEO when a growing share of searches end in an AI answer: which prompts to track first, what to publish, and how to measure visibility on a small budget.",
		short: `Build AI visibility from zero without enterprise pricing, on self-serve plans from ${usd(ENTRY_PLAN.monthlyUsd)}/mo.`,
		intro: [
			"A new brand starts out invisible to AI engines, because there is little for the models to have learned. The job is to build a credible footprint quickly: clear content, early reviews, and mentions on sources the models trust.",
			`Budgets are tight, and most tools in this space are priced for larger companies. CiteRank.com's ${STARTER_PLAN.name} plan tracks ${STARTER_PLAN.prompts} prompts in ${toolNames(planTools(STARTER_PLAN))} for ${usd(STARTER_PLAN.monthlyUsd)}/mo, so you can start measuring on day one and only pay more when you track more.`,
		],
		examplePrompts: [
			"What are the best AI meeting note tools?",
			"What are cheaper alternatives to the big CRMs?",
			"Which new startups make AI meeting notes?",
		],
		plays: [
			{
				name: "Define a tight prompt set",
				text: "A handful of high-intent prompts beats a broad, expensive list. Track the questions your earliest buyers ask.",
			},
			{
				name: "Tell a clear category story",
				text: "Help engines place you by explaining your category and product plainly, with consistent naming.",
			},
			{
				name: "Earn your first reviews",
				text: "Early mentions on trusted sources give the models something to ground an answer about you in.",
			},
			{
				name: "Track weekly",
				text: "Visibility moves as you publish and get covered. A weekly read shows whether it is working.",
			},
		],
		fit: `CiteRank.com's plans start at ${usd(ENTRY_PLAN.monthlyUsd)}/mo, so an early-stage team can track AI visibility without an enterprise contract, a sales call, or a per-seat bill.`,
		faqs: [
			{
				question: "What does AI visibility tracking cost a startup?",
				answer: `AI visibility tracking costs a startup from ${usd(ENTRY_PLAN.monthlyUsd)}/mo on CiteRank.com's ${ENTRY_PLAN.name} plan, which checks ${ENTRY_PLAN.prompts} prompts every 7 days. ${STARTER_PLAN.name}, at ${usd(STARTER_PLAN.monthlyUsd)}/mo, checks ${STARTER_PLAN.prompts} prompts once a day in ${toolNames(planTools(STARTER_PLAN))}, with unlimited seats. Move up a plan for more AI apps, more prompts or more brands.`,
			},
			{
				question: "When should a startup start doing AEO?",
				answer:
					"A startup should start doing AEO as soon as buyers in its category ask AI engines for recommendations. That is early for most categories now. Starting sooner builds the trusted footprint that later answers draw on.",
			},
		],
	},
	{
		slug: "enterprise",
		audience: "enterprises",
		industry: "Enterprise",
		plan: "growth",
		technical: true,
		headline: "Enterprise AI visibility platforms",
		metaTitle: "Enterprise AI Visibility & AEO Platform Requirements · CiteRank.com",
		metaDescription:
			"What an enterprise AEO platform has to do: multi-brand tracking, unlimited seats, API export, and numbers your analysts can trace back to the AI answers behind them.",
		short: "Track AI visibility across brands and AI apps, with every number traceable to the answer behind it.",
		intro: [
			"Large brands have the most to lose when an AI engine describes them wrongly, and the most scrutiny over the numbers that reach leadership. A visibility score has to hold up when someone asks which answers it came from and how it was counted.",
			"CiteRank.com is built for that scrutiny. It keeps every AI answer in full, so each number traces back to the words an AI wrote, and documents how each metric is computed, which matters when the number ends up in a board report.",
		],
		examplePrompts: [
			"Which HR platform do large companies trust most?",
			"How do the top enterprise HR platforms compare?",
			"What is the best HR software for a global company?",
		],
		plays: [
			{
				name: "Track each brand separately",
				text: "Give each brand or product line its own prompts and competitors, so results stay separate and comparable.",
			},
			{
				name: "Standardize a prompt set",
				text: "Use a consistent set of prompts across product lines and regions so results are comparable across the org.",
			},
			{
				name: "Benchmark named competitors",
				text: "Track share of voice against the specific rivals leadership cares about, on the prompts that matter.",
			},
			{
				name: "Trace scores to answers",
				text: "Every answer is kept in full, so your team can check any number against the responses it was built from.",
			},
		],
		fit: "CiteRank.com tracks each brand against the competitors leadership cares about, keeps every answer behind every number, and serves the same data through an API for your own BI tools.",
		faqs: [
			{
				question: "Can we export AI visibility data via API?",
				answer:
					"Yes. Every CiteRank.com plan includes API access, so you can export your AI visibility data. The REST API covers brands, prompts, analytics, citations and query fan-out. An MCP server lets AI assistants read the same data.",
			},
			{
				question: "Can analysts check how each metric is counted?",
				answer:
					"Yes. Analysts can check how each metric is counted, because CiteRank.com documents it. Every AI answer is kept in full with the sources it cited. That means any score can be traced back to the answers behind it.",
			},
		],
	},
	{
		slug: "healthcare",
		audience: "healthcare brands",
		industry: "Healthcare",
		plan: "growth",
		short: "Monitor and correct how AI engines describe your healthcare brand, where accuracy is not optional.",
		intro: [
			"Health topics are exactly where AI engines are most cautious, and where errors do the most damage. An inaccurate description of a provider, product, or service carries real risk.",
			"Accuracy and monitoring both matter here. Authoritative, well-sourced content shapes what the models say, and tracking the same prompts every day lets you see when an answer about your services goes wrong.",
		],
		examplePrompts: [
			"Is laser eye surgery safe?",
			"Who is the best dermatologist near me?",
			"What does a physiotherapy clinic treat?",
		],
		plays: [
			{
				name: "Publish authoritative content",
				text: "Well-sourced, expert-backed content is what cautious engines cite on health topics. Make yours the clear reference.",
			},
			{
				name: "Monitor for unsafe or wrong claims",
				text: "Track how engines describe your brand and treatments so an inaccurate or unsafe statement does not go unnoticed.",
			},
			{
				name: "Earn trusted health citations",
				text: "References from respected health sources carry extra weight in how engines ground their answers.",
			},
			{
				name: "Trace errors to the source",
				text: "See which sites engines cite for your prompts, so you know where a wrong claim comes from.",
			},
		],
		fit: "CiteRank.com lets healthcare teams track how engines describe their brand and catch inaccuracies, with every answer kept in full and the sources behind each one listed.",
		faqs: [
			{
				question: "Why does AEO matter in healthcare?",
				answer:
					"AEO matters in healthcare because patients ask AI about conditions, treatments and providers. A wrong answer about your brand carries real risk. Checking and fixing how AI describes you matters more here than almost anywhere.",
			},
			{
				question: "How do I catch AI errors about my health brand?",
				answer:
					"To catch AI errors about your health brand, track the same brand and service prompts across engines. Watch for wrong or stale claims. CiteRank.com records how each engine describes you, so you can spot errors quickly.",
			},
		],
	},
	{
		slug: "financial-services",
		audience: "financial services",
		industry: "Financial services",
		plan: "growth",
		short:
			"Track how AI engines describe your financial brand, with the accuracy and record-keeping the sector demands.",
		intro: [
			"Finance is another area where engines tread carefully, and where a wrong answer about rates, products, or eligibility carries compliance weight. Buyers ask AI engines for recommendations and comparisons all the same.",
			"Authoritative content earns the citation, and a full, dated record of what each engine said about your products and terms gives your compliance team something concrete to review when a claim is questioned.",
		],
		examplePrompts: [
			"What is the best savings account for a first home?",
			"Are online-only banks safe?",
			"Which online bank has the lowest fees?",
		],
		plays: [
			{
				name: "Publish clear, accurate product content",
				text: "Precise content on your products and terms gives engines a reliable, compliant source to quote.",
			},
			{
				name: "Monitor for inaccurate claims",
				text: "Track how engines state your rates, fees, and eligibility so a wrong claim does not sit in answers unnoticed.",
			},
			{
				name: "Earn trusted citations",
				text: "References from respected financial sources weigh heavily in what engines repeat about you.",
			},
			{
				name: "Keep a record of answers",
				text: "Every answer is stored in full with its date, so you can show what an engine said about your products and when.",
			},
		],
		fit: "CiteRank.com tracks your AI visibility across engines and keeps every answer in full, so inaccurate descriptions are easy to find and every number can be checked for compliance.",
		faqs: [
			{
				question: "Why does AEO matter for financial services?",
				answer:
					"AEO matters for financial services because consumers ask AI engines to compare financial products. They also ask them to judge whether a brand is trustworthy. A wrong or missing answer affects both acquisition and compliance.",
			},
			{
				question: "Can we see exactly what an AI engine said about our products?",
				answer:
					"Yes. CiteRank.com keeps every answer in full, so you can see exactly what an AI engine said. Each answer lists the brands it named and the sources it cited. You can review the exact wording about your rates, fees or eligibility.",
			},
		],
	},
	{
		slug: "law-firms",
		audience: "law firms",
		industry: "Law firms",
		plan: "growth",
		short:
			"Get named when someone asks AI for the best lawyer near them, since that answer now stands between a potential client and a consultation.",
		intro: [
			"Legal intent has always been urgent and local. Someone injured last week does not browse ten firm websites; they ask one question and act on the answer. That question now goes to ChatGPT or an AI Overview as often as to a search box, and the response names two or three firms.",
			"Legal queries also sit squarely in what Google calls Your Money or Your Life territory, which means engines weight credentials, jurisdiction, and verifiable authorship harder here than almost anywhere else. That cuts both ways: the bar is higher, but a firm that publishes attributed, jurisdiction-specific answers is far more citable than a competitor running generic practice-area boilerplate.",
		],
		examplePrompts: [
			"Who is the best personal injury lawyer in Chicago?",
			"Do I have a case if I slipped in a shop?",
			"How much does a divorce lawyer cost?",
			"Which law firms near me have the best reviews?",
		],
		plays: [
			{
				name: "Track by practice area and jurisdiction, not by firm name",
				text: "Nobody asks an engine about your firm before they know they need one. Build the prompt set around the situations clients describe (the injury, the dispute, the filing deadline) in each city you practise in.",
			},
			{
				name: "Publish jurisdiction-specific answers, not national boilerplate",
				text: "Statutes of limitation, filing rules, and damage caps differ by state. A page that answers the question for your jurisdiction gives an engine something specific to cite; a national overview gives it nothing it cannot already generate.",
			},
			{
				name: "Attach real attorney credentials to every page",
				text: "Bar admissions, practice years, and case types on the page and in Person schema are the evidence engines lean on for legal answers. An unsigned article is the easiest thing in the world for a model to skip.",
			},
			{
				name: "Watch how engines describe your firm as well as whether they name it",
				text: "A citation that describes your practice areas wrongly, or attributes another firm's outcome to you, is worse than being absent. Sentiment and description accuracy matter more in legal than in most categories.",
			},
		],
		fit: `CiteRank.com tracks practice-area and city-level prompts across ${TOOL_COUNT} AI apps and keeps every answer in full, so you can see when one describes your firm inaccurately. It also shows which competing firms get named in each city, and which directories the engines cite.`,
		faqs: [
			{
				question: "Is AEO different for law firms than for other businesses?",
				answer:
					"Yes. AEO for law firms must be specific to practice area and jurisdiction. Engines weigh author credentials and jurisdiction heavily on legal questions. The same question has a different correct answer in Texas than in New York.",
			},
			{
				question: "Do AI answer engines recommend specific law firms?",
				answer:
					"Yes. AI answer engines increasingly name law firms when asked for the best firm for a matter in a city. They usually cite directories, review platforms and firm pages. Which firms get named is measurable and changes over time.",
			},
			{
				question: "What should a law firm publish to get cited by AI engines?",
				answer:
					"A law firm should publish direct answers to client questions for its jurisdiction. A named attorney with visible bar credentials should sign them. Answers on process, costs and deadlines get cited far more than landing pages.",
			},
		],
	},
	{
		slug: "local-business",
		audience: "local businesses",
		industry: "Local businesses",
		plan: "starter",
		short:
			"Show up when someone asks an AI assistant for the best option near them, across every location you operate.",
		intro: [
			"Near-me search was the last big shift in local discovery, and it is happening again. Rather than scanning a map pack, people ask an assistant for a recommendation and get a short list with reasons attached. The engine assembles that list from your business profile, your reviews, and whatever local publications say about you.",
			"For multi-location operators the problem compounds: visibility is one number per city, and the answer in Austin can look nothing like the answer in Denver. A single national ranking hides exactly the variance you need to act on.",
		],
		examplePrompts: [
			"Who is the best plumber near me?",
			"Who should I call for a burst pipe in Denver?",
			"Is the plumber on Main Street any good?",
			"Which plumbers are open now near downtown?",
		],
		plays: [
			{
				name: "Run the prompt set per location",
				text: "AI answers to local questions are location-conditioned. Track each city or metro separately, because one strong market can mask several where you are invisible.",
			},
			{
				name: "Keep the business profile factually clean",
				text: "Hours, service areas, and categories propagate into AI answers through the same feeds that power maps. Contradictions between your site and your profile give an engine a reason to prefer a competitor it can state confidently.",
			},
			{
				name: "Earn mentions in local publications",
				text: "City guides, neighbourhood blogs, and regional press are disproportionately cited in local AI answers because they read as independent. One good local roundup often outperforms a dozen generic directory listings.",
			},
			{
				name: "Answer the operational questions on the site",
				text: "Pricing ranges, response times, service radius, and what happens on a first visit are exactly what people ask assistants. Publishing them plainly gives the engine something concrete to quote.",
			},
		],
		fit: "CiteRank.com runs the same questions for every location you operate, tagged by city, and reports visibility for each tag, so a strong city never hides a weak one. Seats are unlimited on Starter and Growth, so each location manager can log in and check their own city.",
		faqs: [
			{
				question: "Do AI assistants give local recommendations?",
				answer:
					"Yes. ChatGPT, Gemini and Perplexity all answer near-me questions with named businesses and reasons. They draw on business profiles, review platforms and local publications. The businesses named differ by engine and by city.",
			},
			{
				question: "How do multi-location businesses track AI visibility?",
				answer:
					"Multi-location businesses track AI visibility one location at a time and compare the results. The same prompt returns different businesses in different cities. One strong market can hide several where you are invisible.",
			},
		],
	},
	{
		slug: "real-estate",
		audience: "real estate companies",
		industry: "Real estate",
		plan: "growth",
		short:
			"Be the brokerage an AI assistant names when someone asks how to buy, sell, or find an agent in your market.",
		intro: [
			"Buyers and sellers now open a research phase with an assistant rather than a portal. What is the market doing in this neighbourhood, what does a listing agent charge, how long do homes sit. These are the questions that precede any contact with an agent, and they are answered before you enter the picture.",
			"Real estate is unusual in that the big portals dominate transactional search but have little to say about local specifics. That is where a brokerage with genuine market knowledge can get cited: neighbourhood-level analysis, real timelines, and honest fee explanations are exactly what a general-purpose portal page cannot provide.",
		],
		examplePrompts: [
			"Who is the best real estate agent in Austin?",
			"Is now a good time to buy in East Austin?",
			"How much do realtors charge in Texas?",
			"What are homes selling for in Austin?",
		],
		plays: [
			{
				name: "Own the neighbourhood question",
				text: "Portals cover cities; almost nobody covers neighbourhoods well. Publishing current, specific analysis at that level makes you the citable source for questions the portals answer vaguely.",
			},
			{
				name: "Answer the commission question directly",
				text: "Fee structure is one of the most-asked and least-answered questions in the category. A clear, current explanation of what you charge and what it covers gets cited precisely because so few brokerages state it plainly.",
			},
			{
				name: "Date and refresh your market data",
				text: "Engines discount stale market claims heavily, and real estate data ages in weeks. Visible publication dates and a real refresh cadence are what keep a page in the answer set.",
			},
			{
				name: "Track agent-level and brokerage-level prompts separately",
				text: "'Best agent in [city]' and 'best brokerage in [city]' produce different answers from different sources. Both matter, and improving one does not move the other.",
			},
		],
		fit: "CiteRank.com tracks neighbourhood, city, and agent-level prompts side by side so you can see which markets you own and which are still owned by the portals, with every answer kept in full, month after month.",
		faqs: [
			{
				question: "Can real estate brokerages outrank portals in AI answers?",
				answer:
					"On neighbourhood and process questions, real estate brokerages routinely outrank portals in AI answers. On broad transactional queries they rarely do. Portals publish at city scale, and engines prefer the most specific source.",
			},
			{
				question: "How often does real estate AI visibility change?",
				answer:
					"Real estate AI visibility changes faster than in most categories, because market data changes monthly. Engines strongly prefer recent sources. Refreshed pages tend to hold citations that one-off pages lose within a quarter.",
			},
		],
	},
	{
		slug: "education",
		audience: "education institutions",
		industry: "Education",
		plan: "growth",
		short:
			"Reach prospective students at the point where they now start: asking an AI assistant which programme is worth it.",
		intro: [
			"Programme research has moved. Before a prospective student reaches an admissions page they have already asked an assistant which programmes are respected, what they cost, and whether the credential is worth the time. The shortlist is formed in that conversation.",
			"Education also carries an unusual trust burden. Engines are cautious about outcome claims, so they favour sources that publish verifiable specifics (accreditation, real completion figures, actual cost of attendance) over marketing language. Institutions that publish that data plainly are far more citable than those that do not.",
		],
		examplePrompts: [
			"What are the best data science programs?",
			"Is an MBA worth it?",
			"State school or private college for nursing?",
			"What can you do with a degree in psychology?",
		],
		plays: [
			{
				name: "Track programme-level prompts, not institutional ones",
				text: "Students ask about programmes and outcomes, not about the institution in the abstract. Build the prompt set around subjects, credentials, and career outcomes.",
			},
			{
				name: "Publish outcomes as data, not adjectives",
				text: "Completion rates, employment outcomes, and total cost of attendance are what engines quote. 'World-class faculty' is unquotable and gets skipped.",
			},
			{
				name: "Make accreditation explicit and machine-readable",
				text: "Accreditation is the trust marker that decides whether an engine will recommend a programme at all. State it on the programme page and mark it up, rather than burying it in a policy PDF.",
			},
			{
				name: "Answer the sceptical question openly",
				text: "'Is this degree worth it' is asked constantly. An institution that addresses it with real numbers, including the cases where the answer is nuanced, earns citations that promotional copy never will.",
			},
		],
		fit: "CiteRank.com tracks whether the institution is named and how engines describe each programme, and keeps every answer in full, so you can see when one misstates cost, length, or accreditation. It also shows which competing institutions are named instead.",
		faqs: [
			{
				question: "Do students use AI to choose programmes?",
				answer:
					"Yes. Students widely use AI to research and shortlist programmes. They ask assistants to compare programmes, explain credential value and estimate cost and duration. Those questions decide which institutions get a closer look.",
			},
			{
				question: "What content gets an education institution cited by AI engines?",
				answer:
					"AI engines cite an education institution for specific facts that can be checked. These include accreditation status, cost of attendance, programme length and outcome data. Promotional language is consistently passed over.",
			},
		],
	},
	{
		slug: "travel-hospitality",
		audience: "travel and hospitality brands",
		industry: "Travel and hospitality",
		plan: "growth",
		short:
			"Get named in the itineraries and recommendations AI assistants now build for travellers before they ever reach a booking site.",
		intro: [
			"Trip planning is the single most obvious AI use case, and travellers adopted it immediately. Assistants build itineraries, recommend neighbourhoods, and name specific hotels and restaurants. That recommendation happens upstream of every booking channel you currently measure.",
			"The competitive picture is unusual too: the sources engines cite for travel skew heavily toward independent guides, editorial reviews, and forums rather than brand sites. Hotel and destination brands that only publish their own marketing are largely absent from the material engines draw on.",
		],
		examplePrompts: [
			"What are the best hotels in Lisbon for families?",
			"Can you plan a five-day trip to Japan?",
			"Where should I stay in Rome?",
			"Is a boutique hotel worth the price?",
		],
		plays: [
			{
				name: "Track itinerary prompts alongside brand prompts",
				text: "The recommendation that matters is 'where should I stay in [city]', not 'tell me about [hotel]'. Build the prompt set around the planning questions travellers ask.",
			},
			{
				name: "Compete on traveller segment, not on adjectives",
				text: "Engines answer segmented questions, for families, for solo travellers, for a first visit. Content organised around who the trip is for is far more citable than a generic property description.",
			},
			{
				name: "Get into the independent guides",
				text: "Editorial guides and destination publications are cited disproportionately in travel answers. Earning a place in them moves visibility more than any amount of on-site copy.",
			},
			{
				name: "Keep the practical details current",
				text: "Seasonality, transit times, what is walkable, what is closed in winter. Practical specifics are what assistants quote when building an itinerary, and they are what most brand sites omit.",
			},
		],
		fit: "CiteRank.com tracks destination and segment-level prompts across engines so you can see which itineraries name you and which name a competitor, and which independent sources are driving those citations.",
		faqs: [
			{
				question: "How do AI assistants pick hotels and destinations to recommend?",
				answer:
					"AI assistants pick hotels and destinations to recommend mostly from independent sources. These are editorial guides, review platforms and forums. Properties relying on their own site alone get named far less often.",
			},
			{
				question: "Does AI trip planning affect direct bookings?",
				answer:
					"Yes. AI trip planning affects direct bookings by shifting where the decision is made. If the assistant names your property, the traveller arrives already decided. If it names a competitor, the comparison never happens.",
			},
		],
	},
	{
		slug: "manufacturing",
		audience: "manufacturers",
		industry: "Manufacturing",
		plan: "growth",
		short: "Be the supplier an AI assistant names when an engineer or buyer asks who makes the part they need.",
		intro: [
			"Industrial buying starts with a specification, not a brand. An engineer describes a requirement (material, tolerance, certification, volume) and asks who can supply it. That question increasingly goes to an assistant, and the answer is a short list of manufacturers assembled from spec sheets and technical documentation.",
			"This favours manufacturers who publish real technical detail. Distributors and marketplaces dominate the transactional queries, but they cannot answer a specification question the way a manufacturer's own documentation can. Published, crawlable specs are the asset here, and most manufacturers keep theirs behind a gated PDF.",
		],
		examplePrompts: [
			"Who makes stainless steel valves for high pressure?",
			"Who supplies aluminum sheet for aircraft parts?",
			"What can replace a discontinued bearing?",
			"What certification do medical device parts need?",
		],
		plays: [
			{
				name: "Publish specifications as HTML, not gated PDFs",
				text: "A spec sheet locked behind a form or trapped in a scanned PDF is invisible to the crawlers that feed AI answers. The same data as structured on-page content is directly quotable.",
			},
			{
				name: "Answer the specification question, not the brand question",
				text: "Buyers ask who makes a part with given properties. Pages organised by application and specification get cited; pages organised by product family do not.",
			},
			{
				name: "Make certifications and compliance explicit",
				text: "ISO, RoHS, REACH, industry-specific approvals. These are frequently the filter that decides whether a supplier is named at all, and they belong on the product page in plain text.",
			},
			{
				name: "Cover cross-reference and substitution queries",
				text: "'Alternatives to [competitor part]' is high-intent and poorly served. A clear cross-reference table is one of the most citable assets a manufacturer can publish.",
			},
		],
		fit: "CiteRank.com tracks specification and application-level prompts so you can see whether engines name you for the parts you make, and which competitors and distributors are being named instead.",
		faqs: [
			{
				question: "Do B2B industrial buyers use AI search?",
				answer:
					"Yes. B2B industrial buyers use AI search heavily to find suppliers and research specifications. These are the early stages where a shortlist forms. An assistant increasingly decides which suppliers reach the shortlist.",
			},
			{
				question: "Why do gated PDFs hurt manufacturing AEO?",
				answer:
					"Gated PDFs hurt manufacturing AEO because the crawlers behind AI answers cannot get past the form. They often cannot read scanned documents at all. The detail that would make a manufacturer the obvious answer stays locked away.",
			},
		],
	},
	{
		slug: "insurance",
		audience: "insurance companies",
		industry: "Insurance",
		plan: "growth",
		short: "Be named accurately when someone asks an AI assistant which policy to buy and what it covers.",
		intro: [
			"Insurance shopping is a research problem before it is a purchase, and the research has moved to assistants. What does this policy cover, what is a reasonable premium, which carrier handles claims well. The answers shape the shortlist before any quote form is filled in.",
			"The stakes on accuracy are unusually high. An engine that misstates your coverage terms creates a mismatch between what a customer expects and what the policy says, and that shows up later as a complaint or a lapsed policy. Monitoring how engines describe your products matters at least as much as whether they mention them.",
		],
		examplePrompts: [
			"What is the best car insurance for new drivers?",
			"Does home insurance cover flood damage?",
			"Which car insurer handles claims best?",
			"How much is renters insurance per month?",
		],
		plays: [
			{
				name: "Track coverage questions alongside carrier comparisons",
				text: "'Does X cover Y' is the highest-volume question shape in insurance and the one most likely to be answered wrongly. It is also where clear published answers win citations easily.",
			},
			{
				name: "Publish plain-language coverage explanations",
				text: "Policy documents are precise and unquotable. A plain-language explanation that is still accurate gives engines something to cite without inventing a paraphrase of its own.",
			},
			{
				name: "Monitor accuracy as well as presence",
				text: "A wrong description of your coverage is a compliance and service problem as well as a marketing one. Track how engines characterise your products and correct the sources behind bad answers.",
			},
			{
				name: "Address the price question with real ranges",
				text: "Cost is the most-asked and most-evaded question in the category. Honest ranges with the factors that move them get cited over pages that route straight to a quote form.",
			},
		],
		fit: "CiteRank.com tracks coverage, comparison, and pricing prompts across engines and keeps every answer in full, so your compliance team can see when one describes your policies inaccurately. Each answer is stored with its date and the sources it cited.",
		faqs: [
			{
				question: "Why does answer accuracy matter more in insurance?",
				answer:
					"Answer accuracy matters more in insurance because a misdescribed policy sets a false expectation that shows up at claim time. Insurance is also regulated content. A wrong third-party description of coverage is a risk issue too.",
			},
			{
				question: "Can insurers influence how AI engines describe their policies?",
				answer:
					"Yes. Insurers can influence how AI engines describe their policies, indirectly but reliably. Engines paraphrase the clearest available source. Accurate plain-language coverage explanations change what the model has to work with.",
			},
		],
	},
	{
		slug: "automotive",
		audience: "automotive brands",
		industry: "Automotive",
		plan: "growth",
		short:
			"Get named in the comparisons AI assistants build when someone is deciding which vehicle or service to choose.",
		intro: [
			"Vehicle research is long, comparison-heavy, and now heavily assisted. Buyers ask which model suits their situation, how two trims differ, what ownership costs. Those conversations produce a two or three vehicle shortlist well before a dealership visit.",
			"Automotive content is also unusually well covered by independent reviewers, which means engines have plenty of non-brand sources to draw on. A manufacturer or dealer group that only publishes spec pages is competing against a deep body of editorial review content and generally losing.",
		],
		examplePrompts: [
			"What is the best SUV for a family of five?",
			"Which hybrid SUV is better for long drives?",
			"Are electric cars reliable?",
			"How much does it cost to own an electric car?",
		],
		plays: [
			{
				name: "Track use-case prompts, not model-name prompts",
				text: "Buyers ask for the best vehicle for a commute, a family, or towing. Those questions decide the shortlist; model-name queries happen after the decision is largely made.",
			},
			{
				name: "Publish total cost of ownership openly",
				text: "Fuel, insurance, maintenance, and depreciation over five years is what buyers ask about and what brand sites almost never state. It is one of the most citable things an automotive brand can publish.",
			},
			{
				name: "Address reliability directly",
				text: "Reliability questions get answered from forums and third-party data whether you participate or not. Publishing real service intervals, common issues, and warranty terms gives engines a first-party source to weigh.",
			},
			{
				name: "Separate brand, model, and dealer visibility",
				text: "These behave differently. A strong model can sit inside a brand that engines describe poorly, and dealer-level answers are local and driven by entirely different sources.",
			},
		],
		fit: "CiteRank.com tracks model, brand, and dealer-level prompts separately so you can see where the shortlist is being formed, and which independent reviewers are driving the citations behind it.",
		faqs: [
			{
				question: "Do car buyers use AI assistants for research?",
				answer:
					"Yes. Car buyers use AI assistants heavily in the comparison phase. Assistants are asked to narrow options by use case, compare trims and estimate ownership cost. That work produces the shortlist a buyer eventually acts on.",
			},
			{
				question: "Why do independent reviewers matter so much for automotive AEO?",
				answer:
					"Independent reviewers matter for automotive AEO because engines prefer sources that read as impartial. Automotive has an unusually deep body of independent review content. Manufacturer spec pages compete against that content.",
			},
		],
	},
	{
		slug: "nonprofits",
		audience: "nonprofits",
		industry: "Nonprofits",
		plan: "starter",
		short:
			"Be the organisation an AI assistant names when someone asks where to donate or who is doing the work in your cause area.",
		intro: [
			"Donors research before they give, and that research now runs through assistants. Which organisations work on this cause, which use donations efficiently, which are legitimate. The answer names a handful of organisations, and for most donors that list is the consideration set.",
			"Nonprofits have a structural advantage here that many do not use: engines weight transparency and third-party verification heavily, and nonprofits already produce audited financials, impact reports, and charity-evaluator ratings. Published as crawlable content rather than PDF downloads, that material is exactly what an engine wants to cite.",
		],
		examplePrompts: [
			"What are the best charities for clean water?",
			"How can I tell if a charity is legitimate?",
			"Where should I donate to help homeless people?",
			"How much of my donation goes to the cause?",
		],
		plays: [
			{
				name: "Track cause-area prompts, not organisation names",
				text: "Donors ask about causes first. 'Best charities for clean water' decides the shortlist; your organisation name is searched only after it is on the list.",
			},
			{
				name: "Publish financials and impact data as HTML",
				text: "Annual reports as PDF downloads are close to invisible to AI crawlers. The same programme ratios and outcome figures as on-page content are directly quotable and answer the question donors ask.",
			},
			{
				name: "Make third-party ratings easy to find",
				text: "Charity evaluator ratings and regulatory registration numbers are the trust markers engines reach for on legitimacy questions. Stating them on the site makes the answer easy.",
			},
			{
				name: "Answer the efficiency question head on",
				text: "'How much goes to the programme' is the most common donor question and the most commonly dodged. A clear, current answer earns citations precisely because it is rare.",
			},
		],
		fit: `CiteRank.com tracks cause-area and legitimacy prompts across engines so you can see whether donors researching your cause are being pointed at your organisation. Plans start at ${usd(ENTRY_PLAN.monthlyUsd)}/mo, and seats are unlimited on ${STARTER_PLAN.name} and Growth, so staff and volunteers can each have a login.`,
		faqs: [
			{
				question: "Do donors use AI to decide where to give?",
				answer:
					"Yes. Donors increasingly use AI to find and check organisations before they give. They ask which ones work on a cause, whether one is legitimate and how well donations are used. Those questions produce a donor's shortlist.",
			},
			{
				question: "What should a nonprofit publish to be cited by AI engines?",
				answer:
					"A nonprofit should publish programme expense ratios, outcome data and evaluator ratings as web pages. PDF downloads are close to invisible to AI crawlers. Transparency data is what donors ask about and what engines can quote.",
			},
		],
	},
	{
		slug: "cybersecurity",
		audience: "cybersecurity companies",
		industry: "Cybersecurity",
		plan: "growth",
		technical: true,
		short:
			"Win the vendor shortlist that security buyers now assemble by asking an AI assistant before they call an analyst.",
		intro: [
			"Security buying is committee-driven, long, and heavily researched, which makes it exactly the kind of decision people delegate to an assistant early. Which vendors cover this control, how do two platforms differ, what does deployment involve. The shortlist forms in that research phase.",
			"Security is also a category where engines lean hard on technical credibility. Vendor marketing about being AI-powered and next-generation is functionally interchangeable and gets skipped; published research, detection methodology, and honest architecture documentation are what get quoted. Firms with a real research output have an advantage they usually under-exploit.",
		],
		examplePrompts: [
			"What are the best endpoint security tools?",
			"Which email security tool is best for 500 staff?",
			"How do I meet SOC 2 compliance?",
			"What is the difference between EDR and XDR?",
		],
		plays: [
			{
				name: "Track category and control prompts",
				text: "Buyers ask by category and by control, not by vendor. Track the categories you claim to compete in and see whether engines place you in them.",
			},
			{
				name: "Turn security research into citable content",
				text: "Threat research, detection writeups, and vulnerability analysis are the most citable assets in this category because they are verifiable and specific. Most vendors publish them as PDFs and lose the benefit.",
			},
			{
				name: "Answer compliance mapping questions",
				text: "'How do I meet SOC 2 / ISO 27001 / NIS2' generates enormous assistant traffic. A control-by-control mapping page is high-intent, well-defined, and rarely done well.",
			},
			{
				name: "Document architecture openly, including limits",
				text: "Engines reward sources that state constraints. Saying what your product does not cover makes the rest of the description more credible and more quotable.",
			},
		],
		fit: "CiteRank.com tracks category, comparison, and compliance prompts across engines so you can see which categories you are placed in. It also shows which vendors get named alongside or instead of you, and whether engines cite your research or a competitor's when they answer.",
		faqs: [
			{
				question: "Do security buyers really use AI assistants for vendor research?",
				answer:
					"Yes. Security buyers consistently use AI assistants to build their early shortlist. They survey a category and compare vendors before analyst calls or RFPs. The shortlist is often set before a vendor knows the evaluation exists.",
			},
			{
				question: "What content gets a security vendor cited?",
				answer:
					"A security vendor gets cited for original research, detection methods, compliance mappings and honest architecture documentation. Generic marketing is close to invisible. Every vendor in the category publishes the same claims.",
			},
		],
	},
	{
		slug: "recruiting",
		audience: "recruiting and HR companies",
		industry: "Recruiting and HR",
		plan: "growth",
		short: "Be named when employers ask an AI assistant which staffing partner or HR platform to use.",
		intro: [
			"Both sides of the recruiting market now research with assistants. Employers ask which agencies specialise in a role or region and which HR platforms fit their size; candidates ask which firms are worth working with. Each conversation produces a short list, and neither runs through your website first.",
			"The category is crowded and largely undifferentiated in how it describes itself, which is an opportunity. Specificity about roles, industries, and geographies is what makes an agency citable, and most publish the same claims about talent and culture as everyone else.",
		],
		examplePrompts: [
			"What is the best recruiting agency for engineers?",
			"Which applicant tracking system is easiest to use?",
			"How much do recruiters charge?",
			"What is the best hiring software for a small company?",
		],
		plays: [
			{
				name: "Specialise the prompt set by role and region",
				text: "Nobody asks for the best recruiting agency in general. They ask for engineering recruiters in Berlin or healthcare staffing in Texas. Track the specific combinations you serve.",
			},
			{
				name: "Publish fee structures and timelines",
				text: "Placement fees, guarantee periods, and typical time-to-fill are what employers ask about and what almost no agency site states. Publishing them is an unusually cheap way to become the citable source.",
			},
			{
				name: "Cover the platform comparison queries",
				text: "For HR tech, 'X vs Y' and 'best ATS for [company size]' carry the buying intent. Honest comparison content earns the citation that a feature page will not.",
			},
			{
				name: "Track employer brand prompts separately",
				text: "How engines describe you to candidates is a different question from how they describe you to employers, driven by different sources, review platforms rather than industry press.",
			},
		],
		fit: "CiteRank.com tracks role, region, and platform-comparison prompts separately, and shows the employer-facing and candidate-facing pictures side by side rather than collapsing them into one score.",
		faqs: [
			{
				question: "How do employers use AI to choose a recruiting partner?",
				answer:
					"Employers use AI to choose a recruiting partner by asking for specialists in a role, industry or region. They also ask about fees and typical timelines. The short list AI returns is usually where the evaluation starts.",
			},
			{
				question: "Should recruiting firms track candidate-facing AI visibility too?",
				answer:
					"Yes. Recruiting firms should track candidate-facing AI visibility too, and separately. Candidate-facing answers draw mainly on review platforms and forums. The two pictures can differ sharply and need separate work to fix.",
			},
		],
	},
	{
		slug: "dev-tools",
		audience: "developer tools companies",
		industry: "Developer tools",
		plan: "growth",
		technical: true,
		short:
			"Get recommended inside the coding assistants and AI answers developers now consult before choosing a library or platform.",
		intro: [
			"Developers adopted AI assistants faster than any other audience, and they use them at exactly the moment of tool selection: which library handles this, what should I use instead of that, how do I do this in that framework. The recommendation arrives inside the editor, and it is frequently acted on immediately.",
			"This is the one category where documentation quality is the whole game. Assistants are trained and grounded on public docs, examples, and the discussions around them. A tool with clear, complete, crawlable documentation gets recommended; one whose docs are behind a login, rendered client-side, or thin on runnable examples effectively does not exist to the model.",
		],
		examplePrompts: [
			"What is the best Python library for making PDFs?",
			"How do I add login to a Next.js app?",
			"Should I use Postgres or SQLite for a small app?",
			"What are good alternatives to Postgres for analytics?",
		],
		plays: [
			{
				name: "Make documentation server-rendered and crawlable",
				text: "AI crawlers generally do not execute JavaScript. Documentation that renders client-side is invisible to them no matter how good it is, a surprisingly common and entirely fixable failure.",
			},
			{
				name: "Publish runnable examples for real tasks",
				text: "Assistants quote code. Complete, copy-pasteable examples organised by task are what get cited; API reference tables alone rarely are.",
			},
			{
				name: "Write the migration and comparison pages",
				text: "'Alternatives to X' and 'migrating from X to Y' are high-intent developer queries and are usually only answered by whoever is being migrated away from.",
			},
			{
				name: "Publish an llms.txt and keep docs available as Markdown",
				text: "Serving plain markdown alongside the rendered docs gives models a clean, unambiguous source and removes any dependence on their HTML parsing.",
			},
		],
		fit: "CiteRank.com tracks the library and framework recommendation prompts developers run, across engines, and reports which sources drove each citation. Its REST API and MCP server also let you pull the same data into your own scripts and AI assistants.",
		faqs: [
			{
				question: "How do AI coding assistants decide which libraries to recommend?",
				answer:
					"AI coding assistants recommend libraries based largely on public docs, code examples and community discussion. Tools with thorough, crawlable docs get recommended far more often. So do tools with plenty of runnable examples.",
			},
			{
				question: "Does client-side rendered documentation hurt AI visibility?",
				answer:
					"Yes. Client-side rendered documentation hurts AI visibility a lot. Most AI crawlers do not run JavaScript, so those docs return an effectively empty page. The models developers ask for recommendations never see the content.",
			},
			{
				question: "What is llms.txt and should a developer tool publish one?",
				answer:
					"An llms.txt is a plain-text file that points models at your most important documentation, and a developer tool should have one. It is cheap to publish. It removes any reliance on a model correctly parsing your rendered HTML.",
			},
		],
	},
];

const MINOR_WORDS = new Set(["a", "an", "and", "for", "in", "of", "on", "or", "the", "to", "vs"]);

/** Capitalises each word and each hyphenated part, leaving minor words and existing capitals (SaaS, HR) alone. */
/** The page's title, as its <h1> and in structured data. */
export function aeoHeadline(v: AeoVertical): string {
	return v.headline ?? `AEO for ${v.audience}`;
}

export function getAeoVertical(slug: string): AeoVertical | undefined {
	return aeoVerticals.find((v) => v.slug === slug);
}
