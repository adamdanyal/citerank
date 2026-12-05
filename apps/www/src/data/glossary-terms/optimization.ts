import type { GlossaryTerm } from "@/data/glossary";

export const optimizationTerms: GlossaryTerm[] = [
	{
		slug: "ai-content-briefs",
		term: "AI content briefs",
		plural: true,
		group: "optimization",
		short:
			"A written plan for one page, built from AI answer data: the question to answer, the facts to include and the pages to beat.",
		body: [
			"A content brief tells a writer what to produce before they start. An AI content brief draws its instructions from what AI tools already say: the question buyers ask, the points the current answers make, the pages they cite and what those pages leave out.",
			"The phrase is also used for any brief drafted with the help of AI. The useful kind does more than save typing. It grounds the page in evidence about what gets cited.",
		],
		why: "Many pages fail to be cited because they answer the wrong question, or miss a point every cited page covers. A brief built from the answers makes those misses visible before the writing starts.",
		how: [
			"Start from one tracked question where you are not named.",
			"List what the cited pages cover, and what they miss.",
			"Set out the direct answer, the supporting facts and the structure the page needs.",
		],
		related: [
			"ai-content-optimization",
			"ai-content-strategy",
			"ai-citation-opportunities",
			"topic-clusters",
			"ai-workflows",
		],
		product: "content",
		faqs: [
			{
				question: "What goes into an AI content brief?",
				answer:
					"The target question, the short answer, the facts to include and the headings to use. A good brief also lists the pages AI tools cite for that question today. That shows the writer what the new page has to do better.",
			},
			{
				question: "Are AI content briefs written by AI?",
				answer:
					"They can be, but that is not the point of the name. What matters is that the brief is based on AI answer data: what buyers ask and what gets cited. A person should still check it before any writing begins.",
			},
		],
	},
	{
		slug: "ai-content-optimization",
		term: "AI content optimization",
		group: "optimization",
		short: "Editing a page so that AI tools can read it, trust it and quote it when they answer a related question.",
		body: [
			"Optimizing content for AI is mostly good editing with a specific reader in mind. That reader is a system that scans a page for a passage it can lift to answer a question.",
			"So the page leads with the answer. It states facts in plain sentences, uses headings that match real questions, keeps related points together and gives sources for claims. It also has to be reachable: no login, and no text hidden behind scripts.",
		],
		why: "A page that already ranks or already gets crawled is the cheapest place to win a citation. Small edits to how it opens and how it is organized can decide whether it gets quoted.",
		how: [
			"Put a direct, self-contained answer in the first lines of the page.",
			"Break long passages into sections with question-style headings.",
			"Add the specifics the current AI answers include and your page lacks.",
		],
		related: [
			"ai-citation-optimization",
			"ai-content-briefs",
			"structured-data",
			"content-freshness",
			"source-quality",
		],
		product: "editor",
		faqs: [
			{
				question: "How do I optimize content for AI answers?",
				answer:
					"Lead with the answer, then support it. Use clear headings, short paragraphs and specific facts with their sources. Make sure the text is in the HTML of the page, and that AI crawlers are allowed to fetch it.",
			},
			{
				question: "Is AI content optimization different from SEO copywriting?",
				answer:
					"The two overlap, but the emphasis differs. SEO copywriting works toward a ranking for a keyword. AI content optimization works toward a passage being quoted, so clarity and facts that are easy to lift count for more.",
			},
		],
		seeAlso: [
			{ label: "Can a content score predict AI citations?", href: "/blog/can-content-scores-predict-ai-citations" },
		],
	},
	{
		slug: "ai-content-strategy",
		term: "AI content strategy",
		group: "optimization",
		short: "A plan for which pages to create, improve or retire so that a brand is named and cited in AI answers.",
		body: [
			"A content strategy for AI search starts from questions, not keywords. It maps what buyers ask at each stage, checks where the brand is missing from the answers, and decides what to publish to close each gap.",
			"It also looks beyond the brand's own site. Since AI tools draw heavily on third parties, the plan covers reviews, guest articles and community presence alongside owned pages.",
		],
		why: "Publishing without a plan produces pages nobody asked for. A strategy tied to tracked questions puts effort where an answer is currently being lost.",
		how: [
			"Group your tracked questions by topic and by buyer stage.",
			"Mark each group as strong, weak or missing.",
			"Plan pages to create, pages to improve and outside placements to seek, in order of value.",
		],
		related: ["ai-content-briefs", "topic-clusters", "journey-mapping", "ai-content-optimization", "ai-workflows"],
		product: "plan",
		faqs: [
			{
				question: "How is an AI content strategy different from an SEO one?",
				answer:
					"It is organized around questions and answers, not keywords and rankings. It measures success by mentions and citations. It also gives more weight to what other sites say about you, since AI tools rely on them.",
			},
			{
				question: "What should an AI content strategy include?",
				answer:
					"A list of buyer questions, an audit of where you appear, and a ranked plan of pages to write or improve. It should also name the outside sites to work with. And it should say how results will be measured each month.",
			},
		],
	},
	{
		slug: "content-freshness",
		term: "Content freshness",
		group: "optimization",
		short: "How recently a page was published or meaningfully updated, and whether its facts are still current.",
		body: [
			"Freshness matters most where facts change: prices, product features, rankings of tools, anything with a year in the question. For those, AI tools and search engines lean toward recent pages.",
			"It is real currency that counts. Changing the date on a page without changing its content is not an update. A real one brings new facts, corrected figures or coverage of something that has changed.",
		],
		why: "An outdated page can keep feeding old prices or dropped features into AI answers. Keeping key pages current protects both your chance of being cited and the accuracy of what is said.",
		how: [
			"Review your most-cited and most important pages on a set schedule.",
			"Update the facts, and show a visible last-updated date.",
			"Retire or redirect pages whose content can no longer be made current.",
		],
		related: ["ai-content-optimization", "source-quality", "ai-citation-optimization", "web-indexing", "sitemap-xml"],
		product: "auditAuthority",
		faqs: [
			{
				question: "Do AI tools prefer recent content?",
				answer:
					"For questions where facts change, yes. Tools that search the web tend to favor current pages for topics such as prices, product comparisons and news. For stable subjects, an older page that is still accurate can serve as well.",
			},
			{
				question: "How often should content be updated?",
				answer:
					"It depends on how fast the subject moves. Pricing and comparison pages may need a check every few months, while evergreen guides can go longer. Update when the facts change, not simply to show a newer date.",
			},
		],
		seeAlso: [{ label: "Does changing a page's date help?", href: "/blog/does-changing-page-date-help-ai-citations" }],
	},
	{
		slug: "internal-linking",
		term: "Internal linking",
		group: "optimization",
		short: "Links from one page of a site to another page of the same site.",
		body: [
			"Internal links are how a site explains itself. They tell crawlers which pages exist, which matter most and how subjects relate. A page with no internal links pointing to it is hard to find.",
			"The words used in the link carry meaning too. A link that reads as the name of the topic helps a search engine or an AI system understand what the target page is about.",
		],
		why: "AI crawlers discover pages the same way search crawlers do, by following links. Pages buried deep or left unlinked may never be read, however good they are.",
		how: [
			"Link to each important page from several related pages.",
			"Use link text that describes the target, not a bare click here.",
			"Find pages with no incoming internal links, and connect them.",
		],
		related: ["topic-clusters", "web-crawlers", "indexability", "sitemap-xml", "topic-authority"],
		faqs: [
			{
				question: "Why does internal linking matter for AI search?",
				answer:
					"Crawlers find pages by following links, and AI crawlers are no different. Internal links also show how your pages relate to each other. A well-linked page is more likely to be found, read and understood in context.",
			},
			{
				question: "How many internal links should a page have?",
				answer:
					"There is no fixed number. Every important page should be reachable in a few clicks, and linked from the pages most related to it. Add a link wherever it helps a reader, and a sound structure usually follows from that.",
			},
		],
	},
	{
		slug: "topic-clusters",
		term: "Topic clusters",
		plural: true,
		group: "optimization",
		short:
			"A group of linked pages on one subject: a main page that covers it broadly, and supporting pages that go deep on each part.",
		body: [
			"A topic cluster organizes content the way a subject is organized. One central page gives the overview. Around it sit pages on each subtopic, and all of them link to each other.",
			"The structure helps machines as well as readers. It shows that a site covers a subject fully, and it gives an AI tool a specific page for each narrow question that a broad one fans out into.",
		],
		why: "AI tools break a question into narrower searches. A site with a page for each of those has several chances to be cited, where a site with a single overview has one.",
		how: [
			"Choose a subject you want to be known for, and list its subtopics.",
			"Write one page for each subtopic, and one overview that links to them all.",
			"Link the supporting pages to each other where they relate.",
		],
		related: ["topic-authority", "internal-linking", "ai-content-strategy", "query-fan-out", "topic-modeling"],
		product: "plan",
		faqs: [
			{
				question: "What is a topic cluster?",
				answer:
					"It is a set of pages that cover one subject together. A central page introduces the subject and links to a page on each subtopic. Those pages link back, so the whole group is easy to move through and to crawl.",
			},
			{
				question: "Do topic clusters help with AI search?",
				answer:
					"They can. AI tools run several narrow searches for one question, and a cluster offers a page for each of them. Covering a subject in depth also supports the standing of the whole site as a source on that subject.",
			},
		],
	},
	{
		slug: "optimization-signals",
		term: "Optimization signals",
		plural: true,
		group: "optimization",
		short:
			"The features of a page or a brand that AI tools and search engines appear to respond to, and that optimization work tries to improve.",
		body: [
			"A signal is anything a system can observe and weigh. On a page, signals include a clear answer near the top, headings, structured data, an author, a date and sources. Around a brand, they include mentions, reviews and links on other sites.",
			"No AI company publishes a list. What is known comes from their general guidance, from experiments and from watching which pages get cited. Treat any list of signals as a working theory to test against your own results.",
		],
		why: "Signals are where effort gets spent. Knowing which ones you can influence, and checking whether changing them moves your results, keeps the work honest.",
		how: [
			"List the signals you can change on your own pages, and those that depend on other sites.",
			"Change one group at a time on a few pages.",
			"Compare citations before and after to see what made a difference.",
		],
		related: ["ranking-signals", "trust-signals", "ai-content-optimization", "e-e-a-t", "retrievability"],
		product: "audit",
		faqs: [
			{
				question: "What signals do AI tools look for?",
				answer:
					"They do not publish a list. Evidence points to clear and direct answers, well-structured pages, signs of expertise and mentions on trusted sites. Access matters first of all: a page a crawler cannot read sends no signals.",
			},
			{
				question: "How do I know which signals matter for me?",
				answer:
					"Test them. Change a small set of pages, leave similar pages alone, and compare how often each group is cited over the following weeks. Your own results are a better guide than any general checklist you will find.",
			},
		],
	},
	{
		slug: "ranking-signals",
		term: "Ranking signals",
		plural: true,
		group: "optimization",
		short:
			"The factors a search engine weighs to decide the order of its results, such as relevance, quality, links and freshness.",
		body: [
			"Search engines use many signals to rank pages. The broad families are well known: how well the page matches the query, how trustworthy and useful it seems, how other sites link to it, how fresh it is and how well it works for the user.",
			"AI answers inherit these indirectly. A tool that searches the web reads what the search engine ranks, so ranking signals shape the pool of pages it chooses from. The tool then applies its own judgment about which passages to use.",
		],
		why: "A page that never ranks is rarely seen by an AI tool's search. Ranking signals remain the entry ticket, even though they do not decide the final citation.",
		how: [
			"Keep classic SEO in good order for the pages you want cited.",
			"Check where those pages rank for the searches AI tools run.",
			"Improve relevance and clarity first, then authority.",
		],
		related: ["optimization-signals", "organic-visibility", "domain-authority", "e-e-a-t", "content-freshness"],
		product: "fanout",
		faqs: [
			{
				question: "Do ranking signals apply to AI answers?",
				answer:
					"Indirectly. AI tools that search the web start from ranked results, so the signals that lift a page in search also bring it in front of the AI tool. Which passage gets used after that is decided by the model itself.",
			},
			{
				question: "What are the most important ranking signals?",
				answer:
					"Search engines name relevance to the query, the quality and usefulness of the content, links from other sites, freshness and page experience. They do not publish exact weights. The mix also differs from query to query.",
			},
		],
	},
	{
		slug: "retrievability",
		term: "Retrievability",
		group: "optimization",
		short: "How easily a search or AI system can find a page and pull the right passage from it for a given question.",
		body: [
			"Retrievability has two layers. The first is access: the page must be crawlable, indexed and readable as plain HTML. The second is fit: the page must contain a passage that clearly matches the question, in words close enough for the system to connect the two.",
			"A page can be excellent and still be hard to retrieve. Key facts buried in images, long introductions before the point, or one page trying to cover ten subjects all make the right passage harder to find.",
		],
		why: "AI answers are built from retrieved passages. Content that is not retrieved cannot be cited, so retrievability comes before every other quality a page may have.",
		how: [
			"Confirm that crawlers can fetch the page and see its main text.",
			"Give each page one clear subject, and state the key point early.",
			"Use the wording your buyers use, so questions and passages line up.",
		],
		related: [
			"content-retrieval",
			"rag-retrieval-augmented-generation",
			"indexability",
			"ai-crawler-accessibility",
			"semantic-search",
		],
		product: "auditStructure",
		faqs: [
			{
				question: "What makes content easy to retrieve?",
				answer:
					"Clear access and clear focus. The page must be open to crawlers and readable without scripts. Each section should deal with one point and state it plainly, so that a system can match it to the question being asked.",
			},
			{
				question: "Why is good content sometimes not retrieved?",
				answer:
					"Usually because of access or structure. The crawler may be blocked, the text may load only with JavaScript, or the answer may sit deep in a long page. Fixing those often matters more than rewriting the content.",
			},
		],
		seeAlso: [{ label: "Do AI crawlers render JavaScript?", href: "/blog/do-ai-crawlers-render-javascript" }],
	},
	{
		slug: "ai-workflows",
		term: "AI workflows",
		plural: true,
		group: "optimization",
		short:
			"A repeatable chain of steps in which AI does part of the work, such as drafting or checking, and people approve the result.",
		body: [
			"A workflow is a job broken into steps that run the same way each time. In an AI workflow, a model handles some of them: summarizing data, drafting a brief, writing a first version, checking it against rules.",
			"In AI visibility work, typical workflows go from signal to action. A drop on a question sets off an analysis, which produces a brief, which becomes a draft, which waits for a person to approve it.",
		],
		why: "Finding gaps is quick, and closing them is slow. Workflows shorten the path from a finding to a published fix, without removing the human check that keeps quality up.",
		how: [
			"Pick one repeated task, and write down its steps.",
			"Decide which steps AI can do, and where a person must approve.",
			"Run it on a small scale, and review the output before widening it.",
		],
		related: ["ai-agents", "ai-content-briefs", "agent-chat", "ai-content-strategy", "mcp-server"],
		product: "agents",
		faqs: [
			{
				question: "What is an example of an AI workflow?",
				answer:
					"One example starts when a tracked question loses a citation. The workflow gathers the current answers and sources, then drafts a brief for a better page. Nothing is published until a person has approved it.",
			},
			{
				question: "Do AI workflows replace people?",
				answer:
					"No. They take over the repeatable steps, such as collecting data and producing first drafts. People still set the goals, judge the output and decide what goes live. The gain is speed, not the removal of review.",
			},
		],
	},
	{
		slug: "ai-agents",
		term: "AI agents",
		plural: true,
		group: "optimization",
		short:
			"Software that uses an AI model to carry out a task in several steps, choosing actions and using tools along the way.",
		body: [
			"An agent is more than a chatbot. Given a goal, it plans the steps, calls tools such as search or an API, reads the results and decides what to do next, until the job is done or it needs help.",
			"Agents matter to brands in two ways. Teams use them to do visibility work, such as research and drafting. And agents increasingly act for buyers: browsing sites, comparing products and in some cases completing a task for them.",
		],
		why: "When an agent does the research for a buyer, your site is read by software, not by a person. Pages have to work for that reader: clear facts, no obstacles, and information that can be acted on.",
		how: [
			"Check that your key pages are usable without scripts, pop-ups or logins.",
			"State prices, specifications and policies in plain text.",
			"Use agents of your own for repeat tasks, with a person approving the output.",
		],
		related: ["ai-workflows", "agent-chat", "mcp-server", "ai-crawlers", "large-language-models-llms"],
		product: "agents",
		faqs: [
			{
				question: "What is the difference between an AI agent and a chatbot?",
				answer:
					"A chatbot answers a message. An agent pursues a goal across many steps, using tools and making choices as it goes. Asked to compare suppliers, an agent would search, open pages, pull out details and report back.",
			},
			{
				question: "How do AI agents affect my website?",
				answer:
					"More of your visitors may be software acting for a person. Agents read pages to gather facts, and they are stopped by content that needs clicks, scripts or logins. Clear, accessible pages serve them best of all.",
			},
		],
		seeAlso: [{ label: "Can AI agents read your website?", href: "/blog/can-ai-agents-read-your-website" }],
	},
	{
		slug: "agent-chat",
		term: "Agent chat",
		group: "optimization",
		short:
			"A chat where you ask an AI agent questions about your own data, and it looks up the answer and can act on it.",
		body: [
			"Agent chat puts a conversation in front of a data set. In place of building a report, you ask in plain words: which questions did we lose this week, or which competitor gained most on pricing prompts.",
			"The agent behind the chat does the work. It queries the data, reads the results and answers, usually showing the figures it used. Some can go further and start a task, such as drafting a brief from what it found.",
		],
		why: "Most people on a team will never learn a dashboard in depth. A chat that answers direct questions makes the data usable by anyone who can ask.",
		how: [
			"Ask specific questions, with a period and a subject.",
			"Check the figures the agent shows against the underlying report.",
			"Use follow-up questions to narrow down a cause.",
		],
		related: ["ai-agents", "ai-workflows", "mcp-server", "answer-engine-insights"],
		product: "chat",
		faqs: [
			{
				question: "What can I ask an agent chat?",
				answer:
					"Anything the underlying data can answer. Typical questions are which prompts lost visibility, which sources are cited most and how a competitor is trending. A good chat shows the numbers behind each of its replies.",
			},
			{
				question: "Is agent chat the same as asking ChatGPT?",
				answer:
					"No. A general assistant answers from the web and its training. An agent chat inside a product answers from your own tracked data. It can tell you what happened to your brand last week, which a public tool cannot know.",
			},
		],
	},
	{
		slug: "white-label-ai-seo",
		term: "White-label AI SEO",
		group: "optimization",
		short: "AI visibility software or services that an agency offers to clients under its own name and branding.",
		body: [
			"White-labelling lets an agency present another company's product as part of its own service. Reports carry the agency's logo and colors, and the client deals with the agency, not the software vendor.",
			"For AI visibility, this usually means branded reports and dashboards showing a client's mentions, citations and competitors. The agency adds its analysis and recommendations on top.",
		],
		why: "Agencies are asked about AI search by more and more clients. White-label tools let them offer tracking and reporting quickly, without building the technology themselves.",
		how: [
			"Check what can be branded: reports, exports, dashboards or the login address.",
			"Confirm how clients and their data are kept separate.",
			"Agree who the client contacts for support.",
		],
		related: ["ai-visibility-tracking", "ai-visibility-analytics", "ai-seo", "ai-benchmarking"],
		product: {
			text: "On the Growth plan, your logo, color and company name go on the reports you send, with a logo for each client.",
			href: "/solutions/agencies",
			label: "CiteRank.com for agencies",
		},
		faqs: [
			{
				question: "What does white label mean in AI SEO?",
				answer:
					"It means an agency resells an AI visibility tool or service under its own brand. Clients see the agency's name on reports and dashboards. The software underneath is supplied by another company that stays out of view.",
			},
			{
				question: "What should agencies check in a white-label tool?",
				answer:
					"Check which parts carry your branding and how client accounts are kept apart. Ask what each added client costs. Check too that the data is solid enough to defend in a client meeting, with answers you can open and read.",
			},
		],
		seeAlso: [{ label: "AI visibility reporting for clients", href: "/blog/ai-visibility-client-reporting" }],
	},
	{
		slug: "yield-optimization",
		term: "Yield optimization",
		group: "optimization",
		short: "Getting the greatest return from a fixed resource, such as existing pages, before investing in more.",
		body: [
			"Yield optimization is a general term. In advertising and publishing it means earning the most revenue from the ad space a site already has. More broadly it means raising the output of something you already own.",
			"In AI visibility work it is used loosely for the same idea applied to content: getting more mentions and citations out of the pages you have, by improving them, before writing new ones. It has no fixed definition in this field.",
		],
		why: "Improving a page that is already crawled and half working is usually cheaper than starting a new one. Looking at yield first keeps a team from publishing more when the existing pages could do the job.",
		how: [
			"List pages that are cited sometimes but not reliably.",
			"Improve their opening answer, their facts and their structure.",
			"Compare citations before and after, then decide whether new pages are needed.",
		],
		related: ["ai-content-optimization", "aeo-performance", "ai-citation-opportunities", "content-freshness"],
		product: "plan",
		faqs: [
			{
				question: "What does yield optimization mean for content?",
				answer:
					"It means getting more from the pages you already have. In AI search that is more mentions and citations from existing content, through better answers and structure. The phrase is informal here, with no agreed definition.",
			},
			{
				question: "Is yield optimization an advertising term?",
				answer:
					"Yes, that is where it is most established. Publishers use it for earning the most from their ad space through pricing and placement. In content and AI visibility work it is borrowed for improving the return on existing pages.",
			},
		],
	},
	{
		slug: "knowledge-base",
		term: "Knowledge base",
		article: "a",
		group: "optimization",
		short: "An organized collection of information that people or AI systems can look things up in.",
		body: [
			"A knowledge base can be a public help center, an internal wiki or a set of documents prepared for an AI system. What defines it is that the information is structured to be found: one topic per article, clear titles, consistent format.",
			"AI assistants often answer from a knowledge base through retrieval. The system searches the collection for passages relevant to a question and writes its answer from them. A company's public help center can serve the same role for outside AI tools that read it.",
		],
		why: "Help and documentation pages answer exactly the specific, practical questions people put to AI tools. A clear public knowledge base is one of the most direct ways to supply accurate facts about your product.",
		how: [
			"Give each article one question, and answer it in the first lines.",
			"Keep articles current, and remove ones that no longer apply.",
			"Make the knowledge base public and crawlable where the content allows.",
		],
		related: [
			"knowledge-retrieval",
			"rag-retrieval-augmented-generation",
			"knowledge-graph",
			"content-retrieval",
			"ai-content-optimization",
		],
		product: "audit",
		faqs: [
			{
				question: "How do AI systems use a knowledge base?",
				answer:
					"They search it for passages that match a question, then write an answer based on what they found. This is called retrieval-augmented generation. It lets a model answer from facts that it was never trained on at all.",
			},
			{
				question: "Should my help center be open to AI crawlers?",
				answer:
					"In most cases, yes. Help articles contain precise facts about your product, and AI tools that can read them give more accurate answers. Keep private or customer-specific content behind a login, as you already do today.",
			},
		],
	},
];
