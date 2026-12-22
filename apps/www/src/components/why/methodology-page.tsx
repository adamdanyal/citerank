import {
	BarChart3,
	Bot,
	CalendarDays,
	Clock,
	Code,
	FileText,
	Globe,
	Link2,
	Repeat,
	Search,
	ShieldCheck,
	ShoppingCart,
	Smile,
	Users,
} from "lucide-react";
import { CARD_LIFT, MONO } from "@/components/citerank/v2/kit";
import { PageShell } from "@/components/citerank/v2/shell";
import { ACTION_WHITE, CheckList, ClosingBand, PlatformUsersStrip } from "@/components/site-page-kit";
import { allTools, ENTRY_PLAN, STARTER_PLAN, TOP_PLAN, toolsOnSale } from "@/data/product";
import type { FaqItem } from "@/lib/faqs";
import {
	CARD_TEXT,
	CLOSING_FROM,
	DetailShot,
	FactTable,
	Head,
	Hero,
	type IconCard,
	IconCards,
	MorePages,
	NOTE_LINK,
	Note,
	OfferPanel,
	Questions,
	Section,
	Split,
	StepStrip,
	ToolName,
} from "./parts";

const LITE = ENTRY_PLAN.name;
const STARTER = STARTER_PLAN.name;
const GROWTH = TOP_PLAN.name;
const RUNNING = toolsOnSale();
const SOON = allTools().filter((tool) => tool.soon);

const STEPS = [
	{
		title: "Questions",
		text: "The questions your buyers ask. Leave your brand name out, so the score shows how AI finds you by itself.",
	},
	{ title: "Ask", text: `Each question, once a day or every 7 days on ${LITE}, on every AI tool in your plan.` },
	{ title: "Keep", text: "The full answer, with the pages it cites and the date." },
	{ title: "Read", text: "Each answer is checked for your brand, your domain and your competitors." },
	{ title: "Score", text: "Mentions, citations and position, counted over every answer in your dates." },
	{ title: "Store", text: "Every day's answers stay, so a change is compared with what came before." },
	{ title: "Use", text: "The screens, reports, ranked actions and Chat all read these figures." },
];

/* How each AI tool is asked, and one thing worth knowing about it. */
const HOW_ASKED: Record<string, [string, string]> = {
	chatgpt: ["Asked with web search on.", "It shares a sample of the web searches it ran."],
	gemini: ["Asked in Gemini, Google's assistant.", "It is part of every plan."],
	"google-ai-overviews": [
		"Your question is run as a Google search, and the AI Overview at the top is read.",
		"Google shows no AI Overview for some searches.",
	],
	"google-ai-mode": [
		"Asked in Google's AI Mode.",
		"It is tracked apart from AI Overviews, because the two give different answers.",
	],
	"bing-ai-mode": [
		"Your question is run on Bing, and the Copilot answer is read.",
		"This is the answer Microsoft's Copilot gives on Bing.",
	],
	"meta-ai": [
		"Asked on Meta AI's own website, as a signed-out visitor sees it.",
		"It gives no answer to some product questions.",
	],
	naver: ["Asked on Naver, and its AI answer is read.", "Naver is the search service most people use in South Korea."],
	wenxin: ["Asked in Wenxin, Baidu's ERNIE assistant.", "It is used mostly in China, and it has no country setting."],
};

const FORMULAS = [
	{
		name: "Visibility score",
		formula: "100 × (0.6 × mention rate + 0.25 × citation rate + 0.15 × position)",
		text: "Mentions count most, then citations, then how early you are named. While few answers name you, position counts for less.",
	},
	{
		name: "Position",
		formula: "1st = 1, 2nd = ½, 3rd = ⅓, averaged",
		text: "Averaged over the answers that name you, so being named first lifts it most.",
	},
	{
		name: "Share of voice",
		formula: "your mentions ÷ all tracked brands' mentions",
		text: "Your part of all the mentions of the brands you track.",
	},
	{
		name: "Coverage",
		formula: "questions naming you ÷ answered questions",
		text: "How many of your questions name you at least once.",
	},
	{
		name: "Net sentiment",
		formula: "positive share − negative share",
		text: "The tone of the answers that name you, from fully negative to fully positive.",
	},
	{
		name: "Low sample",
		formula: "fewer than 20 answers → “Low sample”",
		text: "A rate resting on so few answers is marked on screen and shows no change.",
	},
];

