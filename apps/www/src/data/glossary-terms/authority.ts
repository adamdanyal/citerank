import type { GlossaryTerm } from "@/data/glossary";

export const authorityTerms: GlossaryTerm[] = [
	{
		slug: "brand-authority",
		term: "Brand authority",
		group: "authority",
		short:
			"How well known and trusted a brand is in its field, as shown by what others say about it and how often they refer to it.",
		body: [
			"Brand authority is reputation that can be observed. It shows in coverage by respected publications, in reviews, in how often people search for the brand by name and in how others cite it when they discuss the subject.",
			"AI tools pick up on the same evidence. A brand that is written about widely and consistently is one the model has seen many times, in contexts that tie it to its category. That makes it a natural name to bring up.",
		],
		why: "When an AI tool has several brands to choose from, it tends to name the ones it has the most and the best evidence for. Authority built outside your own site is what supplies that evidence.",
		how: [
			"Earn coverage and reviews on sites your market already trusts.",
			"Keep your brand name, description and facts consistent everywhere.",
			"Publish original research or data that others have reason to cite.",
		],
		related: ["brand-entities", "entity-authority", "trust-signals", "brand-visibility", "domain-authority"],
		product: "mentions",
		faqs: [
			{
				question: "How is brand authority different from domain authority?",
				answer:
					"Domain authority is about a website and the links pointing to it. Brand authority is about the company itself: how widely it is known, discussed and trusted. A brand can be strong while its website's link profile is modest.",
			},
			{
				question: "Does brand authority affect AI answers?",
				answer:
					"It appears to. AI tools learn from what is written about a brand across the web, and they lean on well-covered names when they recommend. A brand with little outside coverage gives a model little reason to mention it.",
			},
		],
		seeAlso: [{ label: "Do AI engines favor big brands?", href: "/blog/do-ai-engines-favor-big-brands" }],
	},
	{
		slug: "brand-entities",
		term: "Brand entities",
		plural: true,
		group: "authority",
		short:
			"A brand as an AI system or search engine understands it: a distinct thing with a name, attributes and links to other things.",
		body: [
			"To a machine, a brand is an entity. It has a name, a type such as company or product, facts attached to it and relationships: who founded it, what it sells, who it competes with.",
			"A brand entity is strong when those facts are clear and agree across sources. It is weak when the name is shared with something else, when descriptions conflict or when little has been written at all.",
		],
		why: "An AI tool has to recognize your brand before it can recommend it. A well-formed entity lets the model connect a question about your category to your name with confidence.",
		how: [
			"Use one exact brand name and one short description across your site and profiles.",
			"Mark up your organization and products with structured data.",
			"Keep profiles on major reference and business sites accurate and alike.",
		],
		related: ["entity", "named-entities", "knowledge-graph", "entity-authority", "brand-authority"],
		product: "mentions",
		faqs: [
			{
				question: "What is a brand entity?",
				answer:
					"It is the machine's record of your brand as a distinct thing. The record holds your name, what kind of thing you are and the facts connected to you. Search engines and AI models use it to recognize and describe you.",
			},
			{
				question: "How do I strengthen my brand entity?",
				answer:
					"Make the facts about your brand clear and consistent wherever they appear. Add organization markup to your site, and keep outside profiles accurate. The more sources agree about who you are, the firmer the entity becomes.",
			},
		],
	},
	{
		slug: "content-authority",
		term: "Content authority",
		group: "authority",
		short:
			"How much weight a piece of content carries on its subject, based on its depth, accuracy and the expertise behind it.",
		body: [
			"Content authority belongs to the page, not the site. An authoritative page covers its subject fully, gets the details right, shows where its facts come from and is written by someone who knows the field.",
			"It is what makes one page the reference others point to. Original data, clear definitions and first-hand experience raise it. Thin summaries of what other pages already say do not.",
		],
		why: "AI tools look for the passage that settles a question. A page with real substance and evidence is more useful to quote than one that repeats general points.",
		how: [
			"Add something a reader cannot get elsewhere: data, examples or tested advice.",
			"Name the author and their relevant experience.",
			"Cite sources for facts, and keep the page accurate over time.",
		],
		related: ["topic-authority", "source-authority", "e-e-a-t", "source-credibility", "domain-authority"],
		product: "auditAuthority",
		faqs: [
			{
				question: "What gives a page content authority?",
				answer:
					"Depth, accuracy and evidence. The page should cover its subject thoroughly, cite its sources and reflect real expertise. Original findings or first-hand experience set it apart from pages that only summarize others.",
			},
			{
				question: "Is content authority the same as topic authority?",
				answer:
					"No. Content authority describes one page and how well it covers its subject. Topic authority describes a whole site and how fully it covers a field across many pages. Strong pages are what topic authority is built from.",
			},
		],
	},
	{
		slug: "domain-authority",
		term: "Domain authority",
		group: "authority",
		short: "A score from an SEO tool that estimates how strong a website is, based mainly on the links pointing to it.",
		body: [
			"Domain authority began as the name of a metric from Moz, scored from 1 to 100. Other SEO tools publish their own versions under other names, such as Domain Rating from Ahrefs and Authority Score from Semrush. All estimate how well a site is likely to rank from its link profile.",
			"None of these is used by Google, and none is used by AI tools. They are third-party estimates. They are useful for comparing sites, because the things they measure, links and reputation, do matter to search engines.",
		],
		why: "Sites with strong link profiles tend to rank well, and pages that rank are the ones AI tools find. A domain authority score is a rough guide to how hard it will be for your pages to get into that pool.",
		how: [
			"Compare your score with direct competitors, not with large publishers.",
			"Earn links by publishing things worth referring to.",
			"Watch the trend over months, and ignore small moves.",
		],
		related: ["source-authority", "citation-authority", "brand-authority", "ranking-signals", "moz"],
		product: "citations",
		faqs: [
			{
				question: "Is domain authority a Google ranking factor?",
				answer:
					"No. Domain authority is a score made by SEO software companies, not by Google. Google has said it does not use it. The score is still a handy estimate, because it is built from links, which Google does consider.",
			},
			{
				question: "Does domain authority matter for AI visibility?",
				answer:
					"Only indirectly. AI tools do not read the score, but strong sites tend to rank well, and ranked pages are what AI search finds. A site with a low score can still be cited when its page is the best answer to a question.",
			},
		],
	},
	{
		slug: "entity-authority",
		term: "Entity authority",
		group: "authority",
		short:
			"How firmly an entity, such as a brand or a person, is established as a recognized and trusted name on a subject.",
		body: [
			"Entity authority is authority attached to the thing itself, not to a web page. A company, an author or a product has it when many reliable sources mention it in connection with the same subject.",
			"It builds through association. Each time a trusted source names a brand alongside a topic, the link between the two gets stronger in the data that search engines and AI models learn from.",
		],
		why: "AI answers are written about entities. A brand with strong entity authority on a subject is more likely to come to the model's mind when that subject is raised, with or without a search.",
		how: [
			"Decide the few subjects you want your brand tied to, and stay on them.",
			"Earn mentions that name your brand together with those subjects.",
			"Build up the people behind the brand as known experts too.",
		],
		related: ["entity", "brand-entities", "topic-authority", "brand-authority", "knowledge-graph"],
		product: "mentions",
		faqs: [
			{
				question: "How is entity authority built?",
				answer:
					"Through repeated, consistent mentions by trusted sources. When your brand keeps appearing next to a subject in articles, reviews and reference pages, machines learn to connect the two. It takes time and cannot be rushed.",
			},
			{
				question: "What is the difference between entity authority and domain authority?",
				answer:
					"Domain authority is a score for a website, based on links. Entity authority is the standing of a brand or a person as a recognized name on a subject. A well-known expert has it even without a strong website.",
			},
		],
	},
	{
		slug: "topic-authority",
		term: "Topic authority",
		aka: ["Topical authority"],
		group: "authority",
		short:
			"A site's standing as a thorough and reliable source on one subject, earned by covering it in depth across many pages.",
		body: [
			"Topic authority, often called topical authority, comes from coverage. A site that answers the main questions on a subject, and the detailed ones around them, shows that it knows the field.",
			"It is specific. A site can be the reference for one niche and carry no weight outside it. That is good news for smaller brands, which can win a narrow subject without matching a large publisher everywhere.",
		],
		why: "AI tools draw on sources that look expert in the subject of the question. A site with clear depth on a topic gives them many relevant pages, and reason to treat it as a reliable place to look.",
		how: [
			"Pick a subject close to your product, and list every question buyers ask about it.",
			"Publish a clear page for each, and link them together.",
			"Keep the set complete and current as the subject changes.",
		],
		related: ["topic-clusters", "content-authority", "source-authority", "entity-authority", "internal-linking"],
		product: "content",
		faqs: [
			{
				question: "How do I build topic authority?",
				answer:
					"Cover one subject thoroughly before moving to the next. Publish clear answers to the main questions and the detailed ones, and connect the pages with links. Depth on a narrow subject beats thin coverage of many.",
			},
			{
				question: "Can a small site have topic authority?",
				answer:
					"Yes, on a narrow enough subject. A small site that answers every question in its niche well can be cited over far larger ones there. Authority is judged subject by subject, and not by the overall size of the site.",
			},
		],
	},
	{
		slug: "e-e-a-t",
		term: "E-E-A-T",
		aka: ["Experience, expertise, authoritativeness and trustworthiness"],
		group: "authority",
		short:
			"Experience, expertise, authoritativeness and trustworthiness: the qualities Google's rater guidelines use to describe reliable content.",
		body: [
			"E-E-A-T comes from the guidelines Google gives to the people who rate its search results. It began as E-A-T, and Google added the first E, for experience, in December 2022. Of the four, Google calls trust the most important.",
			"It is not a score or a direct ranking factor. It is a description of what good content looks like, which Google's systems try to reward through many signals. The same qualities make a page a safer source for an AI answer.",
		],
		why: "AI tools are careful about what they repeat, most of all on health, money and safety. Content that shows real experience and accountable authorship is the kind they can lean on.",
		how: [
			"Show first-hand experience: tests, case studies, original photos or data.",
			"Name authors, and state their qualifications.",
			"Make the company behind the site easy to identify and contact.",
		],
		related: ["trust-signals", "source-credibility", "content-authority", "source-authority", "topic-authority"],
		product: "auditEeat",
		faqs: [
			{
				question: "Is E-E-A-T a ranking factor?",
				answer:
					"Not directly. Google says E-E-A-T is not a single factor or score. It is a way of describing content its systems aim to reward, and many separate signals are used to identify pages that show these qualities.",
			},
			{
				question: "Does E-E-A-T matter for AI answers?",
				answer:
					"It is a fair guide. AI tools that search the web inherit a search engine's sense of which pages are reliable. Pages with clear authors, evidence and real experience are also easier for a model to trust and cite.",
			},
		],
	},
	{
		slug: "trust-signals",
		term: "Trust signals",
		plural: true,
		group: "authority",
		short: "Visible evidence that a site or a brand is real, accountable and reliable.",
		body: [
			"Trust signals are the things a careful visitor checks before believing a site. Who runs it, how to reach them, whether there are real reviews, clear policies, secure pages and named authors.",
			"Machines look for the same evidence in forms they can read: organization details in structured data, HTTPS, consistent business information across the web, and independent reviews and mentions that confirm the brand is what it says it is.",
		],
		why: "A model has no way to visit your office. It judges whether to repeat your claims from the evidence around them, so the signals that reassure a person also make a brand safer for an AI tool to name.",
		how: [
			"Publish clear company details: legal name, address, contact and the people behind it.",
			"Collect reviews on independent platforms.",
			"Keep policies, prices and terms easy to find and up to date.",
		],
		related: ["e-e-a-t", "source-credibility", "brand-authority", "ai-reputation", "structured-data"],
		product: "auditAuthority",
		faqs: [
			{
				question: "What are examples of trust signals?",
				answer:
					"A named company with an address and contact details, real customer reviews, secure pages and clear policies. Author names with credentials count too. So do mentions of the brand on independent, respected sites.",
			},
			{
				question: "Do trust signals influence AI recommendations?",
				answer:
					"They seem to. An AI tool is more likely to name a brand that independent sources confirm and describe consistently. Reviews, press coverage and clear company facts all add to the evidence a model can draw on.",
			},
		],
	},
	{
		slug: "knowledge-graph",
		term: "Knowledge graph",
		article: "a",
		group: "authority",
		short:
			"A map of facts about companies, products and people, and how they connect, that AI uses to answer questions.",
		body: [
			"A knowledge graph records that a company makes a product, is based somewhere, and competes with others, as connected facts rather than loose text. Engines lean on these graphs to answer entity questions confidently.",
			"Consistent information about your brand across the web, plus clear structured data, helps engines place you correctly in their graph.",
		],
		why: "A brand that sits correctly in a knowledge graph is understood, not guessed at. Search engines and AI tools can state what you are and what you do without confusing you with something else.",
		how: [
			"Check what a search for your brand name shows about you.",
			"Add organization and product markup to your site.",
			"Correct wrong facts at their source, such as business listings and reference sites.",
		],
		related: ["entity", "structured-data", "knowledge-panels", "brand-entities", "entity-linking"],
		product: "mentions",
		faqs: [
			{
				question: "What is a knowledge graph used for?",
				answer:
					"It lets a system answer questions about real things from stored facts. Search engines use one to show panels about companies and people. AI tools use the same kind of data to keep names, facts and relationships straight.",
			},
			{
				question: "How do I get my brand into a knowledge graph?",
				answer:
					"There is no form to fill in. Graphs are built from sources such as business listings, reference sites and structured data on your own pages. Consistent facts across those sources make it more likely you are included.",
			},
		],
		seeAlso: [
			{ label: "Structured data for AI search", href: "/blog/structured-data-for-ai-search" },
			{ label: "How AI engines describe your brand", href: "/blog/ai-brand-sentiment" },
		],
	},
	{
		slug: "knowledge-panels",
		term: "Knowledge panels",
		plural: true,
		group: "authority",
		short: "The box of facts a search engine shows about a company, person or place, drawn from its knowledge graph.",
		body: [
			"A knowledge panel appears beside or above search results when the query is about a known entity. It shows a name, a short description, key facts and links, gathered automatically from sources the search engine trusts.",
			"A panel is a visible sign that the search engine recognizes the entity. For a brand, it confirms that Google or Bing holds a record of who you are, and it shows which facts they have.",
		],
		why: "The panel shows what a search engine believes about you, and AI features built on that engine draw on the same records. Errors there are worth fixing, because they can travel into answers.",
		how: [
			"Search your brand name, and see whether a panel appears.",
			"Claim the panel where the search engine allows it, and suggest corrections.",
			"Keep the sources it draws on accurate: listings, profiles and your own site.",
		],
		related: ["knowledge-graph", "brand-entities", "entity", "structured-data", "google-search-console-gsc"],
		product: "mentions",
		faqs: [
			{
				question: "How do I get a knowledge panel for my brand?",
				answer:
					"You cannot request one directly. Panels are generated when a search engine has enough reliable information about an entity. Consistent business details, structured data and coverage on trusted sites all help.",
			},
			{
				question: "Can I edit my knowledge panel?",
				answer:
					"Partly. Google lets a verified representative claim a panel and suggest changes to it. The facts themselves come from outside sources, so lasting corrections usually have to be made where the information comes from.",
			},
		],
	},
	{
		slug: "named-entities",
		term: "Named entities",
		plural: true,
		group: "authority",
		short:
			"Words or phrases in a text that name a specific real thing, such as a person, a company, a product or a place.",
		body: [
			"In language technology, a named entity is a proper name that refers to one particular thing. Paris, the Louvre and a company name are named entities. City and museum are not.",
			"They matter because they anchor meaning. When a system reads a page, the named entities tell it what the page is about, and when it writes an answer, they are the brands and products it mentions.",
		],
		why: "Your brand name is a named entity. How clearly and consistently it is written decides whether machines treat every mention as the same brand, or lose some of them.",
		how: [
			"Write your brand and product names the same way every time.",
			"Avoid generic product names that read as ordinary words.",
			"Mention related entities, such as your category and integrations, so the context is clear.",
		],
		related: ["entity-recognition", "entity-linking", "entity", "brand-entities", "natural-language-processing"],
		product: "mentions",
		faqs: [
			{
				question: "What is an example of a named entity?",
				answer:
					"Any specific name counts. A company such as Microsoft, a product such as Excel, a person or a city are all named entities. Common nouns such as software or spreadsheet are not, because they do not point to one thing.",
			},
			{
				question: "Why do named entities matter in AI answers?",
				answer:
					"They are what an answer is made of when it recommends or compares. The model recognizes entities in what it reads and names them in what it writes. A brand that is easy to recognize is easier to mention correctly.",
			},
		],
	},
	{
		slug: "entity-linking",
		term: "Entity linking",
		group: "authority",
		short: "Connecting a name found in text to the specific entity it refers to in a knowledge base.",
		body: [
			"Entity linking answers the question of which one. The word Apple in a sentence might mean the company or the fruit. Linking uses the surrounding words to decide, then ties the mention to the right record.",
			"It is the step after entity recognition. Recognition finds that a phrase is a name. Linking works out exactly whose name it is. Search engines and AI systems rely on both to keep facts about different things apart.",
		],
		why: "If a system links a mention of your brand to the wrong entity, or to none, that mention does nothing for you. Brands with common or shared names are most at risk.",
		how: [
			"Give context near your brand name: what you are and what you do.",
			"Use structured data with links to your official profiles.",
			"If your name is shared, use a consistent fuller form, such as the name with your category.",
		],
		related: ["entity-recognition", "named-entities", "knowledge-graph", "entity", "brand-entities"],
		product: "mentions",
		faqs: [
			{
				question: "What is the difference between entity linking and entity recognition?",
				answer:
					"Recognition spots that a word or phrase is a name, and what type it is. Linking then decides which specific entity that name refers to. Recognition says this is a company, and linking says which company it is.",
			},
			{
				question: "What happens when a brand name is ambiguous?",
				answer:
					"The system has to guess from context, and it can guess wrong. A brand that shares its name with a common word or another company may be confused with it. Clear context around the name reduces that risk a good deal.",
			},
		],
	},
	{
		slug: "entity-recognition",
		term: "Entity recognition",
		aka: ["Named entity recognition", "NER"],
		group: "authority",
		short:
			"Finding the names of people, organizations, products and places in a text, and labelling what type each one is.",
		body: [
			"Named entity recognition, often shortened to NER, is a basic task in language processing. A system reads a sentence and marks the spans that are names, with a type for each: person, company, location, product.",
			"Modern language models do this implicitly as they read. Tools that measure AI visibility do it explicitly, since counting brand mentions means finding every brand named in an answer, including ones nobody thought to look for.",
		],
		why: "Visibility figures depend on brands being detected correctly. A name that is missed, or two brands merged into one, changes the mention counts everything else is built on.",
		how: [
			"List the ways your brand is written, including abbreviations and old names.",
			"Check that a tracking tool counts all of them as you.",
			"Review detected competitors for names that were split or merged wrongly.",
		],
		related: ["named-entities", "entity-linking", "natural-language-processing", "entity", "brand-mentions"],
		product: "mentions",
		faqs: [
			{
				question: "What is named entity recognition?",
				answer:
					"It is the task of finding names in text and labelling their type. Given a sentence, the system marks which words name a person, a company, a place or a product. It is one of the oldest tasks in language technology.",
			},
			{
				question: "How is entity recognition used in AI visibility?",
				answer:
					"It is used to find the brands in each answer. A tracking tool reads the text, picks out company and product names and counts them. That is how a new competitor can show up in a report without being entered by hand.",
			},
		],
	},
	{
		slug: "entity",
		term: "Entity",
		article: "an",
		group: "authority",
		short: "A company, product or person that AI recognizes, along with what it knows about it.",
		body: [
			"Models reason about entities as well as keywords. Your brand is an entity, and the clearer and more consistent the information about it across the web, the more confidently a model can describe and recommend you.",
			"Clean, consistent naming, structured data, and corroborating mentions on trusted sources all help an engine resolve who you are and what you do.",
		],
		why: "AI tools think in entities. If your brand is a clear one, with facts that agree across sources, a model can bring it up and describe it correctly. If it is vague, the model passes over it.",
		how: [
			"Describe your brand in one consistent sentence everywhere.",
			"Add structured data for your organization and products.",
			"Earn mentions on trusted sites that confirm what you are.",
		],
		related: ["knowledge-graph", "structured-data", "grounding", "brand-entities", "named-entities"],
		product: "mentions",
		faqs: [
			{
				question: "What is an entity in AI search?",
				answer:
					"It is a distinct thing a system can identify: a company, a product, a person or a place. Each has a name and facts attached. AI tools build answers around entities, which is why a brand needs to be a clear one.",
			},
			{
				question: "How is an entity different from a keyword?",
				answer:
					"A keyword is a string of letters that a page may contain. An entity is the real thing those letters refer to, with facts and relationships of its own. Systems that understand entities can match meaning, not just spelling.",
			},
		],
		seeAlso: [{ label: "Where AI citations come from", href: "/blog/where-ai-citations-come-from" }],
	},
];
