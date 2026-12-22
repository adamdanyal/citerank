import { trackerSlug } from "@/data/features";
import type { GlossaryTerm, ProductKey, ProductPointer } from "@/data/glossary";
import { addOnsOnSale, SLOTS_PER_PACK, STARTER_PLAN, TOP_PLAN, usd } from "@/data/product";

function packPrice(toolId: string): string | undefined {
	const addOn = addOnsOnSale("slots").find((entry) => entry.toolId === toolId);
	return addOn?.monthlyUsd
		? `${usd(addOn.monthlyUsd)} a month for each pack of ${SLOTS_PER_PACK} tracked questions`
		: undefined;
}

/** A tool sold as extra tracking is named with its price; for any other, the page says which tools the plans track. */
function tracks(toolId: string, label: string): ProductKey | ProductPointer {
	const price = packPrice(toolId);
	if (!price) return "tracked";
	return {
		text: `CiteRank.com tracks ${label} as a paid add-on for workspaces on the ${TOP_PLAN.name} plan, at ${price}. Each question is asked once a day.`,
		href: `/features/${trackerSlug(toolId)}`,
		label: `${label} tracker`,
	};
}

/** Copilot's answer is read on Bing. The Copilot app is a tool of its own, named once it is on sale. */
function copilot(): ProductPointer {
	const onBing = `On the ${TOP_PLAN.name} plan, CiteRank.com runs your questions on Bing once a day and reads the Copilot answer there, tracked as Bing AI Mode.`;
	const price = packPrice("copilot");
	return {
		text: price ? `${onBing} The Copilot app is a paid add-on, at ${price}.` : onBing,
		href: "/features/bing-ai-mode-visibility-tracker",
		label: "Bing AI Mode tracker",
	};
}

