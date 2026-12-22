import type { GlossaryTerm } from "@/data/glossary";

export const measurementTerms: GlossaryTerm[] = [
	{
		slug: "ai-visibility-analytics",
		term: "AI visibility analytics",
		group: "measurement",
		short:
			"Turning the answers collected from AI tools into figures and trends that explain where a brand stands and why.",
		body: [
			"Analytics is the step after collection. Thousands of saved answers become a handful of measures: how often you are named, how often cited, in what position and tone, and against which competitors.",
			"The value is in the cuts. The same data split by AI tool, by topic, by country or by week shows where a change happened, which is the first thing needed to explain it.",
		],
		why: "A number that only goes up or down is hard to act on. Analytics that can be broken down turns a movement in visibility into a named cause, such as one topic on one AI tool.",
		how: [
			"Start from the overall trend, then split it by AI tool and by topic.",
			"Look for the part that moved most, and read sample answers from it.",
			"Tie each finding to an action and a date, so the next period shows whether it worked.",
		],
		related: [
			"ai-visibility-metrics",
			"ai-visibility-score",
			"ai-search-analytics",
			"prompt-analytics",
			"ai-visibility-monitoring",
		],
		product: "overview",
		faqs: [
			{
				question: "What does AI visibility analytics include?",
				answer:
					"It includes the measures built from collected answers: mention rate, citation rate, share of voice, position and sentiment. Each can be split by AI tool, topic, country and period. The answers behind every figure are kept too.",
			},
			{
				question: "How is it different from web analytics?",
				answer:
					"Web analytics counts what visitors do on your site. AI visibility analytics counts what AI tools say before anyone visits. The first cannot see an answer that named a competitor in your place, and the second can.",
			},
		],
	},
	{
		slug: "ai-visibility-metrics",
		term: "AI visibility metrics",
		plural: true,
		group: "measurement",
		short:
			"The measures used to describe a brand's presence in AI answers, such as mention rate, citation rate and share of voice.",
		body: [
			"A small set of metrics does most of the work. Mention rate is the share of answers that name you. Citation rate is the share that cite your pages. Share of voice compares your mentions with competitors'. Position records how early in an answer you appear, and sentiment records the tone.",
			"No standard defines these yet. Two tools can use the same name for different calculations, so a metric is only as useful as its stated method.",
		],
		why: "Metrics make visibility something a team can discuss. They let you set a baseline, agree a target and tell whether the month's work changed anything.",
		how: [
			"Choose three or four metrics, and define each in writing.",
			"Record the baseline before making changes.",
			"Report the same metrics, calculated the same way, every period.",
		],
		related: ["ai-visibility-score", "share-of-voice", "citation-rate", "mention-frequency", "geo-metrics"],
		product: "score",
		faqs: [
			{
				question: "Which AI visibility metrics matter most?",
				answer:
					"Mention rate, citation rate and share of voice cover most needs. The first two show how present you are, and the third shows how you compare. Position and sentiment add detail about the quality of that presence.",
			},
			{
				question: "Why do metrics differ between tools?",
				answer:
					"There is no shared standard yet. Tools differ in which questions they ask, how often, on which AI tools and how they count a mention. Compare a metric over time within one tool before comparing it across tools.",
			},
		],
		seeAlso: [{ label: "What metrics matter for AI search", href: "/blog/iab-ai-visibility-metrics" }],
	},
	{
		slug: "ai-visibility-monitoring",
		term: "AI visibility monitoring",
		group: "measurement",
		short: "Watching a brand's presence in AI answers continuously, so that changes are noticed when they happen.",
		body: [
			"Monitoring is tracking with an alarm attached. The same questions are asked on a schedule, the results are compared with the days before, and a meaningful change is brought to someone's attention.",
			"What counts as meaningful needs care. Answers vary naturally from run to run, so monitoring looks for shifts that last, or that are larger than the usual noise.",
		],
		why: "Visibility can fall for reasons outside your control: a model update, a competitor's new page, a lost source. Monitoring shortens the time between the fall and your response.",
		how: [
			"Set a normal range for each key measure from a few weeks of data.",
			"Act on changes that stay outside that range for more than a day or two.",
			"Send each alert to the person who can act, with the affected questions attached.",
		],
		related: [
			"ai-visibility-tracking",
			"ai-search-monitoring",
			"mention-monitoring",
			"citation-monitoring",
			"ai-visibility-analytics",
		],
		product: "actions",
		faqs: [
			{
				question: "What is the difference between monitoring and tracking?",
				answer:
					"The words are often used for the same thing. Where a line is drawn, tracking is the regular collection of results. Monitoring adds the watching: comparing each day with the last and raising an alert on a real change.",
			},
			{
				question: "What should trigger an alert?",
				answer:
					"A change that is larger than normal day-to-day variation, and that lasts. A sudden drop across many questions is one case. A competitor overtaking you, or a new wrong claim about your brand, are two more worth an alert.",
			},
		],
	},
	{
		slug: "ai-visibility-score",
		term: "AI visibility score",
		article: "an",
		group: "measurement",
		short: "One number for how often AI names and cites you, compared with your competitors.",
		body: [
			"A visibility score compresses several metrics into one figure so you can track direction at a glance. The exact formula varies by tool, which is why how it is calculated matters.",
			"A score you cannot inspect is hard to trust or reproduce. Open methodology lets you see what went into the number, rather than taking a vendor's word for it.",
		],
		why: "A single number is what gets reported upward. It gives a team one line to watch, as long as everyone knows what is inside it and looks at the parts when it moves.",
		how: [
			"Find out which inputs your score combines, and with what weights.",
			"Follow the trend over weeks, not the value on one day.",
			"When the score moves, open the parts to see which one changed.",
		],
		related: ["ai-visibility", "share-of-voice", "ai-visibility-metrics", "prompt-level-visibility"],
		product: "score",
		faqs: [
			{
				question: "How is an AI visibility score calculated?",
				answer:
					"Each tool has its own formula. Most combine how often a brand is named, how often it is cited and how prominently it appears. Ask for the method in writing, because a score with a hidden formula cannot be checked.",
			},
			{
				question: "Can I compare scores from two different tools?",
				answer:
					"Not reliably. The tools ask different questions, on different AI tools, and weigh the results differently. Use one tool's score to follow your own trend, and treat a second tool's number as a separate scale.",
			},
		],
		seeAlso: [
			{ label: "Why two tools give different scores", href: "/blog/why-ai-visibility-scores-differ" },
			{ label: "What metrics matter for AI search", href: "/blog/iab-ai-visibility-metrics" },
		],
	},
	{
		slug: "ai-visibility-tracking",
		term: "AI visibility tracking",
		group: "measurement",
		short: "Recording, on a regular schedule, whether and how AI tools mention a brand for a fixed set of questions.",
		body: [
			"Tracking is the collection side of the work. A set of questions is put to each AI tool at a fixed interval, and every answer is stored with its date, its sources and the brands it names.",
			"How the questions are asked matters. An answer taken from an AI tool's own interface can differ from one requested through a developer API, because the consumer product adds its own search and instructions.",
		],
		why: "Without a record there is nothing to compare against. Tracking builds the history that shows whether your work, a competitor's or a model update moved the answers.",
		how: [
			"Fix the questions, the AI tools, the countries and the schedule before you start.",
			"Keep the full text of every answer, not only the counts.",
			"Leave the setup unchanged long enough to build a baseline.",
		],
		related: ["ai-visibility-monitoring", "prompt-monitoring", "aeo-tracking", "ai-rank-tracking", "ai-visibility"],
		product: "method",
		faqs: [
			{
				question: "How does AI visibility tracking work?",
				answer:
					"A tracker sends your chosen questions to each AI tool on a schedule and saves the answers. It then checks each one for your brand, your competitors and the pages cited. The results build into a history you can chart.",
			},
			{
				question: "Can I track AI visibility by hand?",
				answer:
					"For a handful of questions, yes. Beyond that it becomes slow and unreliable, because answers change between runs and need many samples. A person's own account history can also color the answers they are shown.",
			},
		],
	},
	{
		slug: "ai-search-analytics",
		term: "AI search analytics",
		group: "measurement",
		short:
			"Measurement of how a brand performs in AI search as a whole: answers, citations and the visits that follow.",
		body: [
			"AI search analytics joins two views. The first looks at the answers themselves: mentions, citations, position and tone. The second looks at what reaches your site: visits referred by AI tools, the pages they land on and what those visitors do.",
			"Neither view is complete alone. Answers show influence that never becomes a click. Traffic shows the part of that influence you can tie to revenue.",
		],
		why: "Leaders ask what AI search is worth. Analytics that connects presence in answers to visits and conversions lets a team reply with evidence.",
		how: [
			"Track answer measures and AI referral traffic in the same report.",
			"Split referral traffic by AI tool and by landing page.",
			"Compare the pages AI cites with the pages AI visitors land on.",
		],
		related: [
			"ai-visibility-analytics",
			"ai-traffic-analytics",
			"ai-attribution",
			"prompt-analytics",
			"ai-search-monitoring",
		],
		product: "traffic",
		faqs: [
			{
				question: "What does AI search analytics measure?",
				answer:
					"It measures two things. One is your presence in AI answers: how often you are named and how often you are cited. The other is the traffic AI tools send to your site, and what those visitors go on to do there.",
			},
			{
				question: "Can Google Analytics show AI search performance?",
				answer:
					"Only part of it. It can show visits that arrive from AI tools when the referrer is passed along. It cannot show the answers themselves, so an answer that named your brand without a click leaves no trace in it at all.",
			},
		],
		seeAlso: [{ label: "Can Search Console measure AI visibility?", href: "/blog/search-console-ai-visibility" }],
	},
	{
		slug: "ai-search-monitoring",
		term: "AI search monitoring",
		group: "measurement",
		short: "Regularly checking AI search tools for what they say on the questions that matter to a business.",
		body: [
			"AI search monitoring is the wider watch. Beyond your own brand, it follows how AI tools answer the questions of your market: which competitors rise, which sources they lean on and how the answers change after a model update.",
			"It treats AI tools as a channel to be observed, in the way a team already observes search results or social media.",
		],
		why: "The market inside AI answers moves without notice. A competitor can become the usual recommendation in your category, and only regular checks will show it.",
		how: [
			"Monitor category questions as well as questions about your brand.",
			"Keep a list of competitors to watch, and add new names that appear in answers.",
			"Note the dates of major model releases, and compare results before and after.",
		],
		related: [
			"ai-visibility-monitoring",
			"ai-competitor-analysis",
			"mention-monitoring",
			"ai-search-analytics",
			"prompt-monitoring",
		],
		product: "competitors",
		faqs: [
			{
				question: "What should AI search monitoring cover?",
				answer:
					"Cover your brand, your main competitors and the broad questions of your category. Watch the answers and the sources behind them. Include every AI tool your buyers use, since each one tells a slightly different story.",
			},
			{
				question: "Who should own AI search monitoring?",
				answer:
					"Usually the team that owns search or brand, since the skills overlap. What matters more is that one person is responsible for reading the results and acting on them. Monitoring that nobody reads changes nothing.",
			},
		],
		seeAlso: [{ label: "Who should own AI visibility?", href: "/blog/who-should-own-ai-visibility" }],
	},
	{
		slug: "ai-rank-tracking",
		term: "AI rank tracking",
		group: "measurement",
		short:
			"Recording where a brand appears within AI answers, such as first, third or not at all, for a set of questions.",
		body: [
			"AI answers have no numbered results page, but they do have an order. When an answer lists options, some brand is named first. Rank tracking records that position each time the question is asked.",
			"Because answers vary, position is reported as an average or a spread over many runs. A brand might be first in some answers, fourth in others and missing from the rest, and all three facts matter.",
		],
		why: "Readers give most of their attention to the first names in a list. Moving up the order in answers to a buying question can matter as much as appearing at all.",
		how: [
			"Record your position in each answer that lists several brands.",
			"Report the average position together with how often you appear.",
			"Compare your position with the same competitors over time.",
		],
		related: [
			"llm-rank-tracker",
			"rank-tracking-data",
			"ai-visibility-tracking",
			"prompt-level-visibility",
			"share-of-voice",
		],
		product: "score",
		faqs: [
			{
				question: "Do AI answers have rankings?",
				answer:
					"Not in the way a results page does. There is no fixed list of ten positions. But many answers name brands in an order, and that order can be recorded across many runs to give each brand an average position.",
			},
			{
				question: "Is AI rank tracking the same as SEO rank tracking?",
				answer:
					"No. SEO rank tracking records a page's place in a stable list of results. AI rank tracking records a brand's place inside a written answer that changes between runs. It needs many samples before it means much.",
			},
		],
	},
	{
		slug: "llm-rank-tracker",
		term: "LLM rank tracker",
		article: "an",
		group: "measurement",
		short: "A tool that records how and where language models mention a brand across a set of prompts over time.",
		body: [
			"An LLM rank tracker is software for AI rank tracking. It sends prompts to models such as those behind ChatGPT, Gemini and Claude, stores the answers and reports each brand's presence and position.",
			"Trackers differ in ways that change the results: whether they use the consumer interface or an API, how often they run, which countries they cover and how they detect a brand in text.",
		],
		why: "The tracker is the instrument every later decision rests on. One that samples rarely, or asks through a route real users never take, can give a confident number that is wrong.",
		how: [
			"Ask how the tracker collects answers, and how often.",
			"Check that you can read the full answer behind every figure.",
			"Test it on a few prompts you have checked by hand.",
		],
		related: ["ai-rank-tracking", "rank-tracking-data", "ai-visibility-tracking", "llm-visibility"],
		product: "method",
		faqs: [
			{
				question: "What does an LLM rank tracker do?",
				answer:
					"It asks AI models a fixed list of prompts on a schedule and saves every answer. It then reports how often each brand is named, in what position and with which sources. The history shows how that changes over time.",
			},
			{
				question: "How do I choose an LLM rank tracker?",
				answer:
					"Look at method before features. Check which AI tools it covers, how it asks them, how often it runs and whether answers are kept in full. A tracker that explains its method in plain words is easier to trust and to check.",
			},
		],
	},
	{
		slug: "rank-tracking-data",
		term: "Rank tracking data",
		group: "measurement",
		short:
			"The records a rank tracker produces: positions over time for a brand or page, by query, engine and location.",
		body: [
			"In SEO, rank tracking data is a table of keywords and positions by date. It shows which pages rise and fall in the results for the searches a site cares about.",
			"In AI search the same idea yields different data: for each prompt and each run, whether the brand appeared, in what position and with which sources. The two sets are best read together, since AI tools find many of their sources through search.",
		],
		why: "Position history is evidence. It shows when a change happened, which makes it possible to connect a rise or a fall to something you or a competitor did.",
		how: [
			"Keep classic keyword rankings and AI answer positions in one view.",
			"Mark the dates of site changes and model releases on the timeline.",
			"Look for pages that rank well in search but are not cited by AI, and the reverse.",
		],
		related: ["ai-rank-tracking", "llm-rank-tracker", "organic-visibility", "ai-search-analytics", "dataforseo"],
		product: {
			text: "With Google Search Console connected, CiteRank.com shows your Google clicks and queries beside what AI answers say.",
			href: "/integration/google-search-console-gsc",
			label: "Google Search Console integration",
		},
		faqs: [
			{
				question: "What is rank tracking data used for?",
				answer:
					"It is used to see how visibility changes over time. Teams read it to judge whether their work is paying off and to spot a drop early. It also lets them compare themselves with competitors on the same searches.",
			},
			{
				question: "Does a high search ranking mean AI will cite the page?",
				answer:
					"Not always. Ranking well makes a page more likely to be found by an AI tool's search, but the tool still picks what to use. Pages lower down are sometimes cited, and top results are sometimes passed over entirely.",
			},
		],
		seeAlso: [{ label: "Does ranking get you cited by AI?", href: "/blog/rankings-and-ai-citations" }],
	},
	{
		slug: "ai-benchmarking",
		term: "AI benchmarking",
		group: "measurement",
		short:
			"Measuring a brand's AI visibility against competitors or a category average, to judge whether a result is good.",
		body: [
			"A visibility figure means little alone. The same mention rate could be excellent in a crowded market and poor in one with two players. Benchmarking supplies the comparison.",
			"The usual benchmark is a set of named competitors measured on the same questions, on the same AI tools, over the same period. Anything less alike is not a fair comparison.",
		],
		why: "Targets need context. A benchmark tells you whether to defend a lead or close a gap, and how far ahead the leader really is.",
		how: [
			"Choose three to five direct competitors, and track them on your questions.",
			"Compare mention rate, citation rate and position side by side.",
			"Review the benchmark each quarter, and add any new rival that appears in answers.",
		],
		related: [
			"ai-competitor-analysis",
			"share-of-voice",
			"competitive-intelligence-for-ai-search",
			"ai-visibility-metrics",
		],
		product: "competitors",
		faqs: [
			{
				question: "What should I benchmark against?",
				answer:
					"Benchmark against the brands your buyers compare you with. Measure them on the same questions and AI tools as yourself. Adding the category leader, even if it is not a direct rival, shows what the ceiling looks like.",
			},
			{
				question: "How often should benchmarks be updated?",
				answer:
					"Keep the tracking continuous, and review the comparison each month or quarter. Add any new brand that starts to appear in the answers. A major model update is a good reason for an extra review in between those dates.",
			},
		],
	},
	{
		slug: "ai-competitor-analysis",
		term: "AI competitor analysis",
		group: "measurement",
		short:
			"Studying how competitors appear in AI answers: where they are named, what is said and which sources back them.",
		body: [
			"Competitor analysis in AI search starts with the answers to shared questions. It records which rivals are named, how often, in what order and with what description.",
			"Then it looks underneath. The pages cited for a competitor show why the AI tool favors it: a strong comparison article, a set of reviews, a detailed guide. Those are the things to match or beat.",
		],
		why: "Every answer that names a rival and not you shows a specific loss. Seeing why they were chosen turns that loss into a list of things to build.",
		how: [
			"List the questions where a competitor is named and you are not.",
			"Open the sources cited in those answers.",
			"Note what the rival has that you lack: a page, a review profile, a mention on a key site.",
		],
		related: [
			"ai-benchmarking",
			"competitive-intelligence-for-ai-search",
			"share-of-voice",
			"ai-citation-opportunities",
		],
		product: "competitors",
		faqs: [
			{
				question: "How do I see which competitors AI recommends?",
				answer:
					"Ask the questions your buyers ask and record every brand named. Repeat this over many runs, since the list changes. The names that appear most often, and earliest in the answer, are the ones AI treats as the leaders.",
			},
			{
				question: "What should I learn from a competitor's AI visibility?",
				answer:
					"Learn where their advantage comes from. Check which of their pages are cited and which outside sites speak for them. That shows whether to answer with better content, more reviews or coverage in the same places.",
			},
		],
		seeAlso: [{ label: "Competitor analysis for AI search", href: "/blog/ai-competitor-analysis" }],
	},
	{
		slug: "competitive-intelligence-for-ai-search",
		term: "Competitive intelligence for AI search",
		group: "measurement",
		short:
			"Ongoing collection and use of what AI answers reveal about a market: who is recommended, why, and how that shifts.",
		body: [
			"Competitive intelligence is competitor analysis made continuous. It follows the whole field over time: new names entering answers, old ones fading, and changes in how each brand is described.",
			"AI answers are a useful source for it because they summarize what the web says. How an assistant describes a rival's strengths and weaknesses is a compressed view of that rival's public reputation.",
		],
		why: "It gives a team warning. A change in how AI describes a competitor, or a new name in the answers, is a sign that something in the market has moved.",
		how: [
			"Track category questions that name no brand, to see who the AI tools bring up.",
			"Save how each competitor is described, and compare the wording over time.",
			"Share a short summary with sales and product each month.",
		],
		related: ["ai-competitor-analysis", "ai-benchmarking", "ai-search-monitoring", "share-of-voice"],
		product: "competitors",
		faqs: [
			{
				question: "How is competitive intelligence different from competitor analysis?",
				answer:
					"Analysis is a study at one point in time. Intelligence is the continuous version: collecting the same signals every day and passing on what changed. One produces a report, and the other produces a steady feed.",
			},
			{
				question: "What can AI answers reveal about competitors?",
				answer:
					"They show which rivals are recommended for which needs, and how each is described. They also show the sources behind those descriptions. Together that is a readable summary of how the market sees each brand.",
			},
		],
	},
	{
		slug: "share-of-voice",
		term: "Share of voice",
		group: "measurement",
		short:
			"The percentage of AI answers about your category in which your brand appears, measured against competitors.",
		body: [
			"Share of voice is comparative, which is what makes it useful. A raw mention count only tells you that you appeared; share of voice tells you whether you are winning or losing the answer against specific rivals.",
			"There is no single formula. The two common methods are mention-count share, your mentions divided by the total across you and your competitors, and presence share, the portion of tracked prompts where your brand appears at all.",
			"If an engine names a competitor in eight of ten category questions and you in three, the problem is concrete enough to prioritize, which is why it is usually the most actionable number in AI search.",
		],
		why: "Share of voice turns visibility into a contest with named opponents. It shows who holds the answers in your category today, and whether you are gaining on them or falling behind.",
		how: [
			"Fix the list of competitors, and keep it the same between periods.",
			"Count mentions for every brand on the same questions.",
			"Divide your mentions by the total for all brands, and follow the trend.",
		],
		related: ["brand-mentions", "ai-visibility", "ai-visibility-score", "ai-benchmarking", "mention-frequency"],
		product: "competitors",
		faqs: [
			{
				question: "How is share of voice calculated in AI search?",
				answer:
					"The common method divides your brand's mentions by the mentions of all tracked brands on the same questions. Another counts the share of questions where you appear at all. Check which one a report uses before reading it.",
			},
			{
				question: "What is a good share of voice?",
				answer:
					"It depends on how many competitors are in the set. With five brands, an even split would give each of them a fifth. What matters is your share against your closest rivals, and whether it is growing or shrinking.",
			},
		],
		seeAlso: [{ label: "AI share of voice", href: "/blog/ai-share-of-voice" }],
	},
	{
		slug: "mention-frequency",
		term: "Mention frequency",
		aka: ["Mention rate"],
		group: "measurement",
		short: "How often a brand is named in AI answers over a period, as a count or as a share of all answers.",
		body: [
			"Mention frequency is the simplest measure of presence. Count the answers that name your brand, and divide by all the answers collected for your questions. Reported as a percentage it is often called mention rate.",
			"It says nothing about quality. A brand can be mentioned often but late in the answer, or in an unflattering light, so frequency is read together with position and sentiment.",
		],
		why: "Frequency is the base layer. Before asking how well AI describes you, you need to know how often it brings you up at all.",
		how: [
			"Count the answers naming your brand, per question and in total.",
			"Express the count as a share of answers, so periods of different length compare.",
			"Watch frequency by AI tool, since it can differ widely.",
		],
		related: ["brand-mentions", "ai-mentions", "share-of-voice", "citation-rate", "mention-monitoring"],
		product: "mentions",
		faqs: [
			{
				question: "What is the difference between mention frequency and share of voice?",
				answer:
					"Mention frequency looks at your brand alone: in what share of answers are you named. Share of voice compares your mentions with those of competitors. The first shows presence, and the second shows standing.",
			},
			{
				question: "Why does mention frequency vary between AI tools?",
				answer:
					"Each AI tool has its own model and its own way of finding sources. One may know your brand well from training, while another relies on web pages that do not feature you. The gap shows where there is work to do.",
			},
		],
	},
	{
		slug: "mention-monitoring",
		term: "Mention monitoring",
		group: "measurement",
		short: "Keeping watch on every AI answer that names a brand, including what is said and how it changes.",
		body: [
			"Mention monitoring reads the mentions as well as counting them. Each answer that names the brand is kept, with the sentence around the name, so that the wording can be reviewed.",
			"This is how wrong or outdated claims are caught: an old price, a discontinued product, a feature the brand never had. It also shows when the description improves after a correction.",
		],
		why: "A brand cannot fix what it has not seen. Monitoring puts the actual words AI uses about you in front of the people responsible for them.",
		how: [
			"Save the sentence around every mention of your brand.",
			"Review new mentions weekly for errors and outdated facts.",
			"Trace each error to its source page, and correct it there.",
		],
		related: ["brand-mentions", "ai-mentions", "ai-reputation", "citation-monitoring", "ai-brand-sentiment"],
		product: "mentions",
		faqs: [
			{
				question: "What is mention monitoring for?",
				answer:
					"It is for knowing what AI tools say when they name you. It catches errors, outdated facts and unfair comparisons early. It also shows whether changes you make to your content are reflected in later answers.",
			},
			{
				question: "How is it different from social media monitoring?",
				answer:
					"Social monitoring listens to what people post in public. Mention monitoring reads what AI tools write in private answers that are never published. Those can only be seen by asking the questions yourself, on a schedule.",
			},
		],
	},
	{
		slug: "ai-mentions",
		term: "AI mentions",
		plural: true,
		group: "measurement",
		short: "Each time an AI tool names a brand, product or person in an answer.",
		body: [
			"An AI mention is the unit everything else is counted in. It can be a recommendation, a neutral reference, a comparison or a warning. All of them are mentions, which is why the count alone is never the full story.",
			"Mentions come from two places: what the model learned in training, and what it read on the web for this answer. The second kind usually comes with sources, which makes it possible to see why the mention happened.",
		],
		why: "A mention is how a buyer learns you exist, or is reminded that you do. In a channel where few people click, being named is the main event.",
		how: [
			"Track mentions on questions that do not contain your brand name.",
			"Sort each mention: recommended, listed, compared or criticized.",
			"Check which sources were cited when you were mentioned.",
		],
		related: ["brand-mentions", "mention-frequency", "ai-citations", "ai-recommendations", "mention-monitoring"],
		product: "mentions",
		faqs: [
			{
				question: "What counts as an AI mention?",
				answer:
					"Any appearance of your brand, product or company name in the text of an AI answer. It counts whether or not there is a link. The context matters, though, so mentions are usually sorted by tone and by position.",
			},
			{
				question: "Are AI mentions the same as citations?",
				answer:
					"No. A mention is your name in the text of the answer. A citation is a link to a page used as a source. An answer can mention you and cite someone else's page, or cite your page without mentioning you at all.",
			},
		],
	},
	{
		slug: "brand-mentions",
		term: "Brand mention",
		article: "a",
		group: "measurement",
		short: "Any time an AI answer names your brand, whether or not it links to you.",
		body: [
			"A mention is the model saying your name. It builds awareness even without a link, and in answer engines that awareness often matters more than a click, because many searches end without one.",
			"Mentions and citations are worth tracking separately. You can be named without being cited, and cited without being named, and the difference between the two tells you where to focus.",
		],
		why: "Buyers remember names, not links. A brand that is named again and again across answers becomes familiar before any visit, and familiarity is where a shortlist starts.",
		how: [
			"Count mentions separately from citations.",
			"Read the words around your name, since the description is what the buyer takes away.",
			"Look for questions where you are cited but not named, and make your brand clearer on those pages.",
		],
		related: ["ai-citations", "share-of-voice", "ai-brand-sentiment", "ai-mentions", "mention-frequency"],
		product: "mentions",
		faqs: [
			{
				question: "Is a brand mention without a link worth anything?",
				answer:
					"Yes. Most readers of an AI answer never click, so the name in the text is what reaches them. A mention builds awareness with no visit recorded. It can also lead to a later search for your brand by name, or a direct visit.",
			},
			{
				question: "How can I get more brand mentions in AI answers?",
				answer:
					"Be present where AI tools look. That means clear pages of your own, and coverage on the review sites, publications and forums they cite. The more often trusted sources connect your name with a topic, the better.",
			},
		],
		seeAlso: [
			{ label: "Full AEO guide", href: "/answer-engine-optimization" },
			{ label: "When AI cites you without naming you", href: "/blog/ghost-citations" },
		],
	},
	{
		slug: "ai-traffic-analytics",
		term: "AI traffic analytics",
		group: "measurement",
		short: "Measuring the visits that reach a website from AI tools, and the visits AI crawlers make to it.",
		body: [
			"There are two kinds of AI traffic. The first is people: someone reads an answer, clicks a source and lands on your site. Analytics identifies them by the referring site, such as chatgpt.com or perplexity.ai.",
			"The second is machines. AI crawlers fetch pages to train models, build search indexes or answer a live question. They do not show up in ordinary analytics, which filters bots out, so they are counted from server logs or a dedicated tracker.",
		],
		why: "Human visits from AI are the part of your visibility that can be tied to sign-ups and sales. Crawler visits show whether AI tools are reading the pages you want them to use.",
		how: [
			"Group AI referrers as their own channel in your analytics.",
			"Look at which pages AI visitors land on, and what they do next.",
			"Check your logs for AI crawler activity on your most important pages.",
		],
		related: ["ai-attribution", "ai-crawlers", "ai-search-analytics", "zero-click-search", "google-analytics-ga4"],
		product: "traffic",
		faqs: [
			{
				question: "How do I see traffic from ChatGPT in my analytics?",
				answer:
					"Look at referral sources for the domains AI tools send visits from, such as chatgpt.com. Grouping them into one channel makes the trend easier to follow. Some visits arrive with no referrer and cannot be identified.",
			},
			{
				question: "Why is AI traffic small compared with my AI visibility?",
				answer:
					"Most people read an AI answer without clicking a source. Your brand can be named in many answers while only a few readers visit your site that day. Count traffic as one result of visibility, not as the whole of it.",
			},
		],
		seeAlso: [{ label: "What AI referral traffic is worth", href: "/blog/ai-referral-traffic-conversion" }],
	},
	{
		slug: "ai-attribution",
		term: "AI attribution",
		group: "measurement",
		short: "Working out how much of a site's visits, leads and revenue can be credited to AI tools.",
		body: [
			"Attribution connects an outcome to its cause. For AI, the direct case is a visit that arrives from an AI tool and later converts. Analytics can credit that visit to the tool that sent it.",
			"The harder case is influence without a click. A buyer reads about you in an answer, then arrives days later through a search for your name. No system records the link, so teams estimate it from surveys, from branded search trends and from the timing of visibility changes.",
		],
		why: "Budgets follow credit. If AI's part in a sale is invisible, the work that earned the mention is the first thing cut.",
		how: [
			"Tag AI referrers as a channel, and report their conversions.",
			"Ask new customers how they first heard of you, with AI tools as an option.",
			"Watch branded search and direct traffic alongside AI visibility.",
		],
		related: [
			"ai-traffic-analytics",
			"ai-search-analytics",
			"zero-click-visibility",
			"google-analytics-ga4",
			"hubspot-content-hub",
		],
		product: {
			text: "With Google Analytics connected, CiteRank.com shows engaged visits, key events and revenue from visitors sent by AI tools.",
			href: "/integration/google-analytics-ga4",
			label: "Google Analytics integration",
		},
		faqs: [
			{
				question: "Can AI-driven revenue be measured?",
				answer:
					"Partly. Visits that click through from an AI tool can be followed to a sale in your analytics. Sales that began with an answer but arrived another way cannot be traced directly, and they have to be estimated instead.",
			},
			{
				question: "Why does AI attribution undercount?",
				answer:
					"It only sees clicks. Many buyers read an answer, remember a name and come back later by typing it in. Those visits are recorded as direct or branded search, so the AI tool that introduced you gets no credit.",
			},
		],
	},
	{
		slug: "aeo-performance",
		term: "AEO performance",
		group: "measurement",
		short:
			"How well a brand's answer engine optimization is working, judged by results in AI answers and what follows from them.",
		body: [
			"AEO performance is the scorecard for the whole effort. It brings together presence in answers, the quality of that presence and the business results that can be tied to it.",
			"It is read as a trend against a baseline. The question is not whether today's number is high, but whether it is better than before the work began, and better than competitors over the same period.",
		],
		why: "Work that is not measured loses its budget. A clear view of performance shows which efforts moved the answers, so the team can do more of what worked.",
		how: [
			"Set a baseline for mention rate, citation rate and share of voice before starting.",
			"Review the same measures every month against that baseline.",
			"Add AI referral visits and conversions as the outcome measures.",
		],
		related: [
			"aeo-tracking",
			"ai-visibility-metrics",
			"ai-visibility-score",
			"aeo-answer-engine-optimization",
			"ai-attribution",
		],
		product: "actions",
		faqs: [
			{
				question: "How do I measure AEO performance?",
				answer:
					"Compare a small set of measures with their starting values. Mention rate, citation rate and share of voice show presence, and AI referral visits and conversions show outcomes. Review them all on a fixed schedule.",
			},
			{
				question: "How long before AEO performance improves?",
				answer:
					"It varies with the change made. Fixing crawler access or rewriting a page can show in web-backed answers fairly soon. Building mentions on outside sites, and changing what a model knows, takes considerably longer.",
			},
		],
		seeAlso: [{ label: "How long it takes to get cited by AI", href: "/blog/how-long-to-get-cited-by-ai" }],
	},
	{
		slug: "aeo-tracking",
		term: "AEO tracking",
		group: "measurement",
		short:
			"Collecting the data that shows whether answer engine optimization is working: answers, mentions and citations over time.",
		body: [
			"AEO tracking is AI visibility tracking under another name, with the stress on the optimization it serves. The same questions are asked on a schedule, and the answers are checked for the brand.",
			"What makes it AEO tracking is the link to action. Each change to a page or a source is noted, so that movement in the answers can be read against the work that was done.",
		],
		why: "Without tracking, AEO is guesswork. With it, a team can see that a rewritten page started being cited, or that it made no difference, and adjust.",
		how: [
			"Start tracking before you change anything, to get a clean baseline.",
			"Log each content change with its date.",
			"Look at the affected questions a few weeks after each change.",
		],
		related: ["aeo-performance", "ai-visibility-tracking", "prompt-monitoring", "aeo-answer-engine-optimization"],
		product: "prompts",
		faqs: [
			{
				question: "What does AEO tracking record?",
				answer:
					"It records each answer AI tools give to your chosen questions. For every answer it notes whether your brand is named, where, in what tone and with which sources. Over time that becomes a history of your visibility.",
			},
			{
				question: "Is AEO tracking different from SEO tracking?",
				answer:
					"Yes. SEO tracking follows page rankings and clicks from search results. AEO tracking follows mentions and citations inside AI answers. The two share a purpose but measure different things, so most teams need both.",
			},
		],
	},
	{
		slug: "geo-metrics",
		term: "GEO metrics",
		plural: true,
		group: "measurement",
		short:
			"The measures used to judge generative engine optimization: presence, prominence and accuracy in AI-generated answers.",
		body: [
			"GEO metrics are the same family as AI visibility metrics, named for the discipline. They cover whether a brand appears in generated answers, how prominently, how often its pages are cited and whether what is said is correct.",
			"The research paper that introduced the term GEO, published in 2023, also proposed finer measures, such as how much of an answer's text is drawn from a given source and how early that source appears. These are harder to compute and less common in commercial tools.",
		],
		why: "GEO work needs its own yardstick. Rankings and clicks do not show whether a generated answer used your content, so a team without GEO metrics cannot tell if the work is paying off.",
		how: [
			"Pick metrics for presence, prominence and accuracy.",
			"Measure them for each AI tool separately.",
			"Compare with competitors on the same questions.",
		],
		related: [
			"ai-visibility-metrics",
			"geo-generative-engine-optimization",
			"citation-rate",
			"share-of-voice",
			"aeo-performance",
		],
		product: "score",
		faqs: [
			{
				question: "What are the main GEO metrics?",
				answer:
					"The main ones are mention rate, citation rate, share of voice, position in the answer and sentiment. The first three show how often a brand appears. The last two show how prominently it appears, and in what light.",
			},
			{
				question: "Are GEO metrics different from SEO metrics?",
				answer:
					"Yes. SEO metrics count rankings, impressions and clicks on a results page. GEO metrics count what happens inside a generated answer, where there may be no click at all. A site can do well on one set and badly on the other.",
			},
		],
	},
	{
		slug: "platform-coverage",
		term: "Platform coverage",
		group: "measurement",
		short: "Which AI tools a brand is measured on, and how its visibility compares from one to the next.",
		body: [
			"Platform coverage has two meanings that go together. For a tracking setup, it is the list of AI tools included. For a brand, it is how evenly its visibility is spread across them.",
			"Uneven coverage is normal. A brand can be named in most ChatGPT answers and few Google AI Overviews, because the two draw on different sources. Seeing the spread is the first step to evening it out.",
		],
		why: "Your buyers are spread across several AI tools. Measuring only one gives a partial picture, and being strong on only one leaves the rest of the audience to competitors.",
		how: [
			"List the AI tools your buyers use, and check that each is tracked.",
			"Compare your mention rate across them on the same questions.",
			"For the weakest one, study which sources it cites and where you are missing.",
		],
		related: ["ai-search-platforms", "prompt-coverage", "ai-visibility-tracking", "ai-visibility-metrics"],
		product: "platform",
		faqs: [
			{
				question: "How many AI platforms should I track?",
				answer:
					"Track the ones your buyers actually use. For many businesses that starts with ChatGPT and Google's AI answers. Add others when your referral traffic or your customer conversations show that they matter to your market.",
			},
			{
				question: "Why is my visibility different on each platform?",
				answer:
					"Each one has its own model, its own search behind it and its own taste in sources. A page that one AI tool cites often may never be seen by another. That is why results are reported for each platform separately.",
			},
		],
	},
	{
		slug: "answer-engine-insights",
		term: "Answer engine insights",
		plural: true,
		group: "measurement",
		short: "Findings drawn from AI answers about a brand: where it stands, what changed and what to do next.",
		body: [
			"Insight is what is left after the data has been read. Not just that mention rate fell, but that it fell on one topic, on one AI tool, after a competitor published a guide that is now being cited.",
			"Good insights point to an action. They name the question, the answer, the source and the gap, so the next step is clear.",
		],
		why: "Teams do not lack dashboards. What moves the work forward is a short list of findings that someone can act on this week.",
		how: [
			"Read the answers behind any figure that moved.",
			"Write each finding as a cause and a suggested action.",
			"Rank findings by the value of the questions they affect.",
		],
		related: ["ai-visibility-analytics", "ai-search-analytics", "prompt-analytics", "ai-visibility-score"],
		product: "overview",
		faqs: [
			{
				question: "What is an answer engine insight?",
				answer:
					"It is a finding from AI answer data that explains a result and suggests a next step. One example is a competitor being named on every pricing question. The insight is that a comparison page of theirs is the cited source.",
			},
			{
				question: "How are insights different from metrics?",
				answer:
					"A metric is a number, such as a mention rate. An insight is the explanation behind a change in that number, with a pointer to what to do next. Metrics tell you that something moved, and insights tell you why it did.",
			},
		],
	},
	{
		slug: "google-ai-overviews-tracker",
		term: "Google AI Overviews tracker",
		article: "a",
		group: "measurement",
		short:
			"A tool that records whether Google shows an AI Overview for a search, what it says and which pages it links.",
		body: [
			"An AI Overviews tracker runs chosen searches on Google at intervals and saves what appears at the top. For each search it notes whether an overview was shown, the text, the brands named and the sources linked.",
			"The first of those matters as much as the rest. Google does not show an overview for every search, and whether one appears can change from day to day.",
		],
		why: "AI Overviews sit above the organic results you already track. A tracker shows on which of your important searches they appear, and whether they send readers toward you or toward someone else.",
		how: [
			"Track the searches that matter commercially, in each country you sell in.",
			"Record how often an overview appears, as well as who is in it.",
			"Compare the pages linked in the overview with the top organic results.",
		],
		related: ["google-ai-overviews", "google-ai-mode", "ai-rank-tracking", "ai-visibility-tracking"],
		product: {
			text: "On the Starter and Growth plans, CiteRank.com runs your questions as Google searches once a day and reads the AI Overview at the top.",
			href: "/features/google-ai-overviews-rank-tracker",
			label: "Google AI Overviews tracker",
		},
		faqs: [
			{
				question: "What does an AI Overviews tracker show?",
				answer:
					"It shows which of your tracked searches bring up an AI Overview, and what each one says. You see whether your brand is named and whether your pages are among the linked sources. The history shows how that changes.",
			},
			{
				question: "Why track AI Overviews separately from rankings?",
				answer:
					"A page can hold a top organic position and still be left out of the overview above it. The overview has its own selection of sources. Tracking both shows where you rank well but are missing from the summary.",
			},
		],
		seeAlso: [{ label: "How often AI Overviews appear", href: "/blog/ai-overviews-share-of-searches" }],
	},
	{
		slug: "ai-reputation",
		term: "AI reputation",
		group: "measurement",
		short:
			"The overall picture of a brand that AI tools give when asked about it: what they say, how fairly, and how accurately.",
		body: [
			"Reputation in AI answers is built from everything the tools have read about you. Reviews, news stories, forum threads and your own pages are blended into a few sentences that are presented to the buyer as a summary of who you are.",
			"That summary can be out of date or unbalanced. One old incident, widely written about, can keep appearing long after it was resolved, because the sources that describe it are still online.",
		],
		why: "Buyers ask AI tools directly whether a company can be trusted and what its drawbacks are. The answer they get is your reputation in that moment, whether or not it is fair.",
		how: [
			"Ask AI tools about your brand's strengths, weaknesses and trustworthiness.",
			"Note the claims that are wrong or outdated, and find the pages they come from.",
			"Publish clear, current facts, and ask sources to correct errors.",
		],
		related: ["ai-brand-sentiment", "mention-monitoring", "hallucination", "brand-authority", "trust-signals"],
		product: "mentions",
		faqs: [
			{
				question: "Can I change what AI says about my brand?",
				answer:
					"Not directly, but you can change what it reads. Correct errors at their source, publish accurate and current information, and earn fresh coverage. Answers that rely on web search can follow as the sources change.",
			},
			{
				question: "How do I check my brand's AI reputation?",
				answer:
					"Ask the questions a cautious buyer would ask, such as whether your company is reliable and what its downsides are. Do it on several AI tools and repeat it over time. Save the answers so that changes are visible.",
			},
		],
	},
	{
		slug: "ai-brand-sentiment",
		term: "AI brand sentiment",
		group: "measurement",
		short: "How AI talks about your brand in the answers that mention it.",
		body: [
			"Sentiment is the tone and slant of what the model says about you. An engine can mention your brand accurately, vaguely, or wrongly, and the difference shapes what a buyer takes away.",
			"Inaccuracies creep in through stale information, hallucinations, and skew when the loudest sources are not the most accurate. The result is a description of your brand you did not write, which is worth watching and correcting.",
		],
		why: "Being named is only half of it. If the sentence around your name is lukewarm or wrong, the mention can cost you the sale it should have helped win.",
		how: [
			"Sort mentions into positive, neutral and negative.",
			"Collect the descriptive words AI attaches to your brand.",
			"Trace negative or wrong statements to their sources.",
		],
		related: ["brand-mentions", "hallucination", "ai-reputation", "mention-monitoring"],
		product: "mentions",
		faqs: [
			{
				question: "How is sentiment measured in AI answers?",
				answer:
					"Each answer that names the brand is read and scored as positive, neutral or negative. The scoring is usually done by a language model. The share of each kind over time shows whether the tone is getting better.",
			},
			{
				question: "What causes negative sentiment in AI answers?",
				answer:
					"It usually reflects the sources. Critical reviews, old news and unresolved complaints are read by AI tools and summarized. Sometimes the cause is an error, where the model states something untrue about the brand.",
			},
		],
		seeAlso: [{ label: "AI brand sentiment", href: "/blog/ai-brand-sentiment" }],
	},
	{
		slug: "response-quality",
		term: "Response quality",
		group: "measurement",
		short: "How good an AI answer is: accurate, relevant to the question, complete, clear and properly sourced.",
		body: [
			"Response quality is what AI companies work to improve, and what users judge without thinking about it. A good response answers the question that was asked, gets the facts right and shows where they came from.",
			"For a brand, the relevant part is accuracy about you. An answer can be fluent and well organized and still give the wrong price, miss your main product or confuse you with another company.",
		],
		why: "AI tools choose sources that help them give good answers. Content that is accurate, specific and easy to quote raises the quality of the response, which is the reason it gets used.",
		how: [
			"Check answers about your brand for factual errors.",
			"Note where answers are vague because clear information is missing.",
			"Fill those gaps on your own pages with plain, specific statements.",
		],
		related: ["hallucination", "grounding", "source-quality", "ai-answers", "human-feedback"],
		product: "mentions",
		faqs: [
			{
				question: "What makes an AI response high quality?",
				answer:
					"It answers the actual question, states facts correctly and leaves out nothing important. It is also clear, and it shows its sources. AI companies test for these qualities and tune their models toward them over time.",
			},
			{
				question: "Why does response quality matter to a brand?",
				answer:
					"A poor answer about your brand misleads buyers. It may give old prices, miss key features or mix you up with another company. Helping AI tools find accurate facts about you improves the answers that buyers read.",
			},
		],
	},
];
