import type { GlossaryTerm } from "@/data/glossary";

export const promptTerms: GlossaryTerm[] = [
	{
		slug: "prompt-monitoring",
		term: "Prompt monitoring",
		aka: ["Prompt tracking", "Prompt set"],
		group: "prompts",
		short: "Asking AI tools the same questions on a schedule to see how your brand shows up over time.",
		body: [
			"A prompt set is the defined list of questions you track, ideally the ones your buyers ask. Running it repeatedly turns noisy, one-off answers into a trend you can act on.",
			"Good sets mix buyer-intent questions, competitor comparisons, and broad category prompts. Measuring the same things consistently is what makes a real change stand out from normal variation.",
		],
		why: "One answer is an anecdote. The same question asked every day shows whether your brand is usually named, sometimes named or never named, and that pattern is what a plan can be built on.",
		how: [
			"Write the questions the way a buyer would say them, not as keywords.",
			"Keep the list stable, so this month can be compared with last month.",
			"Review the list every quarter, and swap out the questions nobody asks.",
		],
		related: ["prompt-volumes", "ai-visibility", "share-of-voice", "prompt-coverage", "prompt-analytics"],
		product: "prompts",
		faqs: [
			{
				question: "How many prompts should I monitor?",
				answer:
					"Enough to cover the main questions a buyer asks on the way to choosing you, and no more. A few dozen well-chosen questions tell you more than hundreds of near-duplicates. Add more when a new product or market needs them.",
			},
			{
				question: "How often should prompts be run?",
				answer:
					"Daily is a sound default. AI answers change from run to run, so frequent samples are needed to see the real pattern. A weekly check can miss a drop for days, and it can make a one-off answer look like a trend.",
			},
		],
		seeAlso: [{ label: "AI prompt tracking", href: "/blog/ai-prompt-tracking" }],
	},
	{
		slug: "prompt-analytics",
		term: "Prompt analytics",
		group: "prompts",
		short: "The study of tracked prompts and their answers: which questions name your brand, which do not, and why.",
		body: [
			"Prompt analytics turns a pile of saved answers into findings. For each question it shows how often you are named, where in the answer, in what tone, beside which competitors and from which sources.",
			"Grouped by topic or by stage of the buying journey, the same data shows patterns. You may be strong on questions about a feature and absent from questions about price, which tells you what to write next.",
		],
		why: "Totals hide the detail that matters. A healthy overall score can sit on top of a handful of important questions where you are never named, and only analysis by prompt brings them out.",
		how: [
			"Sort prompts by how often your brand is named, and start with the lowest.",
			"Group prompts by topic to see where whole subjects are weak.",
			"For each weak prompt, read the answer and its sources before deciding what to change.",
		],
		related: ["prompt-monitoring", "prompt-level-visibility", "prompt-coverage", "ai-search-analytics"],
		product: "prompts",
		faqs: [
			{
				question: "What does prompt analytics show?",
				answer:
					"It shows how each tracked question performs on its own. You see how often your brand is named, which competitors appear, the tone of the answer and the pages cited. That is the detail an overall score leaves out.",
			},
			{
				question: "How is prompt analytics different from keyword analytics?",
				answer:
					"Keyword analytics reports a rank and a number of clicks. Prompt analytics has no rank to report, because the result is a written answer. It measures presence, position and tone inside that answer instead of a place in a list.",
			},
		],
	},
	{
		slug: "prompt-coverage",
		term: "Prompt coverage",
		group: "prompts",
		short: "How much of what your buyers ask AI is included in the set of prompts you track.",
		body: [
			"Prompt coverage asks whether your tracked questions match the real ones. A set that only covers your product name will look healthy while missing the broad category questions where buyers first form a shortlist.",
			"Some reports use the phrase for a different figure: the share of tracked prompts in which your brand appears. Check which meaning a tool uses before comparing numbers.",
		],
		why: "You can only see what you track. A topic with no prompts is a blind spot, and a competitor can own it for months without the loss showing in any report.",
		how: [
			"Map your prompts against topics, buyer stages and markets, and look for the gaps.",
			"Add questions taken from sales calls, support tickets and site search.",
			"Use the searches AI tools run behind their answers to find wording you had not thought of.",
		],
		related: ["prompt-monitoring", "prompt-volumes", "query-fan-out", "journey-mapping", "platform-coverage"],
		product: "suggestions",
		faqs: [
			{
				question: "How do I know if my prompt coverage is good?",
				answer:
					"Check it against the buying journey. There should be questions for learning about the problem, comparing options and choosing a supplier. If a stage, a product line or a country has none, coverage is thin there.",
			},
			{
				question: "Should I track prompts that mention my brand?",
				answer:
					"Yes, but they should be the smaller part. Branded questions show what AI says about you, while unbranded ones show whether you are found at all. A set made only of branded prompts hides the harder problem.",
			},
		],
	},
	{
		slug: "prompt-engineering",
		term: "Prompt engineering",
		group: "prompts",
		short: "The craft of wording instructions to an AI model so that it gives the output you need.",
		body: [
			"Prompt engineering is about the input side. The same model answers very differently depending on how a request is phrased, what context it is given and what format is asked for.",
			"In AI visibility work the term has a narrower use. The prompts you track should be worded as real buyers ask, not tuned to flatter your brand, or the results will describe a question nobody types.",
		],
		why: "Small changes in wording can change which brands an answer names. Knowing this keeps a team from reading too much into one phrasing, and from tracking questions that were shaped to give a pleasing result.",
		how: [
			"Write tracked prompts in plain buyer language, with no leading detail.",
			"Test a few natural variants of an important question to see how stable the answer is.",
			"Keep the instructions for your own AI agents short, specific and versioned.",
		],
		related: ["prompt-monitoring", "user-queries", "large-language-models-llms", "context-window"],
		product: "suggestions",
		faqs: [
			{
				question: "Is prompt engineering the same as AEO?",
				answer:
					"No. Prompt engineering shapes the question to get a better answer from a model. AEO shapes the web so that ordinary questions produce answers that name you. One works on the input, and the other works on the sources.",
			},
			{
				question: "Does the wording of a prompt change which brands appear?",
				answer:
					"Often, yes. Adding a detail such as a budget, a region or a use case can reorder the list or swap names in and out. Tracking a few natural variants of a key question shows how much the answer depends on wording.",
			},
		],
	},
	{
		slug: "prompt-level-visibility",
		term: "Prompt-level visibility",
		group: "prompts",
		short:
			"Your brand's visibility measured one question at a time, instead of as a single average across all of them.",
		body: [
			"Prompt-level visibility gives each tracked question its own score: the share of its answers that name you, your usual position and the sources behind it.",
			"It is the opposite of a headline number. An average can hide two very different situations: named every time on half of your questions and never on the rest, or named half the time on all of them. Those call for different fixes.",
		],
		why: "Work is done one page and one question at a time. A score for each prompt tells you exactly where to act, and lets you see whether a change to a page moved the question it was written for.",
		how: [
			"Rank prompts from weakest to strongest, and work from the top of that list.",
			"Compare each prompt across AI tools, since a question can be strong on one and weak on another.",
			"After changing a page, watch the prompts it should affect for a few weeks.",
		],
		related: ["prompt-analytics", "prompt-monitoring", "ai-visibility-score", "ai-visibility-metrics"],
		product: "prompts",
		faqs: [
			{
				question: "Why look at visibility by prompt?",
				answer:
					"Because the average hides where you lose. A single score cannot show that you win every question about features and vanish on every question about price. Looking prompt by prompt points to the page that needs work.",
			},
			{
				question: "What counts as good visibility for one prompt?",
				answer:
					"It depends on the question. For a question about your own brand, you should be named almost every time. For a broad category question with many rivals, appearing in a steady share of answers is a strong result.",
			},
		],
	},
	{
		slug: "prompt-volumes",
		term: "Prompt volume",
		group: "prompts",
		short: "An estimate of how often people ask AI tools a given question or topic in a month.",
		body: [
			"Prompt volume is the AI-era version of search volume. It answers the question every marketer asks first: is anybody actually asking this?",
			"The figure is always an estimate. AI companies do not publish what people type, so volumes are modelled from samples of real usage, from search data and from panels. Treat them as a guide to relative size, not as a count.",
		],
		why: "Volume keeps effort pointed at questions that are asked. Without it a team can spend months winning a prompt that almost nobody types, while a busy one goes untracked.",
		how: [
			"Use volume to rank prompts against each other, not as an exact number.",
			"Weigh it against intent: a small prompt from a ready buyer can beat a large vague one.",
			"Recheck volumes from time to time, since what people ask shifts.",
		],
		related: ["prompt-monitoring", "ai-visibility", "long-tail-queries", "prompt-coverage", "user-queries"],
		product: "prompts",
		faqs: [
			{
				question: "Where do prompt volume numbers come from?",
				answer:
					"They are estimates. No AI company publishes how often each question is asked, so tools model volume from usage samples, panels and search data. Two tools can show quite different numbers for the same prompt.",
			},
			{
				question: "Is prompt volume the same as search volume?",
				answer:
					"No. Search volume counts keyword searches in a search engine. Prompt volume estimates the questions put to AI tools, which are longer and more varied. A topic can be large in one of them and small in the other.",
			},
		],
		seeAlso: [
			{ label: "How often to run prompt tracking", href: "/blog/ai-prompt-tracking" },
			{ label: "What prompt tracking misses", href: "/blog/multi-turn-ai-search" },
		],
	},
	{
		slug: "query-fan-out",
		term: "Query fan-out",
		group: "prompts",
		short:
			"The way an AI tool splits one question into several web searches, then writes its answer from all the results.",
		body: [
			"When a question is broad, an AI tool does not run it as a single search. It breaks it into narrower searches, each covering one angle, and runs them at the same time. Google uses the name query fan-out for this in AI Mode, and other tools work in a similar way.",
			"The pages that get read are the ones found by those narrower searches, not by the question as the person typed it. A page can be cited for a question it never mentions, because it answered one of the searches behind it.",
		],
		why: "The searches behind an answer are the real keywords of AI search. Knowing them tells you which pages to write or improve, in the wording the tool itself uses.",
		how: [
			"Collect the searches an AI tool ran for your tracked questions, where the tool shows them.",
			"Group them by theme, and note the ones that come up again and again.",
			"Make sure you have a page that answers each recurring search directly.",
		],
		related: [
			"query-expansion",
			"google-ai-mode",
			"chatgpt-search",
			"multi-step-retrieval",
			"rag-retrieval-augmented-generation",
		],
		product: "fanout",
		faqs: [
			{
				question: "Why do AI tools fan out a query?",
				answer:
					"One search rarely covers a full question. By running several narrower searches, the tool gathers pages on each part: price, features, reviews and so on. The answer it writes is a blend of what those searches returned.",
			},
			{
				question: "Can I see the searches behind an AI answer?",
				answer:
					"Sometimes. Some AI tools show the searches they ran, and others keep them hidden from the reader. Where they are visible, they can be collected over many answers to show which searches a topic sets off most often.",
			},
		],
	},
	{
		slug: "query-expansion",
		term: "Query expansion",
		group: "prompts",
		short:
			"Rewriting or adding to a search query so that it finds relevant pages the original wording would have missed.",
		body: [
			"Query expansion is an old idea from information retrieval. A system adds synonyms, related terms or spelled-out versions of a query, so a search for one phrase also finds pages that use another.",
			"AI tools do this with a language model. Before searching, the model may rephrase the question, add context such as the current year, or write several versions of it. Query fan-out is expansion taken further, into many separate searches.",
		],
		why: "Your page does not have to match the buyer's exact words, but it does have to match one of the expanded versions. Pages that use the natural vocabulary of a topic are found more often.",
		how: [
			"Use the words your buyers use, and their common alternatives, in headings and text.",
			"Cover related questions on the same page where they belong together.",
			"Look at the rewritten searches AI tools run to learn the terms they add.",
		],
		related: ["query-fan-out", "semantic-search", "search-intent", "information-retrieval"],
		product: "fanout",
		faqs: [
			{
				question: "What is the difference between query expansion and query fan-out?",
				answer:
					"Expansion widens one query with extra or alternative terms. Fan-out splits a question into several separate searches, each on one aspect of it. Fan-out can be seen as expansion carried a step further by a language model.",
			},
			{
				question: "Does query expansion change how I should write?",
				answer:
					"A little. You no longer need to repeat one exact phrase, because the system looks for related wording too. It helps more to cover a topic fully and to use the terms a buyer would naturally use when asking about it.",
			},
		],
	},
	{
		slug: "intent-matching",
		term: "Intent matching",
		group: "prompts",
		short: "Working out what a person wants from their question, and returning the content that serves that purpose.",
		body: [
			"Two people can type the same words and want different things. Intent matching is the step where a search engine or AI tool decides which need is behind a question: to learn, to compare, to buy or to find a specific site.",
			"An AI tool then picks sources to fit. A question that signals a purchase draws on reviews and product pages, while a question about how something works draws on guides. A page gets used when its purpose lines up with the purpose of the question.",
		],
		why: "A page built for the wrong intent is passed over, however good it is. A sales page rarely answers a how-to question, and a long guide rarely wins a question from someone ready to buy.",
		how: [
			"Label each tracked prompt with its intent before judging the answer.",
			"Check that the page you want cited has the same purpose as the question.",
			"Where intent is mixed, give the short answer first and the detail after.",
		],
		related: ["search-intent", "intent-signals", "semantic-search", "user-queries"],
		product: "suggestions",
		faqs: [
			{
				question: "How do AI tools work out intent?",
				answer:
					"They read the wording and the context. Words such as best, versus, price or how to are strong clues, and earlier turns in a conversation add more. The model uses these to decide what kind of answer and sources fit.",
			},
			{
				question: "Why is my page not used although it is on topic?",
				answer:
					"Being on topic is not enough if the page serves a different purpose. A question from someone comparing options calls for a comparison, not a product tour. Check whether your page does the job that the question is asking for.",
			},
		],
	},
	{
		slug: "intent-signals",
		term: "Intent signals",
		plural: true,
		group: "prompts",
		short: "The clues in a question or in a person's behavior that show what they are trying to do.",
		body: [
			"Intent signals are the evidence that intent matching works from. In a typed question they are words: buy, compare, near me, how to, alternative to. In a conversation they include everything said before.",
			"Marketers use the same phrase for buying signals in general, such as a visit to a pricing page. In AI search the useful version is narrower: which of the questions people ask show that a purchase is close.",
		],
		why: "Prompts with strong buying signals are worth the most. Being named when someone asks which product to choose matters more than being named when they ask what a term means.",
		how: [
			"Mark your tracked prompts as learning, comparing or buying.",
			"Give the buying prompts the most attention in reports.",
			"Watch the AI referral visits that land on pricing or sign-up pages.",
		],
		related: ["intent-matching", "search-intent", "user-queries", "journey-mapping"],
		product: "suggestions",
		faqs: [
			{
				question: "What are examples of intent signals?",
				answer:
					"Words such as best, cheapest, review, versus and alternative signal that someone is choosing. Words such as what is and how does signal that they are still learning. Follow-up questions about price signal a decision is near.",
			},
			{
				question: "Why sort prompts by intent?",
				answer:
					"Not all visibility is worth the same. A mention in an answer to a buying question reaches someone who is about to choose. Sorting prompts by intent shows whether you are present where decisions are being made.",
			},
		],
	},
	{
		slug: "user-queries",
		term: "User queries",
		plural: true,
		group: "prompts",
		short:
			"The questions and requests people actually type or speak to a search engine or an AI tool, in their own words.",
		body: [
			"A user query is the raw input: what a real person wrote, with their phrasing, their context and sometimes their mistakes. In AI tools these read as full sentences, and often several sentences.",
			"They differ from the tidy keywords in a planning tool. People ask AI things they would never type into a search box, with detail about their situation, and they follow up. Most of this is private, so it has to be estimated or sampled.",
		],
		why: "Everything else in AI visibility is built on a guess about what users ask. The closer your tracked prompts are to real queries, the more your numbers mean.",
		how: [
			"Collect real wording from sales calls, support chats and on-site search.",
			"Ask customers what they typed into an AI tool before they found you.",
			"Prefer natural questions to keyword strings when you write tracked prompts.",
		],
		related: ["prompt-volumes", "search-intent", "long-tail-queries", "conversational-search", "prompt-monitoring"],
		product: "suggestions",
		faqs: [
			{
				question: "How are AI queries different from search queries?",
				answer:
					"They are longer and more personal. A search query is often two or three words, while an AI query can be a paragraph with a budget, a team size and a deadline in it. People also ask follow-up questions in the same chat.",
			},
			{
				question: "Can I see what users ask AI about my brand?",
				answer:
					"Not directly. AI companies keep conversations private, so no report lists the real questions. You can estimate them from your own customers, from search data and from the tools that model prompt volumes for a topic.",
			},
		],
	},
	{
		slug: "long-tail-queries",
		term: "Long-tail queries",
		plural: true,
		group: "prompts",
		short: "Specific, detailed searches that are each made rarely but together make up a large share of all searches.",
		body: [
			"The long tail is the huge number of narrow queries behind the few popular ones. A query such as running shoes is the head. Waterproof trail shoes for wide feet under a set budget is the tail.",
			"AI tools have made the tail longer. People write whole paragraphs describing what they need, so almost every question is unique. No one can target them one by one, but pages that cover the specifics well get picked up across many of them.",
		],
		why: "Long-tail questions come from people who know what they want. They are closer to a decision, and there is less competition to be the source that answers them.",
		how: [
			"Answer specific situations on your pages: who it is for, limits, prices, comparisons.",
			"Track a sample of detailed prompts beside the broad ones.",
			"Use the searches AI tools run behind their answers to find narrow topics you have not covered.",
		],
		related: ["user-queries", "search-intent", "conversational-search", "prompt-volumes", "query-fan-out"],
		product: "fanout",
		faqs: [
			{
				question: "Why do long-tail queries matter more in AI search?",
				answer:
					"People give AI tools far more detail than they give a search box. Most questions are therefore specific and rarely repeated word for word. A brand has to be the right answer for many narrow needs, not for one keyword.",
			},
			{
				question: "How do I optimize for long-tail queries?",
				answer:
					"Cover the details. Pages that spell out use cases, limits, prices and comparisons give an AI tool something to match against a specific question. One thorough page can serve many narrow queries at the same time.",
			},
		],
	},
	{
		slug: "search-intent",
		term: "Search intent",
		group: "prompts",
		short: "The purpose behind a search: what the person wants to know, find or do.",
		body: [
			"Search intent is usually sorted into four kinds. Informational means the person wants to learn. Navigational means they want a particular site. Commercial means they are comparing options. Transactional means they are ready to act.",
			"The same framework fits AI questions, with one change. A single conversation often moves through several intents, from what is this to which should I buy, so a brand has to hold its place as the purpose shifts.",
		],
		why: "Intent decides what kind of answer is given and which sources are used. Knowing the intent of your key questions tells you what kind of page has a chance of being cited for each.",
		how: [
			"Sort your tracked prompts into the four kinds of intent.",
			"Check that each has a page of the matching type: guide, comparison or product page.",
			"Report visibility by intent, so buying questions are not lost in an average.",
		],
		related: ["intent-matching", "intent-signals", "user-queries", "journey-mapping"],
		product: "suggestions",
		faqs: [
			{
				question: "What are the types of search intent?",
				answer:
					"Four are commonly used. Informational searches seek knowledge, navigational ones seek a known site, commercial ones compare options, and transactional ones aim to buy or sign up. Many questions blend more than one.",
			},
			{
				question: "Does search intent apply to AI prompts?",
				answer:
					"Yes. An AI tool also has to judge what a person wants before it answers. The intent shapes the form of the answer and the sources behind it. A comparison question draws on different pages than a how-to question does.",
			},
		],
	},
	{
		slug: "journey-mapping",
		term: "Journey mapping",
		group: "prompts",
		short:
			"Laying out the steps a buyer takes from first question to purchase, and the questions they ask at each one.",
		body: [
			"A journey map follows a buyer through stages: noticing a problem, exploring ways to solve it, comparing suppliers and deciding. For AI search, each stage is written as the questions a person would put to an assistant.",
			"The map becomes the plan for what to track. It shows whether your prompts cover every stage, or only the last one where your brand is already known.",
		],
		why: "Buyers form a shortlist early, on broad questions that name no brand. A map makes sure you measure those early stages too, where being absent costs the most and is noticed the least.",
		how: [
			"Write five to ten questions for each stage of your buyer's journey.",
			"Track them all, and report visibility stage by stage.",
			"Look for the stage where you drop out, and build content for it first.",
		],
		related: ["search-intent", "prompt-coverage", "user-queries", "intent-signals", "ai-content-strategy"],
		product: "suggestions",
		faqs: [
			{
				question: "Why map the journey for AI search?",
				answer:
					"AI is used at every stage of a purchase, not just the end. A map turns each stage into questions you can track. It shows where buyers first meet your competitors, and where your brand joins the conversation too late.",
			},
			{
				question: "Which journey stage matters most for AI visibility?",
				answer:
					"The early and middle stages are the ones most often missed. Buyers ask broad questions there and form a shortlist from the answers. A brand that only shows up for its own name has already lost those buyers.",
			},
		],
	},
];