export const platformTerms: GlossaryTerm[] = [
	{
		slug: "ai-search-platforms",
		term: "AI search platforms",
		plural: true,
		aka: ["AI search engines"],
		group: "platforms",
		short:
			"The tools that write an answer and link its sources instead of listing pages, from chat assistants to AI in search.",
		body: [
			"AI search engines pair a language model with live retrieval, then cite the sources they used. Perplexity is the clearest example, but ChatGPT search and Google's AI Mode work along the same lines.",
			"Citations are what brands are after. Being named in an answer drives awareness, and being cited with a link drives the qualified clicks that remain.",
		],
		why: "Your buyers do not all use the same tool, and the tools do not agree. A brand named first on one platform can be missing from another, so one platform's results cannot stand in for the rest.",
		how: [
			"Find out which platforms your buyers use, from surveys, sales calls or referral traffic.",
			"Track the same questions on each platform, so the results can be compared.",
			"Read each platform's cited sources: the sites that count differ from one to the next.",
		],
		related: ["answer-engines", "ai-citations", "chatgpt-search", "google-ai-overviews", "platform-coverage"],
		product: "platform",
		faqs: [
			{
				question: "Which AI search platforms matter most?",
				answer:
					"The ones your buyers use. ChatGPT and the AI answers inside Google reach very large audiences, and Gemini, Claude, Perplexity and Copilot each have their own. Your referral traffic and sales calls show the mix for you.",
			},
			{
				question: "Do all AI search platforms give the same answer?",
				answer:
					"No. Each platform uses its own model, its own way of searching the web and its own choice of sources. The same question can name different brands on each one. Tracking them side by side shows where you are strong.",
			},
		],
		seeAlso: [{ label: "AI search engines compared", href: "/blog/best-ai-search-engine" }],
	},
	{
		slug: "chatgpt-search",
		term: "ChatGPT search",
		group: "platforms",
		short: "The mode where ChatGPT searches the web and links the pages it used.",
		body: [
			"ChatGPT draws on two things: what it learned in training, and what it can fetch from the web when it browses. ChatGPT search is the browsing path, and it is where fresh content and live citations come into play.",
			"That split is why a brand can be absent from the base model yet appear once the model searches. Tracking both modes gives you the full picture.",
		],
		why: "ChatGPT is where a great many buyers ask their first question. When it searches the web, the pages it reads decide which brands it names, so a new or improved page can change the answer.",
		how: [
			"Check that OpenAI's search crawler is not blocked on your site.",
			"Ask ChatGPT your buyers' questions and note which answers show sources.",
			"Look at the web searches it ran behind an answer, where they are shown.",
		],
		related: [
			"ai-search-platforms",
			"ai-citations",
			"answer-engines",
			"oai-searchbot-openai-search-crawler",
			"query-fan-out",
			"openai",
		],
		product: {
			text: "CiteRank.com asks ChatGPT your questions once a day on Starter and Growth, and once every 7 days on Lite, and keeps each answer with the pages it cited.",
			href: "/features/chatgpt-visibility-tracker",
			label: "ChatGPT tracker",
		},
		faqs: [
			{
				question: "Does ChatGPT always search the web?",
				answer:
					"No. ChatGPT decides for each question whether a search is needed. Questions about recent events, prices or products often set one off. Others are answered from what the model learned in training, with no sources shown.",
			},
			{
				question: "How does ChatGPT choose its sources?",
				answer:
					"OpenAI does not publish the full method. In practice ChatGPT turns a question into several web searches and reads what they return. Pages that answer the question directly, on sites it trusts, tend to be the ones cited.",
			},
		],
		seeAlso: [{ label: "How to appear in ChatGPT", href: "/ai-search/chatgpt" }],
	},
	{
		slug: "gemini-search",
		term: "Gemini search",
		group: "platforms",
		short: "Google's Gemini assistant answering with help from Google Search, and linking the pages it drew on.",
		body: [
			"Gemini is Google's AI assistant, and the name of the model family behind it. When a question needs fresh facts, Gemini can run Google searches and ground its answer in the results, with links to the sources.",
			"The same models power AI Overviews and AI Mode inside Google Search. The three share a foundation but behave differently, so a brand can be named in one and absent from another.",
		],
		why: "Gemini is built into Google's products, so many people reach it without choosing it. Its answers lean on Google's own index, which ties your visibility there to how well Google knows your site.",
		how: [
			"Keep your pages indexed and healthy in Google Search Console.",
			"Ask Gemini your buyers' questions, and compare the answers with AI Overviews for the same wording.",
			"Check what your robots.txt says to Google-Extended, the name Google reads for Gemini.",
		],
		related: ["google-ai-mode", "google-ai-overviews", "ai-search-platforms", "googlebot-google-extended", "grounding"],
		product: {
			text: `On the ${TOP_PLAN.name} plan, CiteRank.com asks Gemini your questions once a day, and keeps each answer with the pages it cited.`,
			href: "/features/gemini-visibility-tracker",
			label: "Gemini tracker",
		},
		faqs: [
			{
				question: "Is Gemini the same as Google AI Overviews?",
				answer:
					"No. Gemini is Google's assistant, used in its own app and website. AI Overviews are summaries shown at the top of Google's results pages. Both run on Gemini models, but they are separate products with separate answers.",
			},
			{
				question: "Where does Gemini get its sources?",
				answer:
					"When Gemini looks something up, it uses Google Search. The pages it draws on come from Google's index, so a site Google cannot crawl is unlikely to be cited. Answers without a search rely on the model's training alone.",
			},
		],
		seeAlso: [{ label: "How to show up in Gemini", href: "/ai-search/gemini" }],
	},
	{
		slug: "claude-search",
		term: "Claude search",
		group: "platforms",
		short: "Claude, Anthropic's AI assistant, answering with web search switched on and citing the pages it read.",
		body: [
			"Claude is the assistant made by Anthropic. It can answer from its training alone, or search the web when a question calls for current information. When it searches, it lists the pages behind its answer.",
			"Claude is widely used for work such as writing, analysis and coding. People often bring it long, detailed questions, which makes the specifics on your pages matter.",
		],
		why: "A buyer researching a serious purchase may ask Claude to compare options in depth. What it says draws on the pages it finds and on what the model already knows about each brand.",
		how: [
			"Check that Anthropic's crawlers are not blocked in your robots.txt.",
			"Ask Claude the comparison questions a careful buyer would ask.",
			"Read the sources it lists, and note which of your pages appear.",
		],
		related: ["ai-search-platforms", "claudebot-claude-searchbot", "answer-engines", "large-language-models-llms"],
		product: {
			text: "CiteRank.com tracks Claude on the Custom plan only. It is not part of Starter or Growth, and it is not sold as an add-on.",
			href: `/features/${trackerSlug("claude")}`,
			label: "Claude tracker",
		},
		faqs: [
			{
				question: "Does Claude search the web?",
				answer:
					"Yes, when web search is available and the question needs it. Claude then reads current pages and cites them in its answer. Without a search it answers from its training data, which stops at a fixed date in the past.",
			},
			{
				question: "Which crawlers does Claude use?",
				answer:
					"Anthropic documents three. ClaudeBot gathers pages for training, Claude-SearchBot builds search results, and Claude-User fetches a page when a person asks for it. Each can be allowed or blocked on its own in robots.txt.",
			},
		],
		seeAlso: [{ label: "How to show up in Claude", href: "/ai-search/claude" }],
	},
	{
		slug: "perplexity-search",
		term: "Perplexity search",
		group: "platforms",
		short:
			"Perplexity is an answer engine that searches the web for each question and numbers the sources beside its answer.",
		body: [
			"Perplexity was built around search from the start. Each question sets off live web searches, and the answer arrives with numbered citations that link to the pages used.",
			"Because sources are always shown, Perplexity is one of the easier AI tools to study. You can see which sites it relied on for a question and compare them with your own pages.",
		],
		why: "Perplexity is used for research, and its readers can click straight through to a cited source. Being one of those sources puts your page in front of someone who is checking the details.",
		how: [
			"Check that PerplexityBot is allowed to crawl your site.",
			"Search your buyers' questions in Perplexity and list the sources it cites.",
			"Compare the cited pages with yours: what do they answer that yours do not?",
		],
		related: ["ai-search-platforms", "perplexitybot-perplexity-user", "ai-citations", "answer-engines"],
		product: tracks("perplexity", "Perplexity"),
		faqs: [
			{
				question: "Does Perplexity always cite its sources?",
				answer:
					"Yes, for answers built on a web search, which is its normal way of working. Each claim carries a number that links to the page behind it. That makes it simple to check where a statement about your brand came from.",
			},
			{
				question: "How do I get cited by Perplexity?",
				answer:
					"Let its crawler in, and publish pages that answer a question directly. Perplexity searches the live web, so clear, current and well-sourced pages have the best chance. Mentions on sites it already cites help as well.",
			},
		],
		seeAlso: [{ label: "How to show up in Perplexity", href: "/ai-search/perplexity" }],
	},
	{
		slug: "grok-search",
		term: "Grok search",
		group: "platforms",
		short: "Grok, the AI assistant from xAI, answering with live results from the web and from posts on X.",
		body: [
			"Grok is made by xAI and built into X, the social network once called Twitter. It can search the web, and it can also read public posts on X, which gives it a view of what people are saying right now.",
			"That second source sets it apart. A brand's standing in Grok can reflect recent conversation on X as well as what is published on websites.",
		],
		why: "If your buyers are active on X, Grok is an assistant they already have in front of them. What is said about you in posts there may find its way into its answers.",
		how: [
			"Ask Grok your buyers' questions and note whether it cites web pages, posts or both.",
			"Keep your brand's own X account accurate and active if that audience matters to you.",
			"Watch for wrong claims that trace back to posts, and answer them at the source.",
		],
		related: ["ai-search-platforms", "answer-engines", "ai-reputation", "conversational-search"],
		product: tracks("grok", "Grok"),
		faqs: [
			{
				question: "What makes Grok different from other AI assistants?",
				answer:
					"Its link to X. Grok can read public posts as well as web pages, so its answers can pick up very recent talk about a topic. It is also offered inside X itself, where many of its users already spend part of their day.",
			},
			{
				question: "Does Grok cite its sources?",
				answer:
					"It can. When Grok searches, it shows links to the web pages and posts it used for the answer. As with any AI tool, some answers come from the model's training alone, and those carry no sources that you can check.",
			},
		],
		seeAlso: [{ label: "How to show up in Grok", href: "/ai-search/grok" }],
	},
	{
		slug: "microsoft-copilot",
		term: "Microsoft Copilot",
		group: "platforms",
		short:
			"Microsoft's AI assistant, found in Bing, Windows, Edge and Microsoft 365, which answers with help from Bing's search index.",
		body: [
			"Copilot is the name Microsoft gives its AI assistants. The consumer version answers questions on the web, in the Edge browser and in Windows, and it grounds those answers in Bing search results with links to its sources.",
			"The same name covers Microsoft 365 Copilot, which works inside Word, Excel and Teams with a company's own files. For brand visibility it is the web-grounded Copilot that counts.",
		],
		why: "Copilot comes with software that many workplaces already run. A buyer may meet it without seeking it out, and its answers depend on how Bing sees your site.",
		how: [
			"Verify your site in Bing Webmaster Tools and check that it is indexed.",
			"Ask Copilot your buyers' questions and read the sources it links.",
			"Fix gaps in Bing's coverage of your site, since Copilot leans on it.",
		],
		related: ["ai-search-platforms", "bing-webmaster-tools", "answer-engines", "chatgpt-search"],
		product: copilot(),
		faqs: [
			{
				question: "Where does Copilot get its answers?",
				answer:
					"From Microsoft's AI models and from Bing. When a question needs current facts, Copilot searches Bing and builds its answer on the results, with links. A site missing from Bing's index is hard for it to cite.",
			},
			{
				question: "Is Copilot the same as Bing Chat?",
				answer:
					"Yes, in effect. Microsoft launched the assistant as Bing Chat in 2023 and renamed it Copilot later that year. The name now covers the assistant across Bing, Edge, Windows and the apps of Microsoft 365, such as Word.",
			},
		],
		seeAlso: [{ label: "How to show up in Copilot", href: "/ai-search/copilot" }],
	},
	{
		slug: "google-ai-mode",
		term: "Google AI Mode",
		group: "platforms",
		short: "Google's chat-style search, where you can ask follow-up questions, kept separate from AI Overviews.",
		body: [
			"AI Mode is a chat-style version of Google search that handles follow-up questions and longer reasoning. It runs on Gemini, as do AI Overviews and the standalone Gemini app, though each one behaves a little differently.",
			"Treat the three as related but distinct places your brand can appear. The levers that get you into one tend to help with the others.",
		],
		why: "AI Mode sits inside the search engine most people already use, so a buyer can slip into it from an ordinary search. Its answers are longer than an AI Overview, with room to compare options.",
		how: [
			"Ask AI Mode your buyers' questions, including the follow-ups.",
			"Compare its answers with AI Overviews for the same question.",
			"Keep your pages crawlable by Googlebot, since AI Mode draws on Google's index.",
		],
		related: ["google-ai-overviews", "gemini-search", "query-fan-out", "answer-engines"],
		product: {
			text: "On the Growth plan, CiteRank.com asks Google's AI Mode your questions once a day, apart from AI Overviews.",
			href: "/features/google-ai-mode-visibility-tracker",
			label: "Google AI Mode tracker",
		},
		faqs: [
			{
				question: "What is the difference between AI Mode and AI Overviews?",
				answer:
					"An AI Overview is a short summary above the normal results. AI Mode is a separate tab where the whole page is an AI answer and you can keep asking. The two often give different answers to the same question.",
			},
			{
				question: "Does AI Mode use the same index as Google Search?",
				answer:
					"Yes. AI Mode draws on Google's search index and its other data, such as the Knowledge Graph. It breaks a question into several searches and reads the results. Pages Google cannot crawl will not be among them.",
			},
		],
		seeAlso: [{ label: "How to show up in Gemini", href: "/ai-search/gemini" }],
	},
	{
		slug: "google-ai-overviews",
		term: "Google AI Overviews",
		plural: true,
		group: "platforms",
		short:
			"AI-generated summaries Google shows above traditional results for many queries, built on its Gemini models.",
		body: [
			"AI Overviews sit at the top of the results page and answer the query directly, linking to a handful of sources. They appear on a large number of searches, which makes them the AI answers most people encounter first.",
			"Appearing in them comes down to the same fundamentals as the rest of AEO: a clear direct answer, solid structure, topical authority, and a technically sound page that Google can crawl and trust.",
		],
		why: "An AI Overview takes the top of the page, above every ordinary result. If it answers the question and names a competitor, many readers will never scroll down to your listing.",
		how: [
			"Search your buyers' questions in Google and note which ones show an AI Overview.",
			"Check which pages each overview links to, and whether yours is among them.",
			"Make the page that should be cited answer the question in its first lines.",
		],
		related: ["google-ai-mode", "answer-engines", "ai-citations", "zero-click-search", "google-ai-overviews-tracker"],
		product: {
			text: `On the ${STARTER_PLAN.name} and ${TOP_PLAN.name} plans, CiteRank.com runs your questions as Google searches once a day and reads the AI Overview at the top.`,
			href: "/features/google-ai-overviews-rank-tracker",
			label: "Google AI Overviews tracker",
		},
		faqs: [
			{
				question: "Does every Google search show an AI Overview?",
				answer:
					"No. Google shows one only when its systems judge that a summary will help. Questions that ask how or why bring them up more often than a search for one website. The same search can show one today and none tomorrow.",
			},
			{
				question: "How do I get my page cited in an AI Overview?",
				answer:
					"There is no special markup for it. Google says the things that help in Search apply here too: pages it can crawl, helpful content and a clear answer. Pages that rank well for the question are often among the sources.",
			},
		],
		seeAlso: [{ label: "How to show up in AI Overviews", href: "/ai-search/google-ai-overviews" }],
	},
];
