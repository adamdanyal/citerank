import type { GlossaryTerm } from "@/data/glossary";

export const basicsTerms: GlossaryTerm[] = [
	{
		slug: "aeo-answer-engine-optimization",
		term: "Answer engine optimization",
		aka: ["AEO"],
		group: "basics",
		short: "The practice of measuring and improving how often AI answer engines mention and cite your brand.",
		body: [
			"Answer engine optimization is what SEO becomes when the result is a written answer instead of a list of links. The goal shifts from ranking a page to being the source an engine quotes when someone asks about your category.",
			"In practice that means publishing clear, well-structured content, earning mentions on sources the models already trust, and tracking the prompts that matter to your brand. You want to see where you show up, and where a competitor shows up instead.",
		],
		why: "Buyers now ask an AI tool for a shortlist before they visit any website. If the answer leaves your brand out, you are not on the list, and a good ranking on a results page does not put you back.",
		how: [
			"List the questions your buyers ask AI tools, and ask them again on a schedule.",
			"Read which pages the answers cite, then earn a place on those pages or publish a better one.",
			"Remove what stops AI reading your site: blocked crawlers, text that only appears with JavaScript, missing structured data.",
		],
		related: ["geo-generative-engine-optimization", "llm-optimization", "ai-visibility", "ai-citations", "ai-seo"],
		product: "overview",
		faqs: [
			{
				question: "Is AEO the same as SEO?",
				answer:
					"AEO builds on SEO but aims at a different result. SEO works to rank a page in a list of links, while AEO works to get a brand named and cited inside a written answer. Most of the technical groundwork is shared.",
			},
			{
				question: "How do you measure AEO?",
				answer:
					"You measure AEO by asking AI tools the same questions on a schedule and reading the answers. Count how many name your brand, how many cite your pages, and who is named instead. One manual check tells you very little.",
			},
		],
		seeAlso: [{ label: "Full AEO guide", href: "/answer-engine-optimization" }],
	},
	{
		slug: "geo-generative-engine-optimization",
		term: "Generative engine optimization",
		aka: ["GEO", "Generative SEO"],
		group: "basics",
		short: "The work of getting content into AI-generated answers, and largely a synonym for AEO.",
		body: [
			"GEO and AEO describe nearly the same work. Both aim to get your brand into answers from engines like ChatGPT, Perplexity, and Google AI Overviews. The difference is mostly emphasis: GEO tends to stress the generative side, meaning how a model assembles an answer from the sources it retrieves.",
			"You will also see LLMO and LLM SEO used for the same idea. None of these labels should change what you do, which is make your content easy to retrieve, quote, and trust.",
		],
		why: "Agencies, tools and job titles use GEO, AEO and LLMO for the same job. Knowing that they overlap keeps you from buying the same work twice under two names.",
		how: [
			"Answer one question per page, and put the answer near the top.",
			"Give the model facts it can lift: definitions, comparisons, and figures with their source.",
			"Track a fixed set of questions over time, so you can tell a real change from a one-off answer.",
		],
		related: [
			"aeo-answer-engine-optimization",
			"llm-optimization",
			"rag-retrieval-augmented-generation",
			"ai-search-optimization",
		],
		product: "overview",
		faqs: [
			{
				question: "What is the difference between GEO and AEO?",
				answer:
					"There is very little difference in practice. GEO puts the stress on how a generative model builds an answer, and AEO puts it on the answer a person reads. The list of work to do is the same for both names.",
			},
			{
				question: "Does GEO replace SEO?",
				answer:
					"No. AI tools that search the web still lean on pages that search engines can crawl, index and rank. GEO adds work on top of that. It asks for clearer answers, stronger sources and tracking of what the AI tools say.",
			},
		],
		seeAlso: [{ label: "Full GEO guide", href: "/generative-engine-optimization" }],
	},
	{
		slug: "llm-optimization",
		term: "LLM optimization",
		aka: ["LLMO", "Large language model optimization"],
		group: "basics",
		short: "Large language model optimization: another name for the work of getting cited in AI answers.",
		body: [
			"LLMO puts the large language model at the center of the name, but the practice is the same one described by AEO and GEO. The terminology in this space is still settling, and the labels overlap more than they differ.",
			"Pick whichever term your team finds clearest. The work is the same either way: making sure the models that answer your buyers' questions know your brand and treat it as a trustworthy source.",
		],
		why: "The language model is the part of an AI tool that chooses the words. If it has learned little about your brand, or learned it wrongly, every answer built on it starts from a weak base.",
		how: [
			"Describe your brand the same way everywhere it appears, so the model learns one clear picture.",
			"Earn mentions on the kinds of sites that AI answers cite in your category.",
			"Compare answers that cite sources with answers that cite none: the second kind shows what the model learned in training.",
		],
		related: [
			"aeo-answer-engine-optimization",
			"geo-generative-engine-optimization",
			"large-language-models-llms",
			"llm-seo",
		],
		product: "overview",
		faqs: [
			{
				question: "Is LLMO different from AEO and GEO?",
				answer:
					"Not in any way that changes the work. All three names describe getting a brand named and cited in AI answers. LLMO names the language model, where AEO names the answer and GEO names the act of generating it.",
			},
			{
				question: "Can you change what a model already knows?",
				answer:
					"Not directly. A model's built-in knowledge is fixed when it is trained, and only a new version changes it. What you can change is the public web it learns from and the pages it looks up when it answers a question.",
			},
		],
		seeAlso: [
			{ label: "Full AEO guide", href: "/answer-engine-optimization" },
			{ label: "Full GEO guide", href: "/generative-engine-optimization" },
		],
	},
	{
		slug: "llm-seo",
		term: "LLM SEO",
		group: "basics",
		short: "SEO work aimed at large language models: making a brand easy for AI tools to find, understand and cite.",
		body: [
			"LLM SEO is the search marketer's name for answer engine optimization. It keeps the word SEO because much of the craft carries over: pages a crawler can read, clear structure, and mentions on sites that are trusted.",
			"What changes is the target. A language model does not hand back ten links. It writes one answer from a handful of sources, so the aim is to be one of those sources and to be named in the text.",
		],
		why: "Most teams already have SEO skills and budgets. Treating AI answers as an extension of that work, with its own measures, is faster than starting a new discipline from nothing.",
		how: [
			"Keep the SEO basics in order: crawlable pages, fast loading, clean internal links.",
			"Rewrite key pages so each opens with a direct answer a model can quote.",
			"Report AI mentions and citations beside rankings, since a good ranking does not always bring a citation.",
		],
		related: ["llm-optimization", "ai-seo", "aeo-answer-engine-optimization", "large-language-models-llms"],
		product: "overview",
		faqs: [
			{
				question: "Is LLM SEO a separate job from SEO?",
				answer:
					"It is usually the same team with a wider brief. The technical base is shared, but the goal moves from a ranking to a mention inside an answer. That calls for new tracking and new habits in how pages are written.",
			},
			{
				question: "Which SEO skills carry over to LLM SEO?",
				answer:
					"Technical SEO carries over almost whole, because AI crawlers need the same access search crawlers do. So does writing that answers a question plainly. Chasing a rank one keyword at a time carries over least of all.",
			},
		],
		seeAlso: [{ label: "AEO vs SEO", href: "/blog/aeo-vs-seo" }],
	},
	{
		slug: "ai-seo",
		term: "AI SEO",
		group: "basics",
		short: "A loose label for two things: optimizing a site for AI answers, and using AI tools to do SEO work.",
		body: [
			"People use AI SEO in two senses. In the first, it means the same as answer engine optimization: getting a brand named and cited when an AI tool answers a question.",
			"In the second, it means doing ordinary SEO with the help of AI, such as drafting briefs, grouping keywords or writing meta descriptions. When someone sells you AI SEO, ask which of the two they mean.",
		],
		why: "The two senses need different budgets and different measures. One is judged by what AI answers say about you, the other by how much faster your SEO work gets done.",
		how: [
			"For the first sense, track mentions and citations in AI answers.",
			"For the second, measure the time saved, and check every AI draft before it is published.",
			"Keep the two apart in reports, so a gain in one is not mistaken for a gain in the other.",
		],
		related: ["llm-seo", "aeo-answer-engine-optimization", "ai-search-optimization", "ai-content-optimization"],
		product: "overview",
		faqs: [
			{
				question: "Does AI SEO mean writing content with AI?",
				answer:
					"Sometimes. The phrase covers both using AI to help with SEO tasks and optimizing a site so that AI tools cite it. The two are unrelated in practice, so it is worth asking which one a tool or an agency means by it.",
			},
			{
				question: "Is AI SEO different from AEO?",
				answer:
					"In its first sense it is the same thing under a broader name. AEO is the more exact term, because it says the goal is a place in an answer. AI SEO can also mean using AI as a helper for ordinary, classic SEO work.",
			},
		],
		seeAlso: [{ label: "AI for SEO", href: "/blog/ai-for-seo" }],
	},
	{
		slug: "ai-search",
		term: "AI search",
		group: "basics",
		short:
			"Search where an AI model writes the answer, often with links to its sources, instead of returning a list of pages.",
		body: [
			"AI search covers two kinds of product. One is the chat assistant, such as ChatGPT, Gemini or Claude, which can look things up on the web while it answers. The other is the AI feature inside a search engine, such as Google AI Overviews, Google AI Mode or the Copilot answer on Bing.",
			"Both work in a similar way. The tool turns the question into one or more web searches, reads the pages it finds, and writes a single answer. Some answers come from the model's memory alone, with no search and no sources.",
		],
		why: "An AI answer names a few brands and leaves the rest out. There is no second page to scroll to, so being absent from the answer means being absent from the buyer's shortlist.",
		how: [
			"Find out which AI tools your buyers use, and start with those.",
			"Ask them the questions a buyer would ask, and note who is named.",
			"Repeat the same questions on a schedule, because answers change from day to day.",
		],
		related: ["ai-search-platforms", "answer-engines", "conversational-search", "zero-click-search", "ai-answers"],
		product: "platform",
		faqs: [
			{
				question: "How is AI search different from a search engine?",
				answer:
					"A search engine returns a ranked list of pages and leaves the reading to you. AI search reads the pages itself and writes one answer, usually with a few sources linked. You see far fewer brands, and the tool picks them.",
			},
			{
				question: "Do AI search tools use live web results?",
				answer:
					"Many do, but not for every question. A tool may answer from what the model learned in training, or it may run web searches first and cite the pages it found. The same question can go either way on different days.",
			},
		],
		seeAlso: [{ label: "How to show up in AI search engines", href: "/ai-search" }],
	},
	{
		slug: "ai-search-optimization",
		term: "AI search optimization",
		group: "basics",
		short: "The work of getting a brand named and cited in AI search answers: an umbrella name for AEO and GEO.",
		body: [
			"AI search optimization is a plain description of the job. It covers every tool where an AI model writes the answer: chat assistants, and the AI answers inside Google and Bing.",
			"The work has three parts. Make your site easy for AI to read, give it pages worth quoting, and earn mentions on the other sites it trusts. Then measure the answers to see what changed.",
		],
		why: "Each AI tool reads the web in its own way and leans on its own sources. Work that is planned across all of them avoids fixing one tool while losing ground in another.",
		how: [
			"Start with access: check that AI crawlers are allowed in and that your main text loads without JavaScript.",
			"Rework the pages that match your buyers' questions before writing new ones.",
			"Measure each AI tool separately, since they often disagree.",
		],
		related: [
			"aeo-answer-engine-optimization",
			"geo-generative-engine-optimization",
			"ai-search",
			"ai-content-optimization",
			"ai-crawler-accessibility",
		],
		product: "actions",
		faqs: [
			{
				question: "Where should AI search optimization start?",
				answer:
					"Start by reading what AI tools say today. Ask the questions your buyers ask, note who is named and which pages are cited, and look for gaps. That list tells you which pages to fix and which sites to appear on.",
			},
			{
				question: "Is one optimization enough for every AI tool?",
				answer:
					"The basics help everywhere, but the tools do differ. They search different indexes, cite different kinds of sites and change at different speeds. Measuring each one separately shows where extra work is needed.",
			},
		],
	},
	{
		slug: "ai-visibility",
		term: "AI visibility",
		group: "basics",
		short: "How present your brand is across AI answers: how often it is mentioned, cited, and described accurately.",
		body: [
			"AI visibility is the outcome AEO works toward. It is the share of relevant AI answers where your brand appears, the sources those answers cite, and whether the description of you is correct.",
			"Because answers vary between runs and shift over time, you sample visibility rather than check it once. Tracking a consistent set of prompts on a schedule gives a far more reliable read than a single manual look.",
		],
		why: "Visibility is the number the rest of the work is judged by. It shows whether buyers who ask AI about your category ever see your name, and whether what they read about you is right.",
		how: [
			"Pick a fixed set of buyer questions and ask them on every AI tool that matters to you.",
			"Record three things for each answer: whether you are named, whether you are cited, and what is said.",
			"Compare your results with named competitors, not with an abstract target.",
		],
		related: ["share-of-voice", "ai-visibility-score", "brand-mentions", "prompt-monitoring", "llm-visibility"],
		product: "overview",
		faqs: [
			{
				question: "How is AI visibility measured?",
				answer:
					"It is measured by sampling. The same questions are put to AI tools again and again, and each answer is checked for your brand and your pages. The share of answers that include you is the figure at the center.",
			},
			{
				question: "Why does AI visibility change from day to day?",
				answer:
					"AI tools do not give the same answer twice. The model varies its wording, the web search behind it returns different pages, and the tools are updated often. A trend over many days means more than any one answer.",
			},
		],
		seeAlso: [{ label: "AI visibility software", href: "/ai-visibility-tools" }],
	},
	{
		slug: "ai-discovery",
		term: "AI discovery",
		group: "basics",
		short:
			"The way people come across brands, products and information through AI tools instead of a list of search results.",
		body: [
			"AI discovery describes a change in how buying starts. A person asks an assistant for options, and the answer names a few. The brands in that answer are discovered, and the rest are not.",
			"The phrase is also used for the other direction: how AI systems find your pages in the first place, through crawlers, search indexes and feeds. Both senses matter, because a tool cannot recommend what it has never read.",
		],
		why: "Discovery through AI happens before a buyer reaches your site, so it never shows in your own analytics. The only way to see it is to look at the answers themselves.",
		how: [
			"Ask AI tools the broad questions a new buyer would ask, where no brand is named.",
			"Check that the tools can read the pages that describe what you do.",
			"Watch which competitors are discovered in your place, and on which questions.",
		],
		related: ["ai-recommendations", "ai-visibility", "ai-search", "ai-crawlers"],
		product: "overview",
		faqs: [
			{
				question: "What is the difference between AI discovery and AI search?",
				answer:
					"AI search is the tool, and AI discovery is what happens to a brand inside it. A buyer uses AI search to ask a question. Discovery is the moment the answer introduces them to a brand they did not know before.",
			},
			{
				question: "Can a new brand be discovered by AI?",
				answer:
					"Yes, if AI tools can find and trust information about it. Tools that search the web can read a new site once a search engine has indexed it. Mentions on established sites make a tool more willing to name a newcomer.",
			},
		],
	},
	{
		slug: "ai-answers",
		term: "AI answers",
		plural: true,
		group: "basics",
		short:
			"The written responses AI tools give to a question, built from the model's knowledge and often from pages it looked up.",
		body: [
			"An AI answer is a short piece of text written for one question. It may name brands, compare options, give steps or state facts, and it often lists the pages it drew on.",
			"No two answers are quite alike. The same question can produce a different list of brands tomorrow, or in another country, or on another AI tool. That is why a single answer says little, and a few weeks of them say a lot.",
		],
		why: "The answer is what the buyer actually reads. Your site may never be visited, so the few sentences an AI tool writes about your category can be the whole impression you make.",
		how: [
			"Keep the full text of each answer, not just a yes or no for your brand.",
			"Read where in the answer you appear: first, in a list, or as an afterthought.",
			"Look at the cited pages to see where the wording came from.",
		],
		related: ["answer-engines", "ai-mentions", "ai-citations", "response-quality", "synthetic-answers"],
		product: "method",
		faqs: [
			{
				question: "Where do AI answers get their information?",
				answer:
					"From two places. The first is what the model learned in training, which can be out of date. The second is the set of web pages the tool looks up while it answers, which it often lists as its sources at the end.",
			},
			{
				question: "Are AI answers the same for everyone?",
				answer:
					"No. Answers vary with the wording of the question, the country, the AI tool and plain chance. Two people asking the same thing can see different brands named. That is why tracking relies on many repeated samples.",
			},
		],
	},
	{
		slug: "answer-engines",
		term: "Answer engine",
		article: "an",
		group: "basics",
		short: "An AI tool that answers a question in its own words instead of showing a page of links.",
		body: [
			"An answer engine reads a question, gathers relevant sources, and writes a direct response. ChatGPT, Perplexity, Gemini, and Google's AI Overviews all work this way, even though they differ in how much they browse the live web.",
			"That changes what visibility means. Instead of a ranking you can hold, there is a single answer that either names your brand or does not.",
		],
		why: "An answer engine decides which brands a buyer hears about. It replaces a page of results where ten sites had a chance with one answer where two or three do.",
		how: [
			"Learn which answer engines your buyers use most.",
			"Check each one for your brand on the questions that matter.",
			"Look at the sources each engine cites, since they differ from one to the next.",
		],
		related: ["ai-search-platforms", "google-ai-overviews", "chatgpt-search", "ai-answers", "ai-search"],
		product: "platform",
		faqs: [
			{
				question: "What is an example of an answer engine?",
				answer:
					"ChatGPT, Gemini, Claude and Perplexity are answer engines. So are the AI answers inside search engines, such as Google AI Overviews. Each one writes a direct answer instead of handing you a list of links to read.",
			},
			{
				question: "Is Google an answer engine?",
				answer:
					"Partly. Classic Google is a search engine, but its AI Overviews and AI Mode write answers the way an answer engine does. Many searches now show both: an AI answer at the top, and the familiar list of links below it.",
			},
		],
		seeAlso: [
			{ label: "How to show up in AI search engines", href: "/ai-search" },
			{ label: "How AI is changing search", href: "/blog/ai-for-seo" },
		],
	},
	{
		slug: "conversational-search",
		term: "Conversational search",
		group: "basics",
		short: "Search done as a back-and-forth in plain language, where each follow-up question builds on the last.",
		body: [
			"In conversational search a person talks to the tool the way they would talk to a colleague. They ask a full question, read the answer, then narrow it down: cheaper, for a small team, available in Europe.",
			"The tool keeps the earlier turns in mind, so a follow-up can be short and still make sense. Questions get longer and more specific than typed keywords ever were, and each one says more about what the person needs.",
		],
		why: "A brand can be named in the first answer and dropped in the third, once the buyer adds their real constraints. Being visible on the opening question does not settle the sale.",
		how: [
			"Write down the follow-up questions a buyer asks after the first answer, and track those too.",
			"Cover the specifics on your pages: prices, limits, who the product suits and who it does not.",
			"Use the natural phrasing of questions as headings.",
		],
		related: ["ai-search", "long-tail-queries", "user-queries", "search-intent", "answer-engines"],
		product: "prompts",
		faqs: [
			{
				question: "How is conversational search different from keyword search?",
				answer:
					"Keyword search takes a few words and returns pages. Conversational search takes a full question, answers it, and remembers it for the next one. The person refines the answer by talking to the tool, not by retyping.",
			},
			{
				question: "Does conversational search change which brands are named?",
				answer:
					"Yes. Each follow-up adds a condition, such as budget or team size. The tool then reshapes its list to fit what it has been told. A brand whose pages spell out those details clearly is more likely to stay in the answer.",
			},
		],
		seeAlso: [{ label: "What prompt tracking misses", href: "/blog/multi-turn-ai-search" }],
	},
	{
		slug: "synthetic-answers",
		term: "Synthetic answers",
		plural: true,
		aka: ["Synthesized answers"],
		group: "basics",
		short: "Answers an AI tool composes by combining several sources into new text, instead of quoting a single page.",
		body: [
			"A synthetic answer is put together, not copied. The tool reads a number of pages, takes a point from each, and writes its own summary. The result may match none of its sources word for word.",
			"This is the normal form of an AI answer, and it is why credit is hard to trace. Your page can shape the answer without being quoted, and it can be cited for a sentence it only partly supports.",
		],
		why: "Because the answer is a blend, no single page controls it. Your brand's place in it depends on how many of the blended sources mention you, and how they describe you.",
		how: [
			"Look at all the sources behind an answer, not only the first.",
			"Make sure your key facts appear on more than one trusted site, so the blend keeps them.",
			"State each important fact in one clear sentence that survives being summarized.",
		],
		related: ["ai-answers", "source-attribution", "grounding", "rag-retrieval-augmented-generation"],
		product: "citations",
		faqs: [
			{
				question: "Why does an AI answer differ from its sources?",
				answer:
					"The tool rewrites what it reads. It shortens, merges and reorders points from several pages, and fills gaps from the model's own knowledge. The result can drift away from what any one of its sources actually said.",
			},
			{
				question: "Can I tell which source shaped a synthetic answer?",
				answer:
					"Only in part. Citations show which pages the tool looked at, but not how much each one contributed to the text. Comparing the wording of the answer with the cited pages is the most reliable way to judge it yourself.",
			},
		],
	},
	{
		slug: "zero-click-search",
		term: "Zero-click search",
		group: "basics",
		short: "A search that ends without a click because the answer appears directly on the results page.",
		body: [
			"Zero-click searches were already common with featured snippets. AI Overviews and answer engines push the share higher by resolving the question in place.",
			"Zero-click search makes AEO more important. If buyers read an answer and never click, the mention in that answer is all the visibility you get.",
		],
		why: "When fewer searches end in a visit, traffic stops being a full measure of demand. A brand can be seen and chosen in the answer while its analytics show nothing.",
		how: [
			"Track mentions in answers as well as visits to your site.",
			"Put your brand name and your main claim where an answer is likely to lift them.",
			"Watch branded searches and direct visits, which can rise when answers name you.",
		],
		related: ["google-ai-overviews", "brand-mentions", "zero-click-visibility", "ai-traffic-analytics"],
		product: "traffic",
		faqs: [
			{
				question: "Why are zero-click searches growing?",
				answer:
					"Search pages now answer more questions themselves. Featured snippets, knowledge panels and AI answers give the reader what they came for without a visit. The fuller the answer, the less reason there is to click.",
			},
			{
				question: "How do you measure value without a click?",
				answer:
					"Count what happens in the answer itself: whether you are named, how you are described and how often. Then watch slower signals such as branded searches and direct visits. Clicks alone will undercount your reach.",
			},
		],
		seeAlso: [
			{ label: "How often AI Overviews appear", href: "/blog/ai-overviews-share-of-searches" },
			{ label: "What AI referral traffic is worth", href: "/blog/ai-referral-traffic-conversion" },
		],
	},
	{
		slug: "zero-click-visibility",
		term: "Zero-click visibility",
		group: "basics",
		short: "Being seen in an answer or on a results page even when the searcher never clicks through to your site.",
		body: [
			"Zero-click visibility treats the answer as the place where attention is won. If an AI tool names your brand and the reader moves on, you were still seen, and perhaps chosen.",
			"It asks for a different scorecard. Mentions, citations and position inside the answer take the place of sessions and click-through rate, because there is no click to count.",
		],
		why: "A buyer who reads your name in three answers and then types it into a browser looks like direct traffic. Unless zero-click visibility is measured, the answers that sent them get no credit.",
		how: [
			"Report mentions and citations as results in their own right.",
			"Check how your brand is described, since the description is all the reader gets.",
			"Compare the trend with branded search and direct traffic over the same weeks.",
		],
		related: ["zero-click-search", "brand-mentions", "ai-visibility", "brand-visibility"],
		product: "mentions",
		faqs: [
			{
				question: "Is zero-click visibility worth anything?",
				answer:
					"Yes, because buyers act on what they read. An answer that names your brand puts you on a shortlist, even with no visit that day. The visit may come later, through a branded search or an address typed into a browser.",
			},
			{
				question: "How is zero-click visibility different from impressions?",
				answer:
					"An impression means a link to you was shown. Zero-click visibility is wider: it counts being named or described in an answer, with or without a link. A brand can have it on pages where it has no link at all.",
			},
		],
	},
	{
		slug: "organic-visibility",
		term: "Organic visibility",
		group: "basics",
		short: "How often a site appears in unpaid search results for the searches that matter to it.",
		body: [
			"Organic visibility is the classic SEO measure. It adds up where a site ranks across many searches, usually weighted by how often each one is made, to show how much of the unpaid results the site holds.",
			"It still matters in AI search. Many AI tools run web searches behind the scenes and read what ranks, so a site that is easy to find the old way is easier for AI to find too. The two measures are linked, but they are not the same.",
		],
		why: "A fall in organic visibility can cut your AI visibility as well, because the pages AI tools look up come largely from search indexes. Watching both shows which one moved first.",
		how: [
			"Track rankings and impressions in your search console.",
			"Check that the pages that rank are also the ones AI answers cite.",
			"Where a page ranks but is never cited, look at how clearly it answers the question.",
		],
		related: ["ai-visibility", "rank-tracking-data", "brand-visibility", "ranking-signals"],
		product: {
			text: "With Google Search Console connected, CiteRank.com shows your Google clicks and queries beside what AI answers say.",
			href: "/integration/google-search-console-gsc",
			label: "Google Search Console integration",
		},
		faqs: [
			{
				question: "Does organic visibility lead to AI visibility?",
				answer:
					"It helps, but the link is loose. AI tools often read pages that rank well, so strong rankings raise your chances. Yet a page can rank first and go uncited, while a lesser page is the one that ends up being quoted.",
			},
			{
				question: "Is organic visibility still worth tracking?",
				answer:
					"Yes. Search results remain a major source of visits for most sites. AI tools also lean on those results to find the pages they read. Tracking both shows whether a change in one is spilling over into the other.",
			},
		],
		seeAlso: [{ label: "Does ranking get you cited by AI?", href: "/blog/rankings-and-ai-citations" }],
	},
	{
		slug: "brand-visibility",
		term: "Brand visibility",
		group: "basics",
		short:
			"How often and how prominently a brand is seen by its market, across search, AI answers, media and social channels.",
		body: [
			"Brand visibility is the widest of these measures. It asks a simple question: when people look into your category, by any route, do they come across you?",
			"AI answers are now one of those routes, and an unusual one. An assistant does not show an advert or a ranked link. It says your name in a sentence, with its own view of what you are good for.",
		],
		why: "AI tools learn about a brand from everything written about it. Visibility in the press, in reviews and in communities feeds what the tools later say, so the channels are connected.",
		how: [
			"Measure each channel on its own terms, then read them together.",
			"Check that your brand is described the same way across channels.",
			"Note which outside sites AI answers cite about you, and keep those up to date.",
		],
		related: ["ai-visibility", "brand-mentions", "brand-authority", "zero-click-visibility", "share-of-voice"],
		product: "overview",
		faqs: [
			{
				question: "How is brand visibility different from AI visibility?",
				answer:
					"AI visibility is one part of brand visibility. Brand visibility covers every place a buyer might see you, from search results to the press and social media. AI visibility counts only what AI tools write in their answers.",
			},
			{
				question: "Does brand visibility elsewhere affect AI answers?",
				answer:
					"Yes. AI tools draw on news sites, reviews, forums and reference pages when they describe a brand. A company that is widely covered gives the tools more to work with. Consistent coverage also gives them more reason to name it.",
			},
		],
	},
	{
		slug: "llm-visibility",
		term: "LLM visibility",
		group: "basics",
		short:
			"How often a large language model names or cites a brand in its answers: AI visibility, named for the model.",
		body: [
			"LLM visibility and AI visibility mean the same thing in most reports. The first name points at the language model inside the tool, the second at the tool as a whole.",
			"The distinction can be useful. A model has its own knowledge from training, apart from anything it looks up. A brand can be well known to the model yet missing from web-backed answers, or the reverse.",
		],
		why: "Knowing which layer leaves you out tells you what to fix. Missing from the model's memory is a slow problem of reputation. Missing from looked-up answers is a faster problem of pages and sources.",
		how: [
			"Track each model or AI tool separately, since their knowledge differs.",
			"Note which answers cite sources and which come from memory alone.",
			"Follow the trend across model updates, when a tool's knowledge can shift.",
		],
		related: ["ai-visibility", "large-language-models-llms", "llm-optimization", "llm-rank-tracker"],
		product: "overview",
		faqs: [
			{
				question: "Is LLM visibility different from AI visibility?",
				answer:
					"Usually not. Both describe how often AI answers include your brand. LLM visibility is sometimes used in a narrower sense, for what the language model knows on its own, without looking anything up on the web.",
			},
			{
				question: "Why does my visibility differ between models?",
				answer:
					"Each model was trained on different data at a different time, and each tool searches the web in its own way. A brand can be familiar to one and nearly unknown to another. Comparing them shows where to focus.",
			},
		],
	},
	{
		slug: "ai-recommendations",
		term: "AI recommendations",
		plural: true,
		group: "basics",
		short: "The products, brands or services an AI tool suggests when someone asks what to buy, use or choose.",
		body: [
			"A recommendation is the strongest kind of mention. The question is some form of what should I pick, and the answer names a few options, often with a reason for each and sometimes in ranked order.",
			"AI tools build these lists from what they have read: reviews, comparison articles, forum threads and the brands' own pages. They tend to repeat the names that come up most often in sources they treat as reliable.",
		],
		why: "A recommendation question comes from someone close to a decision. Being one of the three or four names in that answer is worth more than any number of mentions in passing.",
		how: [
			"Track the questions that ask for a best, a top or an alternative in your category.",
			"Note your position in each list and the reason the tool gives for including you.",
			"Earn a place in the reviews and comparison pages those answers cite.",
		],
		related: ["ai-mentions", "ai-visibility", "ai-discovery", "share-of-voice", "brand-mentions"],
		product: "competitors",
		faqs: [
			{
				question: "How does AI decide which brands to recommend?",
				answer:
					"It leans on what its sources say. Brands that appear often in reviews, comparisons and discussions it trusts are more likely to be named. The tool also matches the options to details in the question, such as budget.",
			},
			{
				question: "Are AI recommendations the same each time?",
				answer:
					"No. The list can change with the wording of the question, the country and the day. A brand may appear in most answers or only in some of them. Its share of recommendations across many runs is the figure worth watching.",
			},
		],
	},
];
