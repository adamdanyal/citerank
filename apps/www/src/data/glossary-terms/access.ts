import type { GlossaryTerm } from "@/data/glossary";

export const accessTerms: GlossaryTerm[] = [
	{
		slug: "ai-crawlers",
		term: "AI crawler",
		article: "an",
		group: "access",
		short: "A bot that reads web pages so AI can learn from them or quote them, such as GPTBot or PerplexityBot.",
		body: [
			"AI crawlers are how engines read your site, whether to train on it or to retrieve it at answer time. If your important pages are blocked or slow, you make yourself harder to cite.",
			"Some tools track these visits as a sign of AI interest in your content. At minimum, make sure your robots rules do not accidentally shut the door on engines you want to reach.",
		],
		why: "A crawler's visit is the first step toward a citation. If the bot cannot fetch a page, nothing on that page can be used, whatever its quality.",
		how: [
			"List the AI crawlers that visit your site from your server logs.",
			"Check your robots.txt for rules that block them, on purpose or by accident.",
			"Decide for each kind, training, search and user requests, whether to allow it.",
		],
		related: [
			"llms-txt",
			"rag-retrieval-augmented-generation",
			"robots-txt",
			"web-crawlers",
			"ai-crawler-accessibility",
			"gptbot-openai-web-crawler",
		],
		product: "traffic",
		faqs: [
			{
				question: "What are the main AI crawlers?",
				answer:
					"OpenAI runs GPTBot, OAI-SearchBot and ChatGPT-User, and Anthropic runs ClaudeBot, Claude-SearchBot and Claude-User. Perplexity runs PerplexityBot and Perplexity-User. Google uses Googlebot, with Google-Extended as a control.",
			},
			{
				question: "Should I block AI crawlers?",
				answer:
					"It depends on your aim. Blocking training crawlers keeps your content out of future models. Blocking search and user-request crawlers keeps your pages out of AI answers, which a brand that wants to be visible will not want.",
			},
		],
		seeAlso: [
			{ label: "Robots.txt and AI crawlers", href: "/blog/robots-txt-ai-crawlers" },
			{ label: "How many websites block AI crawlers?", href: "/blog/how-many-websites-block-ai-crawlers" },
		],
	},
	{
		slug: "ai-crawler-accessibility",
		term: "AI crawler accessibility",
		group: "access",
		short: "Whether AI crawlers can reach a site's pages and read their content once they arrive.",
		body: [
			"Accessibility has two parts. The first is permission: robots.txt rules, firewalls and bot-protection services decide whether a crawler gets in at all. The second is readability: whether the content is there in the HTML the crawler receives.",
			"Several of the main AI crawlers do not run JavaScript. A page that builds its text in the browser can look complete to a person and nearly empty to a bot. Login walls, cookie walls and heavy interstitials have the same effect.",
		],
		why: "Access problems are silent. Nothing breaks for human visitors, so a site can be invisible to AI tools for months before anyone notices that it is never cited.",
		how: [
			"Fetch a key page without JavaScript, and check that the main text is there.",
			"Review robots.txt and your firewall or CDN settings for blocked AI bots.",
			"Look in server logs for AI crawlers that receive errors or are refused.",
		],
		related: ["ai-crawlers", "robots-txt", "indexability", "retrievability", "cloudflare"],
		product: "auditAccess",
		faqs: [
			{
				question: "How do I check if AI crawlers can access my site?",
				answer:
					"Start with robots.txt, and look for rules that name AI bots or block all bots. Then check your CDN or firewall, which may block them separately. Finally, load a page with JavaScript off to see what a crawler would read.",
			},
			{
				question: "Why can a crawler reach my page but not read it?",
				answer:
					"The content may be added by JavaScript after the page loads. A crawler that does not run scripts receives only the bare HTML. Text that appears after a click, a login or a consent screen is missed in the same way.",
			},
		],
		seeAlso: [{ label: "Do AI crawlers render JavaScript?", href: "/blog/do-ai-crawlers-render-javascript" }],
	},
	{
		slug: "web-crawlers",
		term: "Web crawlers",
		plural: true,
		aka: ["Spiders", "Bots"],
		group: "access",
		short: "Programs that visit web pages automatically, read them and follow their links to find more pages.",
		body: [
			"A web crawler, also called a spider or a bot, starts from a list of addresses. It fetches each page, stores what it finds and adds the links on that page to its list. Repeated at scale, this is how search engines discover the web.",
			"Crawlers identify themselves with a user-agent name and are expected to follow the rules in a site's robots.txt. Googlebot and Bingbot are the best known. AI companies now run crawlers of their own alongside them.",
		],
		why: "Everything a search engine or AI tool knows about your site began with a crawler's visit. How easily crawlers can move through your pages sets the limit on what can be indexed and used.",
		how: [
			"Make every important page reachable by links from other pages.",
			"Publish a sitemap, and keep it current.",
			"Watch the crawl reports in your search consoles for errors.",
		],
		related: ["ai-crawlers", "robots-txt", "sitemap-xml", "web-indexing", "indexability"],
		product: "traffic",
		faqs: [
			{
				question: "How does a web crawler find pages?",
				answer:
					"It follows links. Starting from pages it already knows, it reads each one and queues the links it finds there, and sitemaps give it a direct list as well. A page with no links to it and no sitemap entry may never be found.",
			},
			{
				question: "What is the difference between a web crawler and an AI crawler?",
				answer:
					"An AI crawler is a web crawler run for an AI purpose. Some gather text to train models, and others build an index for AI search or fetch a page a user asked about. Technically they all work in the same way.",
			},
		],
	},
	{
		slug: "gptbot-openai-web-crawler",
		term: "GPTBot",
		aka: ["OpenAI web crawler"],
		group: "access",
		short: "OpenAI's crawler that collects public web pages which may be used to train its AI models.",
		body: [
			"GPTBot is one of three bots OpenAI documents. Its job is training data: pages it crawls may be used to improve OpenAI's foundation models. It identifies itself with the user-agent name GPTBot, and OpenAI publishes the IP ranges it uses.",
			"It is separate from the bots behind ChatGPT's search. OAI-SearchBot builds the search results ChatGPT can show, and ChatGPT-User fetches a page when a person asks for it. Each can be allowed or blocked on its own in robots.txt.",
		],
		why: "Blocking GPTBot keeps your content out of future training, and allowing it lets the model learn about you. Because the three bots are separate, either choice can be made without affecting whether ChatGPT can cite your pages in search.",
		how: [
			"Check your robots.txt for a rule naming GPTBot.",
			"Decide whether you want your content used for training.",
			"Whatever you choose, treat OAI-SearchBot as a separate decision.",
		],
		related: ["oai-searchbot-openai-search-crawler", "ai-crawlers", "robots-txt", "openai", "chatgpt-search"],
		product: "auditAccess",
		faqs: [
			{
				question: "Does blocking GPTBot remove my site from ChatGPT?",
				answer:
					"No. GPTBot gathers data for training models. ChatGPT's search results rely on a different bot, OAI-SearchBot. A site that blocks GPTBot and allows OAI-SearchBot can still be found and cited when ChatGPT searches the web.",
			},
			{
				question: "How do I block or allow GPTBot?",
				answer:
					"Add a rule for the user agent GPTBot to your robots.txt file. A disallow line keeps it out, and an allow line or no rule lets it in. OpenAI states that its bots follow robots.txt, and it publishes their IP addresses.",
			},
		],
		seeAlso: [{ label: "Robots.txt and AI crawlers", href: "/blog/robots-txt-ai-crawlers" }],
	},
	{
		slug: "oai-searchbot-openai-search-crawler",
		term: "OAI-SearchBot",
		aka: ["OpenAI search crawler"],
		group: "access",
		short: "OpenAI's crawler that finds and indexes pages so they can appear as sources in ChatGPT's search answers.",
		body: [
			"OAI-SearchBot is the bot behind ChatGPT search. It crawls the web to build the set of pages that ChatGPT can surface and link to when it answers with a search. OpenAI states that it is not used to gather training data.",
			"It works alongside two others. GPTBot crawls for training, and ChatGPT-User fetches a single page when a person's request calls for it. Each has its own user-agent name and can be handled separately.",
		],
		why: "If OAI-SearchBot is blocked, your pages cannot be shown as sources in ChatGPT's search results. For a brand that wants to be cited there, this is the bot that has to be let in.",
		how: [
			"Confirm that robots.txt does not disallow OAI-SearchBot.",
			"Check that your CDN or firewall is not blocking it either.",
			"Look for its visits in your server logs.",
		],
		related: ["gptbot-openai-web-crawler", "chatgpt-search", "ai-crawlers", "robots-txt", "ai-search-indexing"],
		product: "auditAccess",
		faqs: [
			{
				question: "What is the difference between OAI-SearchBot and GPTBot?",
				answer:
					"OAI-SearchBot indexes pages so that ChatGPT can cite them in search answers. GPTBot collects pages that may be used to train models. They are controlled separately, so a site can allow one and block the other.",
			},
			{
				question: "Does OAI-SearchBot use my pages for training?",
				answer:
					"OpenAI says it does not. OAI-SearchBot exists to find pages for ChatGPT's search results, and training data is collected by GPTBot. You can therefore allow search while keeping your content out of training.",
			},
		],
	},
	{
		slug: "claudebot-claude-searchbot",
		term: "ClaudeBot and Claude-SearchBot",
		plural: true,
		group: "access",
		short:
			"Anthropic's crawlers: ClaudeBot collects pages for training Claude, and Claude-SearchBot indexes pages for its search results.",
		body: [
			"Anthropic documents three bots. ClaudeBot gathers public web content that may be used to train its models. Claude-SearchBot crawls to improve the search results Claude can give. Claude-User fetches a page when a person asks Claude something that needs it.",
			"Each has its own user-agent name, and Anthropic says its bots follow robots.txt. A site can block training while still allowing search and user requests, or make any other combination.",
		],
		why: "Which of these you allow decides two different things: whether Claude can learn from your content in future, and whether it can find and cite your pages when it searches now.",
		how: [
			"Check robots.txt for rules naming ClaudeBot, Claude-SearchBot or Claude-User.",
			"Decide on training and on search separately.",
			"Review any rule that blocks all bots, since it covers these too.",
		],
		related: ["claude-search", "ai-crawlers", "robots-txt", "gptbot-openai-web-crawler", "ai-crawler-accessibility"],
		product: "auditAccess",
		faqs: [
			{
				question: "What does ClaudeBot do?",
				answer:
					"ClaudeBot is Anthropic's crawler for training data. It collects public web pages that may be used to improve Claude's models. It is distinct from Claude-SearchBot, which supports search, and Claude-User, which acts on a request.",
			},
			{
				question: "Can I block ClaudeBot but still appear in Claude's answers?",
				answer:
					"Yes. The bots are controlled separately in robots.txt. Blocking ClaudeBot opts your content out of training. Leaving Claude-SearchBot and Claude-User allowed means Claude can still find and read your pages when it searches.",
			},
		],
	},
	{
		slug: "perplexitybot-perplexity-user",
		term: "PerplexityBot and Perplexity-User",
		plural: true,
		group: "access",
		short:
			"Perplexity's two web agents: PerplexityBot indexes pages for its search results, and Perplexity-User fetches pages for a user's question.",
		body: [
			"PerplexityBot crawls the web so that Perplexity can surface and link pages in its answers. Perplexity states that it is not used to collect training data for foundation models.",
			"Perplexity-User is different in kind. It fetches a page when a person's question leads to it, as a browser would. Because the fetch is made at a user's request, Perplexity says this agent generally does not follow robots.txt rules.",
		],
		why: "Perplexity cites sources in every search-based answer. PerplexityBot's access to your site decides whether your pages can be among them.",
		how: [
			"Check that robots.txt does not block PerplexityBot.",
			"Check your firewall and bot-protection settings as well.",
			"Search for your brand in Perplexity to confirm that your pages can appear.",
		],
		related: ["perplexity-search", "ai-crawlers", "robots-txt", "ai-crawler-accessibility", "web-retrieval"],
		product: "auditAccess",
		faqs: [
			{
				question: "What is the difference between PerplexityBot and Perplexity-User?",
				answer:
					"PerplexityBot crawls ahead of time to index pages for Perplexity's search results. Perplexity-User fetches a page at the moment a user's question needs it. The first is a crawler, and the second acts on behalf of a person.",
			},
			{
				question: "Does PerplexityBot collect training data?",
				answer:
					"Perplexity says it does not. According to its documentation, PerplexityBot exists to surface and link websites in search results. Blocking it removes your pages from those results, but has no bearing on model training.",
			},
		],
	},
	{
		slug: "googlebot-google-extended",
		term: "Googlebot and Google-Extended",
		plural: true,
		group: "access",
		short:
			"Googlebot is the crawler behind Google Search, and Google-Extended is a robots.txt name that controls use of your content for Gemini.",
		body: [
			"Googlebot crawls the web for Google Search. Because AI Overviews and AI Mode are features of Search, they draw on the same crawl. There is no separate bot to allow for them.",
			"Google-Extended is not a crawler. It is a name you can use in robots.txt to say whether your content may be used to improve Gemini and for grounding in Gemini products. Google states that it does not affect a site's inclusion or ranking in Search.",
		],
		why: "The two controls do different things. Blocking Googlebot removes you from Google Search and its AI features. Disallowing Google-Extended limits use by Gemini while leaving Search untouched.",
		how: [
			"Keep Googlebot allowed if you want to appear in Search, AI Overviews or AI Mode.",
			"Decide separately on Google-Extended.",
			"Use Search Console to confirm that Googlebot can crawl your key pages.",
		],
		related: ["gemini-search", "google-ai-overviews", "ai-crawlers", "robots-txt", "google-search-console-gsc"],
		product: "auditCrawl",
		faqs: [
			{
				question: "Does blocking Google-Extended remove me from AI Overviews?",
				answer:
					"No. AI Overviews are part of Google Search and rely on Googlebot. Google-Extended governs use of your content for Gemini. Google says that disallowing it does not change how your site appears or ranks in Search.",
			},
			{
				question: "Is Google-Extended a separate crawler?",
				answer:
					"No. It has no user agent of its own, and crawling is done by Google's existing crawlers. Google-Extended is only a name in robots.txt. It tells Google what your content may be used for once it has been crawled.",
			},
		],
		seeAlso: [{ label: "Can you opt out of AI Overviews?", href: "/blog/opt-out-google-ai-overviews" }],
	},
	{
		slug: "robots-txt",
		term: "robots.txt",
		group: "access",
		short:
			"A text file at the root of a website that tells crawlers which parts of the site they may and may not fetch.",
		body: [
			"The robots.txt file is the oldest convention of the web for talking to bots. It dates from 1994, and the IETF published it as RFC 9309 in 2022. Each rule names a crawler by its user agent and lists the paths it should stay out of.",
			"It is a request, not a lock. Well-behaved crawlers follow it, and the major search and AI companies say theirs do. It also controls crawling, not indexing: a blocked page can still be listed if other sites link to it.",
		],
		why: "One line in robots.txt can remove a site from an AI tool's reach. Many sites carry rules written years ago, or added by a plugin, that now block AI crawlers nobody meant to block.",
		how: [
			"Open your robots.txt, and read every rule.",
			"Look for rules that block all bots or name AI crawlers.",
			"Allow the search and user-request crawlers of the AI tools you want to be cited by.",
		],
		related: ["ai-crawlers", "llms-txt", "sitemap-xml", "ai-crawler-accessibility", "indexability"],
		product: "auditAccess",
		faqs: [
			{
				question: "Where does the robots.txt file go?",
				answer:
					"It goes at the root of the domain, so that it is reachable at the address of the site followed by /robots.txt. Crawlers look only there. Each subdomain needs its own file, since the rules do not carry over.",
			},
			{
				question: "Do AI crawlers obey robots.txt?",
				answer:
					"The major ones say they do. OpenAI, Anthropic and Google state that their crawlers follow it. Agents that fetch a page at a user's request are sometimes treated differently, and lesser-known bots may ignore the file.",
			},
		],
		seeAlso: [{ label: "Robots.txt and AI crawlers", href: "/blog/robots-txt-ai-crawlers" }],
	},
	{
		slug: "llms-txt",
		term: "llms.txt",
		group: "access",
		short: "A proposed text file that points AI tools to your most important pages.",
		body: [
			"The llms.txt convention is a simple file at your domain root that lists key pages, often with Markdown versions that are easy for models to read. Adoption is inconsistent and its impact is debated.",
			"The downside is low and the upside is uncertain. It is cheap to add, so most sites may as well, while keeping expectations modest.",
		],
		why: "The file costs little, and it can help the AI agents that do look for it find your best pages quickly. It is not a substitute for crawlable pages, which remain what the major AI tools rely on.",
		how: [
			"List your most important pages, with a one-line description of each.",
			"Keep it short, and update it when pages change.",
			"Do not count on it to change your results: treat it as a small extra.",
		],
		related: ["structured-data", "ai-crawlers", "robots-txt", "sitemap-xml"],
		product: "auditLlms",
		faqs: [
			{
				question: "Is llms.txt an official standard?",
				answer:
					"No. It is a proposal published in 2024 by Jeremy Howard of Answer.AI. No standards body has adopted it, and AI companies are not bound by it. Some tools and agents read the file, and many others do not look for it.",
			},
			{
				question: "What is the difference between llms.txt and robots.txt?",
				answer:
					"A robots.txt file tells crawlers what they may not fetch. An llms.txt file suggests what an AI tool should read first. One is an established standard about access, and the other is a newer, optional guide to content.",
			},
		],
		seeAlso: [{ label: "Do llms.txt files matter?", href: "/blog/do-llms-txt-files-matter-for-aeo" }],
	},
	{
		slug: "sitemap-xml",
		term: "sitemap.xml",
		aka: ["XML sitemap"],
		group: "access",
		short: "A file that lists the pages of a website for crawlers, usually with the date each one last changed.",
		body: [
			"An XML sitemap is a machine-readable list of the addresses you want search engines to know about. It follows a shared protocol that the major search engines have supported since 2006, and it normally sits at the root of the site.",
			"A sitemap does not make a page rank or force it to be indexed. It helps crawlers find pages, especially new ones and ones with few links, and the last-modified date tells them what has changed.",
		],
		why: "AI search tools rely on indexes built by crawlers. A current sitemap is the simplest way to make sure new and updated pages are discovered soon after they change.",
		how: [
			"Generate the sitemap automatically, so that it always matches the live site.",
			"Include only pages you want indexed, with accurate last-modified dates.",
			"Reference it in robots.txt, and submit it in Google Search Console and Bing Webmaster Tools.",
		],
		related: ["robots-txt", "web-crawlers", "web-indexing", "indexability", "content-freshness"],
		faqs: [
			{
				question: "Do I need an XML sitemap?",
				answer:
					"Most sites benefit from one. It matters most for large sites, new sites and pages that few others link to. A small site whose pages are all well linked can be crawled without one, but a sitemap does no harm.",
			},
			{
				question: "Does a sitemap help with AI search?",
				answer:
					"Indirectly. AI tools draw on search indexes, and a sitemap helps crawlers keep those indexes complete and current. It does not influence which pages an AI tool chooses to cite once they have been crawled and indexed.",
			},
		],
	},
	{
		slug: "indexability",
		term: "Indexability",
		group: "access",
		short:
			"Whether a page can be added to a search engine's index, which requires that it can be crawled and is not excluded.",
		body: [
			"A page is indexable when nothing stands in the way of its being stored and shown in results. It must be reachable by a crawler, return a successful response, carry no noindex instruction and not point to another page as the original.",
			"Indexability is a yes or no for each page. It says nothing about whether the page will rank. But it comes first: a page that cannot be indexed cannot be found, by a search engine or by an AI tool that depends on one.",
		],
		why: "A stray noindex tag or a wrong canonical link silently removes a page from search, and with it from the AI answers built on search. These faults are common after redesigns and migrations.",
		how: [
			"Check key pages for noindex tags and for canonical links that point elsewhere.",
			"Confirm that they return a normal success status.",
			"Use the page inspection tools in Search Console and Bing Webmaster Tools.",
		],
		related: ["web-indexing", "robots-txt", "ai-crawler-accessibility", "retrievability", "sitemap-xml"],
		product: "auditCrawl",
		faqs: [
			{
				question: "What stops a page from being indexed?",
				answer:
					"Common causes are a noindex tag, a robots.txt rule that blocks crawling or a canonical link pointing to another page. An error response does it too. Pages that need a login or have very little content are often left out as well.",
			},
			{
				question: "Is an indexable page always indexed?",
				answer:
					"No. Indexable means the page is allowed into the index, not that it is in it. Search engines choose what to keep, and they pass over pages they judge to be duplicates or thin. Being indexable is only the entry condition.",
			},
		],
	},
	{
		slug: "web-indexing",
		term: "Web indexing",
		group: "access",
		short:
			"The process by which a search engine stores and organizes the pages it has crawled so that they can be found quickly.",
		body: [
			"Indexing follows crawling. The search engine reads the page, works out what it is about, records its words, links and other signals, and files it so that it can be retrieved in a fraction of a second when a matching query arrives.",
			"The index is what gets searched, not the live web. A page that has been crawled but not indexed does not exist for searchers. A change to a page does not count until the page is crawled and indexed again.",
		],
		why: "AI tools that search the web query an index. Your pages, in their current form, need to be in that index before any answer can draw on them.",
		how: [
			"Check the indexing reports in Search Console and Bing Webmaster Tools.",
			"Request indexing for important new or updated pages.",
			"Fix the reasons given for pages that were crawled but not indexed.",
		],
		related: ["indexability", "web-crawlers", "ai-search-indexing", "sitemap-xml", "google-search-console-gsc"],
		product: {
			text: "With Google Search Console connected, CiteRank.com shows your Google clicks and queries beside what AI answers say.",
			href: "/integration/google-search-console-gsc",
			label: "Google Search Console integration",
		},
		faqs: [
			{
				question: "What is the difference between crawling and indexing?",
				answer:
					"Crawling is fetching a page. Indexing is analyzing it and storing it so that it can be returned for searches. A page can be crawled and still not indexed, if the search engine decides it is not worth keeping.",
			},
			{
				question: "How long does indexing take?",
				answer:
					"It varies from hours to weeks. Well-known sites with frequent updates are crawled often, so new pages on them can be indexed quickly. Pages on new or rarely updated sites usually wait longer, though a sitemap helps.",
			},
		],
	},
	{
		slug: "ai-search-indexing",
		term: "AI search indexing",
		group: "access",
		short: "How AI search tools build and maintain the collection of pages they can draw on when they answer.",
		body: [
			"AI search tools get their pages in two ways. Some lean on an existing search engine's index, as Google's AI features do with Google Search and Copilot does with Bing. Others also run crawlers of their own to build an index for their search.",
			"Either way, the rules resemble classic indexing. The page has to be crawlable, readable and worth keeping. The difference is in the detail: which crawler must be allowed in, and which index your site has to be healthy in.",
		],
		why: "Each AI tool can only cite what is in the index it uses. Being well indexed by Google does not ensure you are present in the index behind another assistant.",
		how: [
			"Allow the search crawlers of each AI tool you care about.",
			"Keep your site healthy in both Google's and Bing's index.",
			"Check that newly published pages start to appear as sources.",
		],
		related: ["web-indexing", "ai-crawlers", "oai-searchbot-openai-search-crawler", "indexability", "retrieval-layer"],
		product: "auditAccess",
		faqs: [
			{
				question: "Do AI tools have their own index?",
				answer:
					"Some do, and some borrow one. Google's AI features use Google's index, and Copilot uses Bing's. OpenAI, Anthropic and Perplexity run search crawlers of their own, and may also draw on results from search partners.",
			},
			{
				question: "How do I get indexed for AI search?",
				answer:
					"Do what search indexing needs, for each index that matters. Let the relevant crawlers in, serve content they can read, and submit sitemaps to Google and Bing. Most AI tools offer no way to submit a page directly.",
			},
		],
	},
	{
		slug: "structured-data",
		term: "Structured data",
		group: "access",
		short: "Labels in a page's code that tell AI what each part is, so it can read and trust it.",
		body: [
			"Structured data, usually schema.org markup in JSON-LD, tells a machine that a block of text is an FAQ, a product, an article, or an organization. That makes your content easier to parse and quote.",
			"It does not promise a citation, but it removes ambiguity. When an engine can cleanly extract a fact, it is likelier to use it.",
		],
		why: "Structured data states facts in a form that leaves nothing to interpret: this is the price, this is the author, this is the question and its answer. That lowers the chance of your content being misread.",
		how: [
			"Add organization, product, article and FAQ markup where each applies.",
			"Make the markup match what is visible on the page.",
			"Test it with a validator, and fix any errors.",
		],
		related: ["entity", "llms-txt", "schema-markup", "knowledge-graph", "ai-content-optimization"],
		product: "auditStructure",
		faqs: [
			{
				question: "Does structured data help with AI answers?",
				answer:
					"It helps machines understand a page, which supports being used correctly. Search engines read it, and AI features built on them benefit. It is not a direct switch for citations, and the visible content still has to be good.",
			},
			{
				question: "Which format should structured data use?",
				answer:
					"JSON-LD is the usual choice, and the one Google recommends. It sits in a script block, apart from the visible HTML, which makes it easier to add and maintain. Microdata and RDFa are older formats that still work.",
			},
		],
		seeAlso: [{ label: "Structured data for AI search", href: "/blog/structured-data-for-ai-search" }],
	},
	{
		slug: "schema-markup",
		term: "Schema markup",
		group: "access",
		short:
			"Code added to a page, using the schema.org vocabulary, that labels its content for search engines and AI systems.",
		body: [
			"Schema markup is structured data written with schema.org, a shared vocabulary that Google, Microsoft and Yahoo launched in 2011, with Yandex joining soon after. It offers agreed names for hundreds of things a page might describe: a product, a review, an event, a person, an organization.",
			"With it, a page can say outright what would otherwise have to be inferred. A string of digits becomes a price, a name becomes the author, a block of text becomes the answer to a stated question.",
		],
		why: "Markup is the most direct way to tell a machine who you are and what you offer. It supports rich results in search, and it gives AI systems clean facts about your brand and products.",
		how: [
			"Start with Organization markup on your home page.",
			"Add Product, Article, FAQPage or other types where the content fits.",
			"Validate the markup, and keep it in step with the visible page.",
		],
		related: ["structured-data", "knowledge-graph", "brand-entities", "knowledge-panels", "yoast-seo"],
		product: "auditStructure",
		faqs: [
			{
				question: "What is the difference between schema markup and structured data?",
				answer:
					"Structured data is the general idea of labelling content for machines. Schema markup is the commonest way of doing it, using the schema.org vocabulary. In everyday use, the two terms mean nearly the same thing.",
			},
			{
				question: "Which schema types matter most for a brand?",
				answer:
					"Organization comes first, since it states who you are, and Product and Offer matter for anything you sell. Article and FAQPage suit editorial pages. Use the types that describe what is really on the page, and no others.",
			},
		],
	},
];