const RECORD: IconCard[] = [
	{ icon: FileText, title: "The full answer", text: "The text the AI tool gave, kept as it was." },
	{
		icon: Link2,
		title: "The pages it cites",
		text: "Every source that came with the answer, yours and other people's.",
	},
	{
		icon: Search,
		title: "The searches behind it",
		text: "ChatGPT shares a sample of the web searches it ran. Most other AI tools do not.",
	},
	{ icon: Globe, title: "The AI tool and the place", text: "Which AI tool answered, and for which country." },
	{ icon: Smile, title: "The tone", text: "Whether the answer is positive, neutral, mixed or negative about you." },
	{ icon: Clock, title: "The date", text: "The day the question was asked, so two days can be compared." },
];

const RELIABLE: IconCard[] = [
	{
		icon: CalendarDays,
		title: "A full history",
		text: "Past answers are kept, so any two periods can be set side by side.",
	},
	{
		icon: Repeat,
		title: "Like-for-like changes",
		text: "A change compares your dates with the period of the same length before them, over the questions answered in both.",
	},
	{
		icon: BarChart3,
		title: "Findings that repeat",
		text: "A finding seen three nights in a row, or across five questions, counts for more than one seen once.",
	},
	{
		icon: ShieldCheck,
		title: "A second source",
		text: "A finding backed by Google Analytics, Search Console or a site audit is marked as confirmed.",
	},
];

const CONNECT: IconCard[] = [
	{
		icon: Search,
		title: "Google Search Console",
		text: "Google clicks beside AI visits for the same page, and the searches you do not track yet.",
	},
	{ icon: BarChart3, title: "Google Analytics", text: "Visits from AI tools, and what those visitors did next." },
	{
		icon: Code,
		title: "Tracking snippet",
		text: "One line of code that records each visit from an AI tool, page by page. It sets no cookies.",
	},
	{
		icon: Bot,
		title: "AI crawler logs",
		text: `Which AI bots read your pages, from your server or CDN logs, on ${GROWTH}.`,
	},
	{
		icon: ShoppingCart,
		title: "Product catalog",
		text: `A product feed or your store's catalog, for the shopping reports on ${GROWTH}.`,
	},
	{ icon: Users, title: "HubSpot", text: `Contacts, deals and revenue that came from AI answers, on ${GROWTH}.` },
];

const RECORDED = [
	{
		tag: "Named you",
		tone: "bg-good-tint text-good ring-good/30",
		text: "An answer came back and it names your brand.",
	},
	{
		tag: "Left you out",
		tone: "bg-warn-tint text-warn ring-warn/30",
		text: "An answer came back and your brand is not in it.",
	},
	{
		tag: "Not tracked",
		tone: "bg-paper-2 text-zinc-700 ring-zinc-200",
		text: "No answer came back, so nothing counts for or against you.",
	},
];

