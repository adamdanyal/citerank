import type { GlossaryTerm } from "@/data/glossary";

export const systemTerms: GlossaryTerm[] = [
	{
		slug: "large-language-models-llms",
		term: "Large language model",
		article: "a",
		aka: ["LLM"],
		group: "systems",
		short: "The kind of AI behind tools like ChatGPT, trained on huge amounts of text to predict and write language.",
		body: [
			"A large language model generates text by predicting what comes next, one token at a time, based on patterns learned from training data. ChatGPT, Claude, Gemini, and Grok are all built on LLMs.",
			"On their own, LLMs answer from training and can go stale or invent details. Paired with retrieval, they can ground answers in current sources, which is the setup most answer engines now use.",
		],
		why: "The model is where your brand is either known or unknown. What it absorbed in training shapes every answer it gives without a search, and it colors how it reads the pages it finds with one.",
		how: [
			"Note which answers about your brand come with no sources: those show what the model learned in training.",
			"Compare them with the answers where it searches the web.",
			"Work on both: public coverage for the long term, and clear pages for retrieval now.",
		],
		related: [
			"llm-optimization",
			"rag-retrieval-augmented-generation",
			"hallucination",
			"foundation-models",
			"context-window",
		],
		product: "effects",
		faqs: [
			{
				question: "What is a large language model in simple terms?",
				answer:
					"It is a computer program trained on a vast amount of text to predict the next word. That one skill, repeated, lets it write answers, summaries and code. ChatGPT, Gemini and Claude are products built on such models.",
			},
			{
				question: "Do large language models know about my brand?",
				answer:
					"Only if your brand appeared in the text they were trained on, or in pages they look up while answering. Well-covered brands are known from training. Newer or smaller ones often depend on what a web search turns up.",
			},
		],
		seeAlso: [
			{ label: "AI search engines compared", href: "/blog/best-ai-search-engine" },
			{ label: "AI for SEO", href: "/blog/ai-for-seo" },
		],
	},
	{
		slug: "foundation-models",
		term: "Foundation models",
		plural: true,
		group: "systems",
		short: "Large AI models trained on broad data that can be adapted to many different tasks.",
		body: [
			"A foundation model is trained once, at great cost, on a very wide range of data. The same model can then write, translate, summarize, answer questions or analyze images, and other products are built on top of it.",
			"The GPT models from OpenAI, Gemini from Google and Claude from Anthropic are foundation models. The term was introduced by researchers at Stanford in 2021 to describe the shift from many small, single-purpose models to a few large general ones.",
		],
		why: "A handful of foundation models sit behind most of the AI tools your buyers use. What each one knows about your brand carries into every product built on it.",
		how: [
			"Learn which model powers each AI tool you care about.",
			"Expect answers to shift when a tool moves to a new model version.",
			"Recheck your visibility after major model releases.",
		],
		related: ["large-language-models-llms", "fine-tunning", "multimodal-ai", "openai", "model-alignment"],
		product: "effects",
		faqs: [
			{
				question: "What is the difference between a foundation model and an LLM?",
				answer:
					"A large language model is one kind of foundation model, the kind that works with text. Foundation model is the wider term. It also covers models for images, audio and video, and models that handle several of these at once.",
			},
			{
				question: "Why do foundation models matter for brands?",
				answer:
					"A few of them power most AI products. If one model has a wrong or thin picture of your brand, that picture shows up in every tool built on it. A new version of the model can change your visibility across all of them.",
			},
		],
	},
	{
		slug: "fine-tunning",
		term: "Fine-tuning",
		group: "systems",
		short:
			"Training an existing AI model further on a smaller, specific set of examples so that it performs a particular task better.",
		body: [
			"Fine-tuning starts from a model that already works and adjusts it. The model is shown examples of the behavior wanted, such as a company's support replies or a specialist vocabulary, and its internal settings shift to match.",
			"It changes how a model behaves more than what it knows. For giving a model current facts, retrieval is the usual choice: the facts are looked up at answer time, and can be updated without retraining.",
		],
		why: "Brands sometimes ask whether they can fine-tune a public AI tool to know them. They cannot. Fine-tuning is done by whoever runs a model, on their own copy, so public answers are shaped by training data and retrieval instead.",
		how: [
			"Use fine-tuning for style and task behavior in your own AI products.",
			"Use retrieval when the need is accurate, current facts.",
			"To influence public AI tools, work on the web content they read.",
		],
		related: [
			"foundation-models",
			"large-language-models-llms",
			"rag-retrieval-augmented-generation",
			"human-feedback",
			"zero-shot-learning",
		],
		product: "effects",
		faqs: [
			{
				question: "What is the difference between fine-tuning and RAG?",
				answer:
					"Fine-tuning changes the model itself by training it on examples. RAG leaves the model alone and gives it documents to read when it answers. Fine-tuning suits style and skills, while RAG suits facts that keep changing.",
			},
			{
				question: "Can I fine-tune ChatGPT to recommend my brand?",
				answer:
					"No. You can fine-tune a private copy of a model for use in your own product. That has no effect on the public assistant other people use. Its answers depend on its training data and on the web pages it retrieves.",
			},
		],
	},
	{
		slug: "context-window",
		term: "Context window",
		article: "a",
		group: "systems",
		short: "The amount of text an AI model can take in and consider at one time, measured in tokens.",
		body: [
			"Everything a model works with in one go has to fit in its context window: the instructions, the conversation so far, any pages it retrieved and the answer it is writing. A token is a piece of a word, so the limit is counted in tokens, not words.",
			"Windows have grown a great deal, but they are not unlimited, and search tools do not fill them with whole websites. They pass in selected passages. What reaches the window is a small extract of what was found.",
		],
		why: "Your page competes for a place in a limited space. Usually only a passage or two from it is passed to the model, so the key facts need to sit together and make sense on their own.",
		how: [
			"Put the answer and its key facts in one compact passage.",
			"Make each section understandable without the rest of the page.",
			"Avoid burying important details in long preambles.",
		],
		related: [
			"large-language-models-llms",
			"rag-retrieval-augmented-generation",
			"content-retrieval",
			"prompt-engineering",
			"retrieval-pipeline",
		],
		product: "effects",
		faqs: [
			{
				question: "What happens when text exceeds the context window?",
				answer:
					"The model cannot see the part that does not fit. Systems handle this by trimming older messages, summarizing, or passing in only the most relevant passages. Nothing outside the window can affect the answer it writes.",
			},
			{
				question: "Does a bigger context window mean my whole page is read?",
				answer:
					"Not necessarily. Search-based AI tools usually pass the model short extracts from many pages instead of a few pages in full. A page whose key points are compact and self-contained fares better in that process.",
			},
		],
	},
	{
		slug: "embeddings",
		term: "Embeddings",
		plural: true,
		group: "systems",
		short: "Text turned into a list of numbers, so AI can compare meanings and find related pages.",
		body: [
			"An embedding turns a piece of text into a vector, a list of numbers, so that similar meanings sit close together. Engines use embeddings to retrieve the documents most relevant to a query.",
			"You cannot optimize embeddings directly, only the content behind them: clear, focused, well-organized text on a single topic.",
		],
		why: "Embeddings are how a system decides that your passage is about the same thing as a question, even when the words differ. Passages with one clear subject are placed more precisely than ones that wander.",
		how: [
			"Keep each section on one subject.",
			"Use the plain terms people use for the topic.",
			"State what a passage is about in its first sentence.",
		],
		related: ["semantic-search", "rag-retrieval-augmented-generation", "vector-search", "vector-database"],
		product: "effects",
		faqs: [
			{
				question: "What is an embedding in simple terms?",
				answer:
					"It is a way of turning text into numbers that capture its meaning. Texts about similar things get similar numbers. That lets a computer find passages related to a question by comparing numbers, not by matching words.",
			},
			{
				question: "Can I optimize my content for embeddings?",
				answer:
					"Not directly, since you never see them. What helps is clear writing: one subject per section, plain terms and a direct statement of the point. Text like that is represented more precisely and matched more reliably.",
			},
		],
		seeAlso: [
			{ label: "Can a content score predict AI citations?", href: "/blog/can-content-scores-predict-ai-citations" },
		],
	},
	{
		slug: "vector-database",
		term: "Vector database",
		article: "a",
		group: "systems",
		short: "A database built to store embeddings and to find the ones closest in meaning to a query.",
		body: [
			"An ordinary database finds rows that match exactly. A vector database stores each piece of content as an embedding and finds the nearest ones, which means the most similar in meaning.",
			"They are a common part of retrieval systems. Documents are split into passages, each passage is embedded and stored, and at question time the database returns the passages nearest to the question.",
		],
		why: "When a company builds an assistant on its own documents, a vector database is usually where those documents live. The same technique, at far larger scale, sits inside the search behind AI tools.",
		how: [
			"If you build your own assistant, split documents into clear, self-contained passages before storing them.",
			"Keep stored content current, and remove outdated versions.",
			"Test retrieval with real questions, and check which passages come back.",
		],
		related: ["embeddings", "vector-search", "rag-retrieval-augmented-generation", "hybrid-search", "knowledge-base"],
		product: "effects",
		faqs: [
			{
				question: "What is a vector database used for?",
				answer:
					"It is used to find content by meaning. It stores embeddings of text or images and returns those closest to a query. That makes it a standard building block for semantic search and for assistants that answer from documents.",
			},
			{
				question: "Do I need a vector database for AI visibility?",
				answer:
					"No. A vector database is something you use when building your own AI application. Being visible in public AI tools depends on your web content and on what others say about you. It does not need any database of yours.",
			},
		],
	},
	{
		slug: "vector-search",
		term: "Vector search",
		group: "systems",
		short:
			"Finding content by comparing embeddings, so that results match the meaning of a query and not only its words.",
		body: [
			"In vector search, the query and every document are represented as embeddings. The search returns the documents whose embeddings are nearest to the query's. Two texts can match with no word in common, as long as they mean similar things.",
			"It is the engine of semantic search. Its weakness is exact terms: a product code or an unusual name may be matched less reliably than by keyword search, which is why many systems combine the two.",
		],
		why: "Vector search is one reason a page can be retrieved for a question it never quotes. It rewards pages that are clearly about a subject over pages that merely repeat a phrase.",
		how: [
			"Write about the subject plainly, and cover it properly.",
			"Include exact names, codes and terms as well, for the keyword side of search.",
			"Keep passages focused, so each has a clear meaning.",
		],
		related: ["embeddings", "semantic-search", "hybrid-search", "vector-database", "information-retrieval"],
		product: "effects",
		faqs: [
			{
				question: "How is vector search different from keyword search?",
				answer:
					"Keyword search looks for the words of the query in documents. Vector search compares meanings, using embeddings. It can find a relevant passage that uses different words, but it is weaker on exact names and codes.",
			},
			{
				question: "Is vector search the same as semantic search?",
				answer:
					"Nearly. Semantic search is the goal, which is results that match what the person means, and vector search is the main technique used to reach it. In everyday use, people often give the two names to the same thing.",
			},
		],
	},
	{
		slug: "semantic-search",
		term: "Semantic search",
		group: "systems",
		short: "Search that matches what you mean, not just the exact words you typed.",
		body: [
			"Semantic search compares the meaning of a query and a document, so a page can match a question even when it shares few of the same words. It is the retrieval style behind most AI answer engines.",
			"So write for the question rather than the keyword. Covering a topic clearly makes you findable across the many ways people phrase the same intent.",
		],
		why: "Buyers phrase the same need in countless ways. Semantic search lets one clear page answer all of them, so covering a subject well matters more than guessing exact wording.",
		how: [
			"Write for the question a person has, not for a keyword.",
			"Cover the subject fully, including the related points people ask next.",
			"Use natural language in headings.",
		],
		related: ["embeddings", "rag-retrieval-augmented-generation", "vector-search", "hybrid-search", "search-intent"],
		product: "effects",
		faqs: [
			{
				question: "How does semantic search work?",
				answer:
					"It represents the query and the documents in a form that captures meaning, usually embeddings. It then returns the documents closest in meaning to the query. Shared words help the match, but they are not required for it.",
			},
			{
				question: "Does semantic search make keywords irrelevant?",
				answer:
					"No. Exact words still matter for names, product codes and specialist terms. Most systems combine both methods for that reason. What has changed is that a page need not contain every phrasing of a question.",
			},
		],
		seeAlso: [
			{ label: "Does ranking get you cited by AI?", href: "/blog/rankings-and-ai-citations" },
			{ label: "AEO vs SEO", href: "/blog/aeo-vs-seo" },
		],
	},
	{
		slug: "hybrid-search",
		term: "Hybrid search",
		group: "systems",
		short: "Search that combines keyword matching with meaning-based matching, and merges the two sets of results.",
		body: [
			"Keyword search is precise about exact terms and blind to meaning. Vector search understands meaning and can miss exact terms. Hybrid search runs both and blends the results, to get the strengths of each.",
			"Most serious retrieval systems work this way, including the search behind many AI tools. A reranking step often follows, in which a model reads the top candidates and orders them by how well they answer the question.",
		],
		why: "Because both methods are in play, a page needs both qualities: the exact names and terms a buyer might type, and clear coverage of the subject as a whole.",
		how: [
			"Use precise names for products, features and standards.",
			"Explain the subject in natural language around them.",
			"Check that titles and headings carry the key terms.",
		],
		related: ["vector-search", "semantic-search", "information-retrieval", "retrieval-pipeline", "embeddings"],
		product: "effects",
		faqs: [
			{
				question: "Why combine keyword and vector search?",
				answer:
					"Each covers the other's weak spot. Keyword search finds exact names and codes, and vector search finds passages that mean the same in other words. Together they return more of the relevant results than either does alone.",
			},
			{
				question: "What does hybrid search mean for my content?",
				answer:
					"It means writing for both. Include the exact terms, names and numbers people search for, and surround them with a clear explanation of the topic. A page that does both can be found by either route into the index.",
			},
		],
	},
	{
		slug: "information-retrieval",
		term: "Information retrieval",
		group: "systems",
		short: "The field of computing concerned with finding the documents or passages that best answer a query.",
		body: [
			"Information retrieval is the science behind search. It studies how to index large collections, how to match a query to documents and how to rank the matches, so that the most useful come first.",
			"Web search engines are its best-known product. AI answer tools add a language model on top, but the retrieval stage still decides what the model gets to read, and so what it can cite.",
		],
		why: "An AI tool can only cite what its retrieval stage hands it. Understanding retrieval explains most of why one page gets used and another, just as good, does not.",
		how: [
			"Make pages easy to crawl and index.",
			"Match the language of the questions you want to answer.",
			"Structure pages so that the relevant passage is easy to isolate.",
		],
		related: [
			"content-retrieval",
			"semantic-search",
			"hybrid-search",
			"rag-retrieval-augmented-generation",
			"web-retrieval",
		],
		product: "effects",
		faqs: [
			{
				question: "What is information retrieval in simple terms?",
				answer:
					"It is the task of finding the right items in a large collection. A search engine doing its job is information retrieval. The field covers how content is indexed, matched to a query and put in order of usefulness.",
			},
			{
				question: "How does information retrieval relate to AI answers?",
				answer:
					"It is the first half of the process. Before an AI tool writes anything from the web, a retrieval system picks the pages and passages it will read. The quality of that selection sets a limit on the answer that follows.",
			},
		],
	},
	{
		slug: "content-retrieval",
		term: "Content retrieval",
		group: "systems",
		short: "The step in which a system fetches the specific pages or passages it will use to answer a question.",
		body: [
			"Content retrieval is retrieval seen from the content's side. Out of everything indexed, a few passages are pulled for a given question. Those passages, and little else, are what the model reads.",
			"Passages are chosen for relevance to the question, and often for qualities such as clarity, recency and the standing of the source. A page is usually retrieved in pieces, not whole.",
		],
		why: "Being indexed is not the same as being retrieved. A page can sit in the index for years and never be pulled for the questions you care about.",
		how: [
			"Check which of your pages are cited for your tracked questions, as evidence of retrieval.",
			"For pages that are not, compare them with the ones that are.",
			"Tighten the passage that should answer the question.",
		],
		related: [
			"retrievability",
			"information-retrieval",
			"rag-retrieval-augmented-generation",
			"knowledge-retrieval",
			"web-retrieval",
		],
		product: "citations",
		faqs: [
			{
				question: "How do I know if my content is being retrieved?",
				answer:
					"Citations are the clearest sign. When an AI answer links to your page, the page was retrieved and used. AI crawler visits in your server logs are another indication, though a visit does not prove the content was used.",
			},
			{
				question: "Why is a page indexed but never retrieved?",
				answer:
					"Retrieval is selective. For each question only a few passages are chosen, and others may match better than yours. The page may also be too broad, or keep its answer deep in the text where it is harder to pick out.",
			},
		],
	},
	{
		slug: "knowledge-retrieval",
		term: "Knowledge retrieval",
		group: "systems",
		short: "Fetching stored facts or documents from a knowledge source so that an AI system can use them in an answer.",
		body: [
			"Knowledge retrieval is the general idea of looking something up before answering. The source can be a company's document store, a database, a knowledge graph or the web.",
			"It separates what a model knows from what it can find. A model's built-in knowledge is fixed at training time. Retrieval gives it access to facts that are newer, more detailed or private.",
		],
		why: "Most AI answers about products and companies involve retrieval, because the details change too fast for training to keep up. What can be retrieved about you matters as much as what the model remembers.",
		how: [
			"Keep the facts about your products published in a form that is easy to look up.",
			"Make sure they agree across your site and outside listings.",
			"Update them promptly when they change.",
		],
		related: [
			"knowledge-base",
			"rag-retrieval-augmented-generation",
			"content-retrieval",
			"knowledge-graph",
			"web-retrieval",
		],
		product: "effects",
		faqs: [
			{
				question: "What is the difference between knowledge retrieval and model memory?",
				answer:
					"Model memory is what the model absorbed in training, and it cannot be updated without retraining. Knowledge retrieval is looking facts up at answer time. Retrieved facts can be current, and they can be traced to a source.",
			},
			{
				question: "Where do AI systems retrieve knowledge from?",
				answer:
					"It depends on the product. Public assistants retrieve mainly from web search, while company assistants retrieve from internal documents and databases. Some also use structured sources, such as a knowledge graph or product feed.",
			},
		],
	},
	{
		slug: "dynamic-retrieval",
		term: "Dynamic retrieval",
		group: "systems",
		short:
			"Retrieval that is decided question by question: the system judges whether a lookup is needed, and how much, before answering.",
		body: [
			"Not every question needs a search. Asked for a synonym, a model can answer from memory. Asked for today's prices, it has to look. Dynamic retrieval is the mechanism that makes that call for each question.",
			"Google uses the term for a setting in its Gemini developer tools, where a score predicts whether grounding in Google Search would help and a search is run only above a threshold. Consumer AI tools make similar decisions without naming them.",
		],
		why: "Whether a tool searches decides whether your pages can play any part. Questions that set off a search are open to fresh content. Questions answered from memory depend on what the model already learned.",
		how: [
			"Note which of your tracked questions come back with sources and which do not.",
			"For the ones answered from memory, focus on long-term public coverage.",
			"For the ones that search, focus on pages and sources.",
		],
		related: [
			"grounding",
			"rag-retrieval-augmented-generation",
			"web-retrieval",
			"multi-step-retrieval",
			"chatgpt-search",
		],
		product: "method",
		faqs: [
			{
				question: "Why do AI tools not search for every question?",
				answer:
					"Searching takes time and money, and many questions do not need it. A tool decides for each question whether fresh information would improve the answer. Simple or timeless questions are often answered from the model alone.",
			},
			{
				question: "Can I tell whether an answer used retrieval?",
				answer:
					"Usually. Answers built on a search tend to show sources or links, and some tools show the searches they ran. An answer with no sources at all most likely came from what the model learned in its training, with no lookup.",
			},
		],
	},
	{
		slug: "multi-step-retrieval",
		term: "Multi-step retrieval",
		group: "systems",
		short: "Retrieval done in several rounds, where each search is shaped by what the previous one found.",
		body: [
			"Some questions cannot be answered with one lookup. To compare two products on price, the system may need to find each product's pricing page, then a review of both. Multi-step retrieval plans and runs those searches in sequence.",
			"It is typical of research modes and agents. The system reads its first results, notices what is still missing, searches again, and repeats until it has enough. The final answer draws on pages from every round.",
		],
		why: "Later searches are narrower and more specific than the original question. Detailed pages, such as pricing, specifications and documentation, get their chance in those later rounds.",
		how: [
			"Publish the detailed pages a deeper search would look for.",
			"Make each one clear without the rest of your site.",
			"Link them from your main pages so they can be found.",
		],
		related: [
			"query-fan-out",
			"rag-retrieval-augmented-generation",
			"ai-agents",
			"dynamic-retrieval",
			"retrieval-pipeline",
		],
		product: "fanout",
		faqs: [
			{
				question: "How is multi-step retrieval different from query fan-out?",
				answer:
					"Fan-out runs several searches side by side for one question. Multi-step retrieval runs them one after another, each informed by the last. Many systems do both: a round of parallel searches, then further rounds as needed.",
			},
			{
				question: "When do AI tools use multi-step retrieval?",
				answer:
					"They use it for complex questions that need facts from several places. Research and deep-research modes rely on it heavily. A simple factual question is usually settled with a single round of searching, or with none.",
			},
		],
	},
	{
		slug: "retrieval-layer",
		term: "Retrieval layer",
		article: "a",
		group: "systems",
		short:
			"The part of an AI system that finds and supplies outside information to the model, separate from the model itself.",
		body: [
			"An answer engine has layers. The model writes. The retrieval layer, underneath it, searches an index, picks passages and hands them over. The two are built and tuned separately.",
			"The retrieval layer is often a search engine. Gemini relies on Google Search and Copilot on Bing, and other assistants use search providers of their own choosing. Which index sits in that layer decides which pages can be found.",
		],
		why: "Your content reaches a model only through its retrieval layer. If that layer runs on a search index where your site is weak or missing, the model never sees your pages.",
		how: [
			"Find out which search index each AI tool relies on, where that is public.",
			"Check your presence in those indexes, Bing included.",
			"Submit sitemaps, and fix crawl errors in each.",
		],
		related: [
			"retrieval-pipeline",
			"rag-retrieval-augmented-generation",
			"web-retrieval",
			"information-retrieval",
			"bing-webmaster-tools",
		],
		product: "effects",
		faqs: [
			{
				question: "What does the retrieval layer do?",
				answer:
					"It takes the question, finds relevant content in an index and passes selected passages to the model. The model then writes the answer from them. Without this layer, the model could rely only on what it learned in training.",
			},
			{
				question: "Do all AI tools use the same retrieval layer?",
				answer:
					"No. Each uses its own. Google's AI features use Google Search, and Microsoft Copilot uses Bing. Other assistants work with different search providers, which is one reason they cite different pages for one question.",
			},
		],
	},
	{
		slug: "retrieval-pipeline",
		term: "Retrieval pipeline",
		article: "a",
		group: "systems",
		short:
			"The chain of steps that takes a question, finds candidate content, narrows it down and hands the best passages to an AI model.",
		body: [
			"A retrieval pipeline runs in stages. The question is rewritten into searches. The searches return candidates. The candidates are filtered and reranked. The top passages are trimmed to fit and placed in front of the model.",
			"Content can be lost at any stage. A page may not be indexed, may not match the rewritten search, may rank too low to be read, or may be cut when passages are selected. Each stage has its own reason for dropping it.",
		],
		why: "Thinking in stages turns a vague problem into a specific one. When a page is not cited, the useful question is where in the pipeline it fell out.",
		how: [
			"Check indexing first, then whether the page matches the searches AI tools run.",
			"Check where it ranks for those searches.",
			"Then check whether the page has a passage that directly answers the question.",
		],
		related: [
			"retrieval-layer",
			"rag-retrieval-augmented-generation",
			"query-fan-out",
			"content-retrieval",
			"hybrid-search",
		],
		product: "fanout",
		faqs: [
			{
				question: "What are the stages of a retrieval pipeline?",
				answer:
					"A typical pipeline rewrites the question into searches, fetches candidate pages, reranks them and extracts the best passages. Those passages go to the model with the question. The details differ from one AI tool to another.",
			},
			{
				question: "Where do pages usually drop out of the pipeline?",
				answer:
					"It varies. Some pages are never indexed, or are blocked to the crawler, and others are indexed but do not match the searches that are run. Many are retrieved but lose out at the final step, where only a few passages are kept.",
			},
		],
	},
	{
		slug: "web-retrieval",
		term: "Web retrieval",
		group: "systems",
		short:
			"An AI tool fetching live pages from the web while it answers, instead of relying only on what it learned in training.",
		body: [
			"Web retrieval is what turns a language model into a search tool. Faced with a question, the tool runs web searches, opens some of the results and reads them, then writes its answer from what it found.",
			"Two kinds of fetch are involved. Some pages come from an index built earlier by a crawler. Others are fetched on the spot, when the tool or the user asks for a specific address. Sites can allow or block each kind separately.",
		],
		why: "Web retrieval is the fast lane into AI answers. A page published today can be read and cited soon after, with no need to wait for the next model to be trained.",
		how: [
			"Allow the search and user-request crawlers of the AI tools you want to appear in.",
			"Serve the main content as HTML, without requiring scripts.",
			"Keep pages fast and free of barriers such as interstitials.",
		],
		related: ["rag-retrieval-augmented-generation", "ai-crawlers", "grounding", "retrieval-layer", "chatgpt-search"],
		product: "traffic",
		faqs: [
			{
				question: "How does web retrieval change AI answers?",
				answer:
					"It lets answers include current facts and cite their sources. A model limited to its training cannot know about recent changes. With retrieval, a page published this week can shape an answer that is given today.",
			},
			{
				question: "Can I stop AI tools retrieving my pages?",
				answer:
					"Yes. The major AI companies publish the names of their crawlers. You can block any of them in robots.txt. Blocking the search and user-request crawlers also removes your pages as sources, so choose with care.",
			},
		],
		seeAlso: [{ label: "Robots.txt and AI crawlers", href: "/blog/robots-txt-ai-crawlers" }],
	},
	{
		slug: "rag-retrieval-augmented-generation",
		term: "Retrieval-augmented generation",
		aka: ["RAG"],
		group: "systems",
		short: "When AI looks up pages while it answers, then writes from what it found.",
		body: [
			"RAG is why a model can answer questions about events after its training cutoff, and why fresh, well-structured content can show up in answers quickly. The engine retrieves sources, then generates a response grounded in them.",
			"It is also why AEO works at all. If you are among the documents retrieved for a query, you can influence the answer, even though you never see the index.",
		],
		why: "RAG is the opening that makes AI answers something you can influence. The model's training is out of reach, but the documents it retrieves can be yours.",
		how: [
			"Make sure the pages you want retrieved can be crawled and indexed.",
			"Give each page a clear passage that answers its question.",
			"Track which sources are cited, to see what retrieval is choosing.",
		],
		related: ["grounding", "ai-citations", "semantic-search", "web-retrieval", "retrieval-pipeline"],
		product: "citations",
		faqs: [
			{
				question: "What does RAG stand for?",
				answer:
					"RAG stands for retrieval-augmented generation. The system first retrieves documents related to a question, then generates an answer using them. The name comes from a research paper published in 2020 by a team at Facebook AI.",
			},
			{
				question: "Why does RAG matter for AI visibility?",
				answer:
					"It means answers are built from documents that can change. A model's training is fixed, but what it retrieves is not. If your page is among the documents fetched for a question, it can shape the answer and be cited.",
			},
		],
		seeAlso: [
			{ label: "How long it takes to get cited by AI", href: "/blog/how-long-to-get-cited-by-ai" },
			{ label: "How agentic AI search reads your pages", href: "/blog/do-llms-txt-files-matter-for-aeo" },
		],
	},
	{
		slug: "grounding",
		term: "Grounding",
		group: "systems",
		short: "Basing an AI answer on specific sources, so you can check where each claim came from.",
		body: [
			"A grounded answer is one backed by retrieved documents rather than the model's memory alone. Grounding is what makes citations possible and reduces, though does not eliminate, made-up details.",
			"Grounding is where brands have influence. A clear, trustworthy page on your topic gives the model something to ground an answer in.",
		],
		why: "A grounded answer can be traced and corrected. If the claim about you came from a page, you can find the page. An ungrounded claim came from the model's memory, which is far harder to change.",
		how: [
			"Check which answers about your brand are grounded in sources.",
			"For grounded errors, fix the source page or ask its owner to.",
			"Give AI tools accurate pages of your own to ground on.",
		],
		related: [
			"rag-retrieval-augmented-generation",
			"ai-citations",
			"hallucination",
			"source-attribution",
			"web-retrieval",
		],
		product: "citations",
		faqs: [
			{
				question: "What does grounding mean in AI?",
				answer:
					"It means tying an answer to specific source material. The model is given documents and asked to answer from them, often with citations. A grounded answer can be checked against its sources, and an ungrounded one cannot.",
			},
			{
				question: "Does grounding stop hallucinations?",
				answer:
					"It reduces them but does not remove them. A model can still misread a source, combine two sources wrongly or add a detail of its own. Checking the cited page yourself remains the only way to be sure of a claim.",
			},
		],
		seeAlso: [
			{ label: "Can you trust AI citations?", href: "/blog/can-you-trust-ai-citations" },
			{ label: "How to earn AI citations", href: "/blog/ai-citations" },
		],
	},
	{
		slug: "hallucination",
		term: "Hallucination",
		article: "a",
		group: "systems",
		short: "When AI states something false or made up as if it were a fact.",
		body: [
			"Hallucinations happen because models predict plausible text, not verified truth. Applied to your brand, that can mean a wrong price, a feature you do not offer, or a confident claim with no basis.",
			"Grounding and good source material reduce the risk. Monitoring matters too, since the only way to catch a hallucination about your brand is to look for it.",
		],
		why: "A hallucination about your brand reaches buyers with the same confident tone as a true statement. A wrong price or an invented limitation can lose a sale without anyone telling you.",
		how: [
			"Read what AI tools say about your brand regularly, not only whether they mention it.",
			"Publish the correct facts plainly where AI tools can find them.",
			"Where a wrong claim has a source, get the source corrected.",
		],
		related: ["grounding", "ai-brand-sentiment", "ai-reputation", "response-quality", "source-attribution"],
		product: "mentions",
		faqs: [
			{
				question: "Why do AI models hallucinate?",
				answer:
					"A language model produces text that is likely, not text that is verified. When it lacks the facts, it can fill the gap with something plausible. Grounding answers in retrieved sources lowers the risk but does not end it.",
			},
			{
				question: "What should I do about a hallucination about my brand?",
				answer:
					"First find out where it comes from. If a source is cited, correct it or ask its owner to, and if there is none, publish the right fact clearly on your own site. Most AI tools also let users report a wrong answer.",
			},
		],
		seeAlso: [
			{ label: "Do AI engines fact-check what they read?", href: "/blog/ai-search-fact-checking" },
			{ label: "Full AEO guide", href: "/answer-engine-optimization" },
		],
	},
	{
		slug: "model-alignment",
		term: "Model alignment",
		group: "systems",
		short:
			"Making an AI model behave in line with what its makers and users intend, including being helpful, honest and safe.",
		body: [
			"Alignment is the work of getting a model to do what people actually want. That covers following instructions, telling the truth, refusing harmful requests and not favoring one party unfairly.",
			"It is done through training methods, written guidelines and testing. Each AI company sets its own policies, which is one reason assistants differ in how readily they recommend products, give opinions or decline to answer.",
		],
		why: "Alignment choices shape commercial answers. A model tuned to be cautious may hedge its recommendations, list several options evenly or avoid claims it cannot support. That affects how any brand is presented.",
		how: [
			"Notice how each AI tool handles recommendation questions in your category.",
			"Give models facts that can be verified, which cautious systems prefer to repeat.",
			"Avoid exaggerated claims on your pages, since they are less likely to be passed on.",
		],
		related: ["human-feedback", "large-language-models-llms", "hallucination", "response-quality", "foundation-models"],
		product: "effects",
		faqs: [
			{
				question: "What is model alignment in simple terms?",
				answer:
					"It is the effort to make an AI system act as intended. An aligned model follows its instructions, stays truthful and avoids causing harm. Companies work toward this through training, written rules and extensive testing.",
			},
			{
				question: "Does alignment affect which brands AI recommends?",
				answer:
					"Indirectly. Models are trained to be balanced and accurate, so they tend to favor claims that sources support, and a model may decline to pick a single winner. Well-evidenced facts about your brand suit that behavior.",
			},
		],
	},
	{
		slug: "natural-language-processing",
		term: "Natural language processing",
		aka: ["NLP"],
		group: "systems",
		short: "The branch of computing that deals with getting machines to read, understand and produce human language.",
		body: [
			"Natural language processing, or NLP, covers every task where a computer handles text or speech: translation, search, summarizing, sentiment analysis, recognizing names and answering questions.",
			"For decades these were separate techniques. Large language models now perform most of them with one system, but the tasks themselves remain. Measuring AI visibility uses several: finding brand names in answers, judging tone and classifying what a question is about.",
		],
		why: "The numbers in an AI visibility report are produced by NLP. Whether a mention is detected, or a tone is judged correctly, depends on how well those tasks are done.",
		how: [
			"Ask how a tool detects brands and scores sentiment.",
			"Spot-check its judgments against your own reading of some answers.",
			"Write your own content in clear language that machines parse easily.",
		],
		related: [
			"entity-recognition",
			"large-language-models-llms",
			"semantic-search",
			"named-entities",
			"topic-modeling",
		],
		product: "mentions",
		faqs: [
			{
				question: "What is NLP used for?",
				answer:
					"It is used wherever software works with language. Search engines, translation tools, voice assistants, spam filters and chatbots all depend on it. In marketing it is behind sentiment analysis and the detection of brand mentions.",
			},
			{
				question: "Are large language models part of NLP?",
				answer:
					"Yes. They are the latest and most capable approach to it. Older NLP used a separate method for each task. A large language model handles many of them at once, which is why it has become the center of the field.",
			},
		],
	},
	{
		slug: "zero-shot-learning",
		term: "Zero-shot learning",
		group: "systems",
		short: "An AI model doing a task it was given no examples of, working only from a description of what is wanted.",
		body: [
			"Zero-shot means no examples. Asked to sort reviews into positive and negative, a large language model can do it from the instruction alone, because its training taught it the concepts involved.",
			"Few-shot is the nearby term, where a handful of examples are included in the prompt. Both rely on the breadth of what the model already learned, in contrast to training a new model for each task.",
		],
		why: "Zero-shot ability is why an assistant can answer about products and categories nobody prepared it for. It reasons from general knowledge and whatever it retrieves, so clear descriptions of what you offer are what it works from.",
		how: [
			"Describe what your product is and does in plain, complete sentences.",
			"State the category you belong to, so a model can place you.",
			"Do not rely on a reader already knowing your brand.",
		],
		related: ["large-language-models-llms", "prompt-engineering", "fine-tunning", "foundation-models"],
		product: "effects",
		faqs: [
			{
				question: "What is the difference between zero-shot and few-shot?",
				answer:
					"In zero-shot, the model gets only an instruction. In few-shot, it also gets a few worked examples to follow. Few-shot often improves accuracy on unusual tasks, while zero-shot is simpler and usually good enough.",
			},
			{
				question: "Why does zero-shot learning matter for brands?",
				answer:
					"It means a model can discuss a product it was never specifically trained on. It works from the description it finds, plus general knowledge of the category. A clear description of your product gives it accurate material.",
			},
		],
	},
	{
		slug: "multimodal-ai",
		term: "Multimodal AI",
		group: "systems",
		short: "AI that can work with more than one kind of input or output, such as text, images, audio and video.",
		body: [
			"Early language models handled text only. Multimodal models can also look at a photo, listen to speech, read a chart or watch a video, and can answer in more than one form.",
			"This widens what counts as searchable content. A person can photograph a product and ask what it is, or ask a question aloud. Images and videos on your site can be read for meaning, not just for their captions.",
		],
		why: "Buyers can now search with a camera or their voice. Product images, diagrams and videos become sources an AI tool can draw on, so they need to be clear and properly described.",
		how: [
			"Use clear product images, and give them accurate alt text.",
			"Add transcripts and descriptions to videos.",
			"Keep key facts in text as well, since text is still what tools read most reliably.",
		],
		related: ["large-language-models-llms", "foundation-models", "ai-search", "structured-data"],
		product: "effects",
		faqs: [
			{
				question: "What is an example of multimodal AI?",
				answer:
					"An assistant that can read a photo is one. You can show it a picture of a plant and ask what it is, or upload a chart and ask for a summary. ChatGPT, Gemini and Claude all accept images as well as written text.",
			},
			{
				question: "How does multimodal AI affect content?",
				answer:
					"It makes images, audio and video readable by machines. A clear product photo or a video with a transcript can inform an answer. Text remains the most dependable format, so important facts should still be written out.",
			},
		],
	},
	{
		slug: "human-feedback",
		term: "Human feedback",
		group: "systems",
		short: "Ratings, corrections and preferences from people, used to train or adjust an AI model.",
		body: [
			"Models learn partly from people judging their output. In one widely used method, reinforcement learning from human feedback, reviewers compare answers and the model is trained toward the ones they prefer.",
			"Feedback also arrives from ordinary use. The thumbs-up and thumbs-down buttons in assistants, and the answers people regenerate or correct, give AI companies signals about what is working. How each company uses them is set out in its own policies.",
		],
		why: "Human feedback teaches models what a good answer looks like: accurate, clear and useful. Content that helps a model give that kind of answer fits the direction models are trained in.",
		how: [
			"Report wrong answers about your brand with the feedback tools assistants provide.",
			"Describe the error plainly, and say what the correct fact is.",
			"Do not expect a quick change: feedback shapes models gradually.",
		],
		related: ["model-alignment", "response-quality", "fine-tunning", "large-language-models-llms", "hallucination"],
		product: "effects",
		faqs: [
			{
				question: "What is reinforcement learning from human feedback?",
				answer:
					"It is a training method in which people rate or rank a model's answers. Those judgments are used to steer the model toward responses people prefer. It is one of the main ways assistants are made helpful and safe.",
			},
			{
				question: "Does reporting a wrong answer fix it?",
				answer:
					"Not at once. A report is a signal to the company, not an edit to the model, though it may influence later training or checks. Correcting the source of the error on the web is usually the faster route to a better answer.",
			},
		],
	},
	{
		slug: "topic-modeling",
		term: "Topic modeling",
		group: "systems",
		short: "A statistical way of finding the themes that run through a large collection of texts.",
		body: [
			"Topic modeling reads many documents and groups words that tend to appear together. Each group is a topic, and each document is described as a mix of topics. Nobody has to label the documents first.",
			"It is used to make sense of large amounts of text: sorting support tickets, summarizing survey answers or mapping what a set of pages is about. Marketers also use the phrase more loosely for planning which subjects a site should cover.",
		],
		why: "Applied to AI answers or to tracked questions, topic modeling shows which themes your brand appears under and which it is missing from, without reading every answer by hand.",
		how: [
			"Group your tracked questions into topics.",
			"Compare your visibility topic by topic.",
			"Use the weakest topics to decide what to write next.",
		],
		related: ["topic-clusters", "natural-language-processing", "topic-authority", "prompt-analytics"],
		product: "suggestions",
		faqs: [
			{
				question: "What is topic modeling used for?",
				answer:
					"It is used to discover themes in large sets of text without reading each one. Typical uses are analyzing customer feedback, organizing documents and exploring research literature. It shows what a collection is about.",
			},
			{
				question: "Is topic modeling the same as topic clustering?",
				answer:
					"Not quite. Topic modeling is a statistical technique that finds themes in existing text, while a topic cluster is a way of organizing the pages you publish around one subject. The first analyzes, and the second plans.",
			},
		],
	},
	{
		slug: "mcp-server",
		term: "MCP server",
		article: "an",
		aka: ["Model Context Protocol server"],
		group: "systems",
		short: "A program that gives AI assistants access to a tool or a data source through the Model Context Protocol.",
		body: [
			"The Model Context Protocol, or MCP, is an open standard that Anthropic introduced in November 2024. It defines one way for AI assistants to connect to outside systems, so a connection built once works in any assistant that supports the protocol.",
			"An MCP server is the piece on the tool's side. It tells the assistant what it can do, such as look up a record or run a report, and carries out those requests. With one connected, you can ask an assistant about your own data in plain words.",
		],
		why: "MCP lets the assistant your team already uses read your visibility data directly. Questions get answered in the place people are already working, without opening another dashboard.",
		how: [
			"Check which of your tools offer an MCP server.",
			"Connect them to your assistant, and review what access each one grants.",
			"Start with read-only questions before allowing any actions.",
		],
		related: ["ai-agents", "agent-chat", "ai-workflows", "openai"],
		product: {
			text: "CiteRank.com has an MCP server and an API, so the AI assistant you already use can read your visibility numbers and answer in plain words.",
			href: "/integration/mcp-server",
			label: "MCP server and API",
		},
		faqs: [
			{
				question: "What does an MCP server do?",
				answer:
					"It connects an AI assistant to an outside tool or data source. The server lists the actions it offers, and the assistant calls them when a question needs them. You can then ask about your own data in ordinary language.",
			},
			{
				question: "Who created the Model Context Protocol?",
				answer:
					"Anthropic released it as an open standard in November 2024. Other AI companies and many software vendors have since added support. An MCP server built for one assistant can therefore work with others that follow the standard.",
			},
		],
	},
];
