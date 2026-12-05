import type { GlossaryTerm } from "@/data/glossary";

export const citationTerms: GlossaryTerm[] = [
	{
		slug: "ai-citations",
		term: "AI citation",
		article: "an",
		group: "citations",
		short:
			"A link in an AI answer to the page it got its facts from, and the clearest sign your content shaped the answer.",
		body: [
			"A citation is the model pointing at a page as the basis for something it said. It is stronger than a passing mention, because it can send a reader to your site and it confirms the model leaned on your content.",
			"You cannot edit the answer or see the index, but you can be the most relevant, well-structured, current, and trusted option for the questions that matter to you. Those are the factors engines weigh when they decide what to cite.",
		],
		why: "A citation does two jobs. It can send a reader to your page, and it shows that the AI tool relied on your content for what it said.",
		how: [
			"List the pages AI answers cite for your tracked questions.",
			"Sort them into your own pages, competitors' pages and third-party sites.",
			"For third-party sites that are cited often, find a way to be included or mentioned there.",
		],
		related: ["brand-mentions", "ai-search-platforms", "grounding", "source-attribution", "citation-rate"],
		product: "citations",
		faqs: [
			{
				question: "What is the difference between a citation and a mention?",
				answer:
					"A mention is your brand's name in the text of an answer. A citation is a link to a page the answer drew on. You can have either one without the other, and the strongest result is to be both named and cited.",
			},
			{
				question: "Do people click on AI citations?",
				answer:
					"Some do. Readers who want to check a claim or go deeper follow the links, and they arrive already informed. Many others read the answer and stop there, so a citation is worth more than its clicks alone suggest.",
			},
		],
		seeAlso: [
			{ label: "How to earn AI citations", href: "/blog/ai-citations" },
			{ label: "Do people click the sources AI cites?", href: "/blog/do-people-click-ai-citations" },
		],
	},
	{
		slug: "ai-citation-analysis",
		term: "AI citation analysis",
		group: "citations",
		short:
			"Studying which pages and domains AI answers cite for a set of questions, and what those sources have in common.",
		body: [
			"Citation analysis starts from a simple table: every source cited across your tracked answers, with how often each appears and for which questions. From there it asks why those pages were chosen.",
			"The patterns are usually clear. A small group of domains often supplies a large part of the citations in a category, and they tend to be of certain kinds: review sites, publishers, forums, reference pages or the vendors themselves.",
		],
		why: "The cited sources are where an answer's facts and opinions come from. If you know which ones shape your category, you know where your brand needs to be described well.",
		how: [
			"Count citations by domain and by page across all tracked answers.",
			"Mark each source as yours, a competitor's or a third party's.",
			"Read the top third-party pages to see how they describe you, if at all.",
		],
		related: [
			"ai-citations",
			"citation-monitoring",
			"source-diversity",
			"ai-citation-opportunities",
			"citation-coverage",
		],
		product: "citations",
		faqs: [
			{
				question: "What does citation analysis tell me?",
				answer:
					"It tells you which sources AI tools rely on in your category. You see the domains that come up most, the type of page that gets cited, and where competitors are cited and you are not. That points to concrete next steps.",
			},
			{
				question: "How often should citations be analyzed?",
				answer:
					"A monthly review suits the overall picture, because it takes many answers to show a pattern. Individual pages can come and go between reviews. A daily record lets you spot a new source, or the loss of one, when it happens.",
			},
		],
		seeAlso: [{ label: "Where AI citations come from", href: "/blog/where-ai-citations-come-from" }],
	},
	{
		slug: "ai-citation-opportunities",
		term: "AI citation opportunities",
		plural: true,
		group: "citations",
		short:
			"Questions and sources where AI answers cite others but not you, and where a change could earn you the citation.",
		body: [
			"An opportunity is a gap with a way in. The clearest kind is a tracked question where the answer cites a competitor's page on a subject you also cover, or could cover better.",
			"A second kind sits on third-party sites. If answers keep citing a list, a review or a forum thread that leaves you out, getting included there can change several answers at once.",
		],
		why: "Not every gap deserves work. Ranking opportunities by how often the question is asked and how close you already are keeps effort on the changes most likely to pay off.",
		how: [
			"Filter your tracked questions to those where a competitor is cited and you are not.",
			"For each, decide whether to improve a page, write a new one or seek a place on a cited third-party site.",
			"Recheck the question after the change to see whether the citation moved.",
		],
		related: [
			"ai-citations",
			"ai-citation-analysis",
			"ai-citation-optimization",
			"ai-content-briefs",
			"citation-coverage",
		],
		product: "citations",
		faqs: [
			{
				question: "How do I find citation opportunities?",
				answer:
					"Look for tracked questions where the answer cites competitors or third-party pages but none of yours. Then check what the cited pages offer. If you can answer the question as well or better, that is an opportunity.",
			},
			{
				question: "Which citation opportunities come first?",
				answer:
					"Start with questions that buyers ask often and that sit close to a purchase. Among those, pick the ones where you already have a relevant page to improve. New pages and outside placements take longer to show a result.",
			},
		],
	},
	{
		slug: "ai-citation-optimization",
		term: "AI citation optimization",
		group: "citations",
		short: "Changing your pages, and where you appear on other sites, so that AI answers cite you more often.",
		body: [
			"Citation optimization works on two fronts. On your own site it means pages that answer a question directly, state facts plainly, show who wrote them and when, and can be read by AI crawlers.",
			"Off your site it means being present on the sources AI tools already cite: review platforms, comparison articles, industry publications and community threads. For many questions the answer leans on those outside sources more than on any brand's own pages.",
		],
		why: "A cited page is one the AI tool has read and relied on. More citations mean more of the answer is built on your account of things, not on a competitor's.",
		how: [
			"Open each key page with a direct answer to the question it targets.",
			"Add specifics an answer can lift: figures with sources, definitions, steps, comparisons.",
			"Keep pages current, and show the date they were last updated.",
		],
		related: [
			"ai-citations",
			"ai-citation-opportunities",
			"ai-content-optimization",
			"content-freshness",
			"structured-data",
		],
		product: "editor",
		faqs: [
			{
				question: "What makes a page more likely to be cited?",
				answer:
					"Clear answers, concrete facts and easy access. Pages that state the answer early, back it with specifics and load without scripts are simpler for an AI tool to use. Being on a site that others reference also helps.",
			},
			{
				question: "Can I optimize for citations without new content?",
				answer:
					"Often, yes. Rewriting the opening of an existing page, adding missing facts and fixing crawler access can be enough. Getting your brand added to third-party pages that are already cited needs no new page at all.",
			},
		],
	},
	{
		slug: "citation-authority",
		term: "Citation authority",
		group: "citations",
		short: "How much weight a source carries in AI answers, judged by how often and how widely it is cited.",
		body: [
			"Citation authority describes a site's standing as a source for AI tools. A site with high citation authority is cited across many questions and by several AI tools, not just once.",
			"It is related to the link-based authority of SEO but is not the same thing. A forum or a review site can be cited constantly by AI tools while having modest SEO scores, and the reverse also happens.",
		],
		why: "Sites with high citation authority in your category act as gatekeepers. What they say about you is repeated in many answers, so they are the first places to check and the first to work with.",
		how: [
			"Rank the domains cited in your category by how many questions they appear for.",
			"Note which AI tools cite each one, since their preferences differ.",
			"Put the top outside sources on a list for outreach, reviews or partnerships.",
		],
		related: ["source-authority", "domain-authority", "ai-citations", "source-credibility", "citation-rate"],
		product: "citations",
		faqs: [
			{
				question: "Is citation authority the same as domain authority?",
				answer:
					"No. Domain authority is an SEO score based on links pointing at a site. Citation authority reflects how often AI answers cite it. A site can be strong on one and weak on the other, so each needs its own check.",
			},
			{
				question: "How do I build citation authority?",
				answer:
					"Publish pages that others rely on: original data, clear definitions and thorough guides. Keep them accurate and current. Being referenced by other trusted sites on the same subject strengthens your standing further.",
			},
		],
	},
	{
		slug: "citation-coverage",
		term: "Citation coverage",
		group: "citations",
		short: "The share of your tracked questions for which AI answers cite at least one of your pages.",
		body: [
			"Citation coverage is a breadth measure. It does not ask how many citations you have in total, but across how many of your questions you are cited at all.",
			"It is read beside mention coverage. Being named without being cited on a question suggests the AI tool knows your brand but draws its facts from elsewhere. Being cited without being named suggests your content is used but your brand is not credited in the text.",
		],
		why: "A brand can collect many citations from two or three strong pages and still be uncited on most of its questions. Coverage shows how wide the base is, and where it stops.",
		how: [
			"Divide the tracked questions with at least one citation to your site by all tracked questions.",
			"List the uncovered questions, and check whether you have a page for each.",
			"Track the figure for each AI tool, since coverage differs between them.",
		],
		related: ["citation-rate", "ai-citations", "prompt-coverage", "citation-monitoring", "ai-citation-analysis"],
		product: "citations",
		faqs: [
			{
				question: "What is the difference between citation coverage and citation rate?",
				answer:
					"Coverage counts questions: on how many are you cited at least once. Rate counts answers: in what share of all answers are you cited. A brand can have a high rate on a few questions and low coverage overall.",
			},
			{
				question: "How can I raise citation coverage?",
				answer:
					"Work through the questions where you are not cited. For each one, make sure a page on your site answers it directly and can be crawled. Where no fitting page exists, that question needs a new page of its own.",
			},
		],
		seeAlso: [{ label: "When AI cites you without naming you", href: "/blog/ghost-citations" }],
	},
	{
		slug: "citation-monitoring",
		term: "Citation monitoring",
		group: "citations",
		short: "Keeping a running record of the pages AI answers cite for your questions, and of how that list changes.",
		body: [
			"Citation monitoring records the sources behind every tracked answer, day after day. Over time it shows which pages are cited steadily, which appear once and vanish, and when a new source enters.",
			"It also watches your own pages. A page that was cited last month and is not cited now is an early warning, often before any change shows in traffic.",
		],
		why: "Sources shift without notice. Monitoring catches the moment a competitor's page replaces yours, while there is still time to respond.",
		how: [
			"Record every cited URL for every tracked answer.",
			"Watch for pages of yours that stop being cited.",
			"Review new third-party sources each month for chances to be included.",
		],
		related: ["ai-citations", "ai-citation-analysis", "mention-monitoring", "citation-rate", "prompt-monitoring"],
		product: "citations",
		faqs: [
			{
				question: "Why monitor citations and not just mentions?",
				answer:
					"Citations show where an answer's facts came from. When the sources change, what the answer says about you can change with them. Watching both tells you what happened and also gives you a lead on why it happened.",
			},
			{
				question: "How often do AI citations change?",
				answer:
					"Often. The same question can cite different pages from one day to the next, because the searches behind it return different results. That is why citations are tracked over many runs and read as shares, not as fixed lists.",
			},
		],
		seeAlso: [{ label: "How much the sources AI cites change", href: "/blog/citation-volatility" }],
	},
	{
		slug: "citation-rate",
		term: "Citation rate",
		group: "citations",
		short: "The share of AI answers to your tracked questions that cite at least one page from your site.",
		body: [
			"Citation rate is a frequency. Take all the answers collected for your questions over a period, count those that cite your domain, and divide. The result is the chance that any given answer leans on your content.",
			"Some tools calculate it per source instead: the share of all citations in a set of answers that point to one domain. Both versions are in use, so check the definition before comparing figures.",
		],
		why: "Rate turns a list of citations into a number that can be tracked and compared. It shows whether you are becoming a regular source for your category or an occasional one.",
		how: [
			"Count the answers that cite your domain, and divide by all answers in the period.",
			"Break the rate down by AI tool and by topic.",
			"Compare it with competitors' rates on the same questions.",
		],
		related: ["citation-coverage", "ai-citations", "mention-frequency", "ai-visibility-metrics", "share-of-voice"],
		product: "citations",
		faqs: [
			{
				question: "What is a good citation rate?",
				answer:
					"There is no universal figure, because it depends on the category and the questions. The useful comparison is with your competitors on the same prompts, and with your own rate last month. Direction matters more than level.",
			},
			{
				question: "Why is my citation rate lower than my mention rate?",
				answer:
					"That is common for known brands. An AI tool can name you from what it already knows while taking its facts from other pages. Raising the citation rate means giving it pages of yours that are worth using as sources.",
			},
		],
	},
	{
		slug: "source-attribution",
		term: "Source attribution",
		group: "citations",
		short: "The way an AI answer shows where its information came from, usually as links or numbered references.",
		body: [
			"Attribution is the visible trail from a claim to its source. AI tools show it in different forms: numbered footnotes, link chips beside a sentence, or a list of sources at the end.",
			"It is not always exact. A tool may attach a source to a sentence the source only partly supports, or leave out a page that shaped the answer. Attribution shows what the tool chose to display, which is close to its sources but not identical.",
		],
		why: "Attribution is the only window into why an answer says what it says. It tells you which pages to study, and it is the route by which a reader reaches your site from an answer.",
		how: [
			"Record the sources shown with each tracked answer.",
			"Check whether claims about your brand are attributed to your own pages or to others.",
			"Where a wrong claim is attributed to a page, ask that page's owner to correct it.",
		],
		related: ["ai-citations", "grounding", "synthetic-answers", "source-credibility", "hallucination"],
		product: "citations",
		faqs: [
			{
				question: "Do all AI tools attribute their sources?",
				answer:
					"No. Tools that search the web usually show sources, but the format and completeness vary. Answers given from the model's memory show none at all. The same tool may attribute one answer and leave the next without sources.",
			},
			{
				question: "Can AI attribution be wrong?",
				answer:
					"Yes. A tool can link a page that does not fully support the sentence beside it. It can also credit the wrong page for a claim. Open the cited source before trusting a statement, above all one about your own brand.",
			},
		],
		seeAlso: [{ label: "Can you trust AI citations?", href: "/blog/can-you-trust-ai-citations" }],
	},
	{
		slug: "source-authority",
		term: "Source authority",
		group: "citations",
		short: "How much an AI tool or search engine trusts a source to be right about a subject.",
		body: [
			"Authority is earned standing. A source has it when others in its field refer to it, when it has covered a subject for a long time, and when what it publishes holds up.",
			"AI tools do not publish an authority score. In practice their choices follow familiar signals: sites that rank well in search, that are widely linked and mentioned, and that are known for the topic. Authority is also tied to a subject, so a site trusted on medicine is not for that reason trusted on software.",
		],
		why: "When sources disagree, an AI tool has to side with one. The more authority your site and the sites that speak for you carry, the more often your version of the facts is the one repeated.",
		how: [
			"Publish on the subjects you really know, in depth and over time.",
			"Earn references from established sites in your field.",
			"Show who is behind your content: named authors, company details, sources for claims.",
		],
		related: ["source-credibility", "citation-authority", "domain-authority", "topic-authority", "e-e-a-t"],
		product: "citations",
		faqs: [
			{
				question: "How do AI tools judge source authority?",
				answer:
					"They do not say exactly. Their choices follow the signals search engines use, since most of them find pages through search. Sites that rank well, are widely referenced and are known for a subject tend to be cited more.",
			},
			{
				question: "Can a small site have source authority?",
				answer:
					"Yes, within its own subject. A specialist site that covers one narrow topic thoroughly can be the preferred source for it. Authority comes from depth and from being referenced, not from the size of the company.",
			},
		],
		seeAlso: [{ label: "Do AI engines favor big brands?", href: "/blog/do-ai-engines-favor-big-brands" }],
	},
	{
		slug: "source-credibility",
		term: "Source credibility",
		group: "citations",
		short: "How believable a source is: whether its content is accurate, accountable and backed by evidence.",
		body: [
			"Credibility is about whether a source can be trusted on what it says. The signs are practical ones: named authors with relevant experience, claims that cite their evidence, dates, corrections and a clear owner.",
			"Authority and credibility overlap but differ. Authority is standing in a field. Credibility is the quality of the content itself. A famous site can publish a careless page, and an unknown one can publish a careful one.",
		],
		why: "AI tools are tuned to prefer dependable sources. Content that shows its working is easier for a tool to rely on, and easier for a reader to believe when they follow the link.",
		how: [
			"Put a named author and a date on every substantial page.",
			"Link each factual claim to its source.",
			"Correct errors openly, and remove pages you can no longer stand behind.",
		],
		related: ["source-authority", "trust-signals", "e-e-a-t", "source-quality", "content-authority"],
		product: "audit",
		faqs: [
			{
				question: "What makes a source credible to AI?",
				answer:
					"The same things that make it credible to a careful reader. Named authors, cited evidence, current dates and a clear owner all help. So does agreement with other trusted sources on matters of plain, checkable fact.",
			},
			{
				question: "Is source credibility the same as source authority?",
				answer:
					"They are close but not the same. Authority is a site's standing in its field, built over time, while credibility is whether a given piece of content can be trusted. The strongest sources have both at the same time.",
			},
		],
		seeAlso: [{ label: "Do AI engines fact-check what they read?", href: "/blog/ai-search-fact-checking" }],
	},
	{
		slug: "source-diversity",
		term: "Source diversity",
		group: "citations",
		short: "How varied the sources behind an AI answer are, across different sites, types of site and points of view.",
		body: [
			"An answer built on five pages from one site has low source diversity. One built on a vendor page, a review site, a forum thread and a news article has high diversity. AI tools often draw on a mix, so that an answer does not rest on a single voice.",
			"For a brand this cuts both ways. Your own site can only ever fill one or two of the places. The rest go to others, which is why what third parties say about you matters so much.",
		],
		why: "If answers about your category draw on many kinds of source, you need to be present in several of them. Strength on your own site alone leaves most of the answer to others.",
		how: [
			"Break down the sources cited in your category by type: vendor, review, publisher, forum, reference.",
			"Note the types where you are absent.",
			"Plan one activity for each missing type, such as reviews, guest articles or community answers.",
		],
		related: ["ai-citation-analysis", "source-authority", "ai-citations", "source-quality", "domain-mentions"],
		product: "citations",
		faqs: [
			{
				question: "Why do AI answers cite several different sites?",
				answer:
					"Drawing on several sites makes an answer more balanced. It is also less likely to repeat one source's mistake. And the tool can cover different sides of a question, such as price from one page and reviews from another.",
			},
			{
				question: "How does source diversity affect my brand?",
				answer:
					"It limits how far your own site can carry you. Most of the sources in an answer will be other people's pages. Your visibility therefore depends on being described well across review sites, publishers and communities.",
			},
		],
		seeAlso: [{ label: "Do AI engines cite the same sources?", href: "/blog/do-ai-engines-cite-the-same-sources" }],
	},
	{
		slug: "source-quality",
		term: "Source quality",
		group: "citations",
		short:
			"How good a page is as raw material for an answer: accurate, clear, current, specific and easy to read by machine.",
		body: [
			"Source quality is judged page by page. A high-quality source states things precisely, supports them, keeps them up to date and presents them in a structure that is easy to extract from.",
			"Quality for an AI tool includes things a human reader may not notice. Text that is in the page without running scripts, clean headings, tables for data and a clear publication date all make a page more usable as a source.",
		],
		why: "When several pages cover the same question, the tool has to choose. The page that gives the clearest, best-supported answer in the most usable form has the advantage.",
		how: [
			"Check that the main text of each key page is present without JavaScript.",
			"Replace vague statements with specific ones, and add the evidence.",
			"Use headings, lists and tables so that each fact is easy to find.",
		],
		related: [
			"source-credibility",
			"source-authority",
			"content-authority",
			"response-quality",
			"ai-content-optimization",
		],
		product: "audit",
		faqs: [
			{
				question: "What makes a page a high-quality source?",
				answer:
					"Accuracy first, then clarity and structure. A page that answers the question early, backs its claims and is kept current is strong raw material. It must also be readable by a crawler without scripts or a login.",
			},
			{
				question: "Does longer content mean higher source quality?",
				answer:
					"No. Length helps only when it adds substance. A short page that answers a question precisely can be a better source than a long one that circles around it. Being complete matters to an AI tool, and padding does not.",
			},
		],
	},
	{
		slug: "domain-mentions",
		term: "Domain mentions",
		plural: true,
		group: "citations",
		short: "How often a website's domain appears in AI answers, as a cited source or named in the text.",
		body: [
			"A domain mention counts the site, not the brand name. If an answer cites three pages from the same site, that is one domain mentioned three times, and reports usually show both the number of answers and the number of links.",
			"Counting by domain shows which sites feed your category's answers. It covers your own domain, your competitors' and the third parties that are neither: publishers, review sites, forums and reference works.",
		],
		why: "A list of the most-mentioned domains is a map of influence. It shows which sites AI tools turn to for your subject, and so where your brand needs to be present and accurately described.",
		how: [
			"Count how many answers cite or name each domain across your tracked questions.",
			"Compare your own domain's count with your competitors' domains.",
			"Review the top third-party domains for pages where you could be included.",
		],
		related: ["ai-citations", "brand-mentions", "ai-citation-analysis", "source-diversity", "citation-rate"],
		product: "citations",
		faqs: [
			{
				question: "What is the difference between a domain mention and a brand mention?",
				answer:
					"A brand mention is your name in the words of an answer. A domain mention is your website appearing as a source or a link. An answer can name your brand without your site, or cite your site without naming you.",
			},
			{
				question: "Why track other sites' domain mentions?",
				answer:
					"The most-cited domains in your category shape what AI says about everyone in it. Knowing which they are tells you where to seek reviews, coverage or listings. It also shows which competitors' sites are used as sources.",
			},
		],
	},
];