export function MethodologyView({ title, lede, faqs }: { title: string; lede: string; faqs: FaqItem[] }) {
	return (
		<PageShell>
			<Hero
				title={title}
				lede={lede}
				facts={[
					{ figure: "Once a day", text: `for each question and AI tool, on ${STARTER} and ${GROWTH}` },
					{ figure: String(RUNNING.length), text: "AI tools tracked" },
					{ figure: "0 to 100", text: "visibility score" },
					{ figure: "Formulas", text: "open on every score" },
				]}
			/>

			<Section>
				<Head title="How is CiteRank.com's data made?">
					In seven steps. Each question is asked on the AI tools themselves, and every score, action and report is
					counted from the answers that come back.
				</Head>
				<StepStrip steps={STEPS} />
				<Split
					words={
						<CheckList
							items={[
								{
									lead: "The AI tool itself.",
									text: "Each question goes to the AI tool, not to a guess or a model of it.",
								},
								{ lead: "No accounts to share.", text: "You never connect or hand over your own AI accounts." },
								{
									lead: "Your buyers' words.",
									text: "Questions are asked exactly as written, so write them the way buyers ask.",
								},
								{ lead: "Gaps are marked.", text: "A day with no answer counts as not tracked, never as not named." },
								{
									lead: "Your own data joins in.",
									text: "Search Console and Google Analytics sit beside the answers when you act and report.",
								},
							]}
						/>
					}
					picture={
						<DetailShot name="mentions" alt="Mentions and sentiment over time, counted from the stored answers" />
					}
				/>
			</Section>

			<Section>
				<Head title="How does CiteRank.com collect every answer?">
					We ask your questions on each AI tool every day, or every 7 days on {LITE}. You do not sign in anywhere, add
					keys or install anything.
				</Head>
				<FactTable
					rows={[
						...RUNNING.flatMap((tool) => {
							const row = HOW_ASKED[tool.id];
							return row
								? [
										{
											key: tool.id,
											term: <ToolName tool={tool} />,
											detail: (
												<>
													{row[0]} <span className="text-zinc-600">{row[1]}</span>
												</>
											),
										},
									]
								: [];
						}),
						{
							key: "soon",
							term: "Not running yet",
							detail: (
								<span className="flex flex-wrap gap-x-5 gap-y-2">
									{SOON.map((tool) => (
										<ToolName key={tool.id} tool={tool} />
									))}
								</span>
							),
						},
					]}
				/>
				<Note>
					A question tracked in more than one country is asked in each of them. Tracking in more than one country is
					part of {GROWTH}.
				</Note>
			</Section>

			<Section>
				<Head title="How often does CiteRank.com ask each question?">
					Once a day on {STARTER} and {GROWTH}, and every 7 days on {LITE}, on every AI tool and in every country you
					track. Need a fresh read sooner? On {STARTER} and {GROWTH}, start a run yourself.
				</Head>
				<FactTable
					rows={[
						{
							key: "daily",
							term: "Daily run",
							detail: `Every question is asked once a day on each AI tool in your plan, or every 7 days on ${LITE}.`,
						},
						{ key: "unit", term: "One AI answer", detail: "1 question × 1 country × 1 AI tool × 1 day" },
						{
							key: "own",
							term: "Runs you start",
							detail: `${STARTER_PLAN.onDemandRunsPerDay} a day on ${STARTER} and ${TOP_PLAN.onDemandRunsPerDay} on ${GROWTH}.`,
						},
						{
							key: "new-question",
							term: "A new question",
							detail: "Its first answers come with the next daily run, or sooner when you start a run.",
						},
						{
							key: "new-brand",
							term: "A new brand",
							detail: "The first run starts when set-up ends, and takes from a few minutes to one or two hours.",
						},
					]}
				/>
			</Section>

			<Section id="formulas">
				<Head title="How is each score worked out?">
					By fixed formulas, so the same answers always give the same score. Every answer counts, including the ones
					that leave you out.
				</Head>
				<ul className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{FORMULAS.map((item) => (
						<li key={item.name} className={`${CARD_LIFT} min-w-0 p-6`}>
							<h3 className="text-[0.8125rem] leading-5 font-medium text-zinc-600">{item.name}</h3>
							<p className={`${MONO} mt-3 rounded-lg bg-paper-2 px-3 py-2.5 text-zinc-800 ring-1 ring-zinc-200`}>
								{item.formula}
							</p>
							<p className={`${CARD_TEXT} mt-3`}>{item.text}</p>
						</li>
					))}
				</ul>
				<div className="mt-4 rounded-card bg-paper-2 px-6 py-5 ring-1 ring-zinc-200">
					<p className="text-[0.9375rem] leading-[1.55] text-zinc-700">
						<strong className="font-semibold text-ink">A worked example.</strong> Say a brand is named in 40% of
						answers, cited in 20% and always named first, with plenty of answers:
					</p>
					<p className={`${MONO} mt-2 text-zinc-800`}>100 × (0.6 × 0.4 + 0.25 × 0.2 + 0.15 × 1) = 44</p>
				</div>
				<OfferPanel
					title="Check the numbers on your own brand"
					text="Every score opens the answers behind it."
					quiet={{ href: "/docs", label: "Read the docs" }}
				/>
			</Section>

			<Section>
				<Head title="Can you see the answer behind every score?">
					Yes. Open any score, question or mention and you reach the answers it came from. Each one keeps the following.
				</Head>
				<IconCards items={RECORD} />
				<Note>
					See it in the product:{" "}
					<a href="/features/prompt-monitoring-volumes" className={NOTE_LINK}>
						Question tracking
					</a>
					{" · "}
					<a href="/features/ai-brand-mentions-sentiment" className={NOTE_LINK}>
						Mentions and tone
					</a>
					{" · "}
					<a href="/features/citations-monitoring" className={NOTE_LINK}>
						Citations
					</a>
				</Note>
			</Section>

			<Section>
				<Split
					words={
						<>
							<Head title="What happens when an answer is missing?">
								That day counts as not tracked for that AI tool. A missing answer never counts as one that left you out.
							</Head>
							<CheckList
								className="mt-7"
								items={[
									{ text: "Google shows no AI Overview for some searches, so that day has no answer to count." },
									{ text: "Meta AI gives no answer to some product questions." },
									{ text: "A rate based on fewer than 20 answers is marked Low sample and shows no change." },
									{
										text: "If tracking missed more than two nights in a week, a result resting on mentions or citations is marked not measurable.",
									},
								]}
							/>
						</>
					}
					picture={
						<div className={`${CARD_LIFT} p-6`}>
							<p className="text-[0.9375rem] leading-[1.4] font-semibold text-ink">How each day is recorded</p>
							<ul className="mt-4">
								{RECORDED.map((row) => (
									<li
										key={row.tag}
										className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-4 border-t border-zinc-200 py-3.5 first:border-t-0"
									>
										<span
											className={`w-fit rounded-full px-2.5 py-0.5 text-[0.8125rem] leading-5 font-medium ring-1 ${row.tone}`}
										>
											{row.tag}
										</span>
										<span className="text-[0.875rem] leading-[1.5] text-zinc-700">{row.text}</span>
									</li>
								))}
							</ul>
						</div>
					}
					className=""
				/>
			</Section>

			<Section>
				<Head title="Why does the data get more reliable every day?">
					Because a trend tells you more than one day. Every day adds an answer for each question and AI tool, and
					changes are compared over equal periods.
				</Head>
				<IconCards items={RELIABLE} columns={4} />
				<Note>
					The results of your work are read against the week before it started and the questions it did not touch.{" "}
					<a href="/why-citerank#results" className={NOTE_LINK}>
						See how results are measured
					</a>
				</Note>
			</Section>

			<Section>
				<Head title="Which of your own data can you connect?">
					Tracking works without any of these. Each one sets AI answers beside your visits, sales and searches.
				</Head>
				<IconCards items={CONNECT} />
			</Section>

			<Section>
				<Head title="How do you get your data out?">
					However your team works: files, reports, an API or an MCP server.
				</Head>
				<FactTable
					rows={[
						{ key: "csv", term: "CSV", detail: "The tables export as CSV, with the filters you have set." },
						{ key: "pdf", term: "PDF reports", detail: "A report downloads as a PDF you can attach to an email." },
						{ key: "api", term: "API", detail: `An API with keys on ${STARTER} and ${GROWTH}.` },
						{
							key: "mcp",
							term: "MCP server",
							detail: `Read your data from Claude, ChatGPT and other AI apps, on ${STARTER} and ${GROWTH}.`,
						},
						{ key: "name", term: "Your own name", detail: `On ${GROWTH}, reports can carry your own name and logo.` },
					]}
				/>
				<div className="mt-6 flex flex-col gap-3 sm:flex-row">
					<a href="/docs" className={ACTION_WHITE}>
						API documentation
					</a>
					<a href="/features/ai-agent-chat" className={ACTION_WHITE}>
						See Chat and MCP
					</a>
				</div>
			</Section>

			<MorePages current="/ai-visibility-methodology" />
			<Questions title="Questions about how we measure" items={faqs} />
			<PlatformUsersStrip />
			<ClosingBand from={CLOSING_FROM} />
		</PageShell>
	);
}
