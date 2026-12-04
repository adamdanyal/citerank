import type { ReactNode } from "react";
import { ExampleTag } from "@/components/home/ui";
import type { FeatureGraphicKey } from "@/data/features";

/*
 * The product's screens as HTML, one per feature, filled with a made-up brand.
 * Each is a list of plain blocks, so a screen is described rather than drawn.
 */
const BRAND = "Quaildesk";
const RIVALS = ["Queueloft", "Northqueue", "Brookdesk"] as const;

type Block =
	| { kind: "tiles"; items: { label: string; value: string; change?: string }[] }
	| { kind: "bars"; heading: string; rows: { label: string; display: string; share: number; own?: boolean }[] }
	| { kind: "rows"; heading?: string; columns: string[]; rows: string[][] }
	| { kind: "list"; heading: string; rows: { title: string; meta?: string; tag?: string }[] }
	| { kind: "chat"; question: string; answer: string[]; rows?: { label: string; value: string }[] }
	| { kind: "score"; value: string; label: string; parts: { label: string; value: string }[] }
	| { kind: "text"; heading: string; lines: string[]; tag?: string };

interface MockSpec {
	title: string;
	tabs?: string[];
	blocks: (Block | [Block, Block])[];
}

const PAD = "bg-white px-4 py-5 sm:px-6";
const HEAD = "text-[13px] font-medium text-zinc-500";
const TAG = "shrink-0 rounded-md bg-paper-2 px-2 py-0.5 text-[12px] font-medium text-zinc-700 ring-1 ring-zinc-200";
const TILE_COLUMNS: Record<number, string> = { 2: "", 3: "@2xl:grid-cols-3", 4: "@2xl:grid-cols-4" };

/* The sample brand stands out wherever an answer names it, as it does in the product. */
function Named({ text }: { text: string }): ReactNode {
	const at = text.indexOf(BRAND);
	if (at === -1) return text;
	return (
		<>
			{text.slice(0, at)}
			<strong className="font-semibold text-ink">{BRAND}</strong>
			<Named text={text.slice(at + BRAND.length)} />
		</>
	);
}

/* A block's own content names it, so a screen's blocks need no numbering. */
function blockKey(block: Block): string {
	switch (block.kind) {
		case "tiles":
			return `tiles:${block.items[0]?.label}`;
		case "rows":
			return `rows:${block.columns.join()}`;
		case "chat":
			return "chat";
		case "score":
			return `score:${block.label}`;
		default:
			return `${block.kind}:${block.heading}`;
	}
}

function BlockView({ block }: { block: Block }): ReactNode {
	switch (block.kind) {
		case "tiles":
			return (
				<dl className={`grid grid-cols-2 gap-px bg-zinc-200 ${TILE_COLUMNS[block.items.length] ?? ""}`}>
					{block.items.map((tile) => (
						<div key={tile.label} className="bg-white px-4 py-4 sm:px-6">
							<dt className="text-[13px] text-zinc-500">{tile.label}</dt>
							<dd className="mt-1 flex flex-wrap items-baseline gap-x-2">
								<span className="text-2xl font-semibold tracking-[-0.03em] text-ink tabular-nums">{tile.value}</span>
								{tile.change ? (
									<span className="text-[13px] font-medium text-emerald-700 tabular-nums">{tile.change}</span>
								) : null}
							</dd>
						</div>
					))}
				</dl>
			);
		case "bars":
			return (
				<div className={PAD}>
					<p className={HEAD}>{block.heading}</p>
					<ol className="mt-3 space-y-3">
						{block.rows.map((row) => (
							<li key={row.label} className="text-sm">
								<div className="flex items-baseline justify-between gap-3">
									<span className={row.own ? "font-semibold text-ink" : "text-zinc-700"}>{row.label}</span>
									<span className="text-zinc-500 tabular-nums">{row.display}</span>
								</div>
								<div className="mt-1.5 h-1.5 rounded-full bg-zinc-100">
									<div
										className={`h-full rounded-full ${row.own ? "bg-rust" : "bg-zinc-300"}`}
										style={{ width: `${Math.round(row.share * 100)}%` }}
									/>
								</div>
							</li>
						))}
					</ol>
				</div>
			);
		case "rows": {
			/* On a narrow screen the first two columns stay and the rest step aside, so the table never scrolls. */
			const shown = (index: number) => (index > 1 ? "hidden @lg:table-cell" : "");
			return (
				<div className={PAD}>
					{block.heading ? <p className={`${HEAD} mb-3`}>{block.heading}</p> : null}
					<table className="w-full border-collapse text-left text-[13px]">
						<thead>
							<tr className="text-zinc-500">
								{block.columns.map((column, index) => (
									<th
										key={column}
										scope="col"
										className={`pb-2 font-medium ${index === 0 ? "pr-3" : "pl-3 text-right whitespace-nowrap"} ${shown(index)}`}
									>
										{column}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{block.rows.map((row) => (
								<tr key={row[0]} className="border-t border-zinc-100 align-top">
									{row.map((cell, index) =>
										index === 0 ? (
											<th
												key={block.columns[index]}
												scope="row"
												className="py-2.5 pr-3 font-medium text-pretty text-ink"
											>
												{cell}
											</th>
										) : (
											<td
												key={block.columns[index]}
												className={`py-2.5 pl-3 text-right whitespace-nowrap text-zinc-600 tabular-nums ${shown(index)}`}
											>
												{cell}
											</td>
										),
									)}
								</tr>
							))}
						</tbody>
					</table>
				</div>
			);
		}
		case "list":
			return (
				<div className={PAD}>
					<p className={HEAD}>{block.heading}</p>
					<ul className="mt-2 divide-y divide-zinc-100">
						{block.rows.map((row) => (
							<li key={row.title} className="flex items-start justify-between gap-3 py-2.5">
								<span className="min-w-0">
									<span className="block text-sm font-medium text-pretty text-ink">{row.title}</span>
									{row.meta ? <span className="mt-0.5 block text-[13px] text-zinc-500">{row.meta}</span> : null}
								</span>
								{row.tag ? <span className={TAG}>{row.tag}</span> : null}
							</li>
						))}
					</ul>
				</div>
			);
		case "chat":
			return (
				<div className={PAD}>
					<p className="ml-auto w-fit max-w-[88%] rounded-2xl bg-paper-2 px-4 py-2.5 text-sm text-pretty text-ink">
						{block.question}
					</p>
					<div className="mt-4 space-y-2 text-sm/6 text-pretty text-zinc-700">
						{block.answer.map((line) => (
							<p key={line}>
								<Named text={line} />
							</p>
						))}
					</div>
					{block.rows ? (
						<dl className="mt-3 divide-y divide-zinc-100 rounded-lg ring-1 ring-zinc-200">
							{block.rows.map((row) => (
								<div key={row.label} className="flex items-baseline justify-between gap-3 px-3 py-2 text-[13px]">
									<dt className="text-zinc-700">{row.label}</dt>
									<dd className="text-zinc-500 tabular-nums">{row.value}</dd>
								</div>
							))}
						</dl>
					) : null}
				</div>
			);
		case "score":
			return (
				<div className={PAD}>
					<p className="flex flex-wrap items-baseline gap-x-2">
						<span className="text-4xl font-semibold tracking-[-0.03em] text-ink tabular-nums">{block.value}</span>
						<span className="text-[13px] text-zinc-500">{block.label}</span>
					</p>
					<dl className="mt-4 space-y-2">
						{block.parts.map((part) => (
							<div key={part.label} className="flex items-baseline justify-between gap-3 text-sm">
								<dt className="text-zinc-700">{part.label}</dt>
								<dd className="text-zinc-500 tabular-nums">{part.value}</dd>
							</div>
						))}
					</dl>
				</div>
			);
		case "text":
			return (
				<div className={PAD}>
					<p className={`${HEAD} flex flex-wrap items-center justify-between gap-2`}>
						{block.heading}
						{block.tag ? <span className={TAG}>{block.tag}</span> : null}
					</p>
					<div className="mt-3 space-y-2 text-sm/6 text-pretty text-zinc-700">
						{block.lines.map((line) => (
							<p key={line}>
								<Named text={line} />
							</p>
						))}
					</div>
				</div>
			);
	}
}

function Mock({ spec }: { spec: MockSpec }) {
	return (
		<figure>
			<div className="overflow-hidden rounded-card bg-white shadow-lift ring-1 ring-zinc-200">
				<div aria-hidden="true" className="flex h-8 items-center gap-1.5 border-b border-zinc-200 bg-paper-2 px-3.5">
					<span className="size-2.5 rounded-full bg-zinc-300" />
					<span className="size-2.5 rounded-full bg-zinc-300" />
					<span className="size-2.5 rounded-full bg-zinc-300" />
				</div>
				<div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-zinc-200 px-4 py-3 sm:px-6">
					<p className="text-[15px] font-semibold text-ink">{spec.title}</p>
					{spec.tabs ? (
						<ul className="flex gap-1 text-[13px] font-medium text-zinc-500" aria-hidden="true">
							{spec.tabs.map((tab, index) => (
								<li
									key={tab}
									className={`rounded-md px-2.5 py-1 ${index === 0 ? "bg-paper-2 text-ink" : "hidden @2xl:block"}`}
								>
									{tab}
								</li>
							))}
						</ul>
					) : null}
				</div>
				<div className="divide-y divide-zinc-200">
					{spec.blocks.map((block) =>
						Array.isArray(block) ? (
							<div key={block.map(blockKey).join("|")} className="grid gap-px bg-zinc-200 @2xl:grid-cols-2">
								<BlockView block={block[0]} />
								<BlockView block={block[1]} />
							</div>
						) : (
							<BlockView key={blockKey(block)} block={block} />
						),
					)}
				</div>
			</div>
			<figcaption className="mt-3 flex justify-center">
				<ExampleTag>{BRAND} is a made-up help desk brand.</ExampleTag>
			</figcaption>
		</figure>
	);
}

const LEADERBOARD: Extract<Block, { kind: "bars" }> = {
	kind: "bars",
	heading: "Share of voice",
	rows: [
		{ label: BRAND, display: "20.7%", share: 1, own: true },
		{ label: RIVALS[0], display: "16.3%", share: 0.79 },
		{ label: RIVALS[1], display: "11.8%", share: 0.57 },
		{ label: RIVALS[2], display: "10.9%", share: 0.53 },
	],
};

const SPECS: Record<Exclude<FeatureGraphicKey, "tracker">, MockSpec> = {
	workspace: {
		title: `${BRAND} · Visibility`,
		tabs: ["Overview", "Mentions", "Citations", "Products"],
		blocks: [
			{
				kind: "tiles",
				items: [
					{ label: "Visibility score", value: "61.7", change: "+4.2" },
					{ label: "Mentions", value: "412", change: "+38" },
					{ label: "Citations", value: "96", change: "+11" },
					{ label: "Net sentiment", value: "+72", change: "+3" },
				],
			},
			[
				LEADERBOARD,
				{
					kind: "list",
					heading: "Do these first",
					rows: [
						{ title: "Track the “shared inbox” questions", meta: "2 questions you do not follow yet", tag: "Track" },
						{ title: "Win back the pricing comparison", meta: "Cited last week, not this week", tag: "Recover" },
						{ title: "Fix AI bot access on the docs", meta: "Found by a site audit", tag: "Fix" },
					],
				},
			],
		],
	},
	platforms: {
		title: "By AI platform",
		blocks: [
			{
				kind: "rows",
				columns: ["AI tool", "Visibility", "Change", "Share of voice"],
				rows: [
					["ChatGPT", "68.4", "+5.1", "23.9%"],
					["Gemini", "63.0", "+2.4", "21.2%"],
					["Google AI Overviews", "57.8", "+0.9", "18.6%"],
					["Google AI Mode", "55.1", "−1.3", "17.4%"],
					["Bing AI Mode", "49.6", "+3.0", "15.8%"],
				],
			},
		],
	},
	prompts: {
		title: "Prompts",
		tabs: ["Tracked", "Suggestions", "Topics", "Fan-outs", "Volumes"],
		blocks: [
			{
				kind: "rows",
				columns: ["Prompt", "Visibility", "Mentions", "AI searches a month"],
				rows: [
					["best help desk software for small teams", "74", "31", "2.4k–9.8k"],
					["help desk with live chat and email in one inbox", "58", "22", "540–2k"],
					["how to cut first response time in support", "41", "9", "1k–4k"],
					["shared inbox vs help desk", "12", "3", "320–1.3k"],
				],
			},
		],
	},
	suggestions: {
		title: "Prompt suggestions",
		tabs: ["Suggestions", "Tracked", "Topics"],
		blocks: [
			{
				kind: "list",
				heading: "46 waiting",
				rows: [
					{
						title: "help desk for a five person support team",
						meta: "Live chat · written from your tracking data · 880–3.2k a month",
						tag: "Add",
					},
					{
						title: "quaildesk vs queueloft pricing",
						meta: "Comparisons · Search Console · 1,240 impressions in 28 days",
						tag: "Add",
					},
					{
						title: "how to set up an after-hours auto reply",
						meta: "Automation · a page that already gets AI visits",
						tag: "Add",
					},
				],
			},
		],
	},
	volumes: {
		title: "Prompts · Volumes",
		blocks: [
			{
				kind: "tiles",
				items: [
					{ label: "AI searches a month", value: "18k–64k" },
					{ label: "Prompts analysed", value: "50" },
					{ label: "High confidence", value: "31" },
				],
			},
			{
				kind: "bars",
				heading: "Highest demand",
				rows: [
					{ label: "best help desk software for small teams", display: "2.4k–9.8k", share: 1, own: true },
					{ label: "how to cut first response time in support", display: "1k–4k", share: 0.42 },
					{ label: "help desk with live chat and email in one inbox", display: "540–2k", share: 0.21 },
				],
			},
		],
	},
	"fan-out": {
		title: "Query fan-out",
		tabs: ["High frequency", "By prompt"],
		blocks: [
			{
				kind: "rows",
				heading: "Searches ChatGPT ran behind your prompts",
				columns: ["Search", "Times searched", "Prompts", "Intent"],
				rows: [
					["best help desk software small business 2026", "14", "3", "Best / Top"],
					["quaildesk vs queueloft comparison", "9", "2", "Comparison"],
					["how to reduce first response time", "7", "1", "How-to"],
					["help desk shared inbox pricing", "5", "2", "Comparison"],
				],
			},
		],
	},
	mentions: {
		title: `${BRAND} · Mentions`,
		tabs: ["Summary", "Answers", "Perception"],
		blocks: [
			{
				kind: "tiles",
				items: [
					{ label: "Total mentions", value: "412", change: "+38" },
					{ label: "Mention rate", value: "62%", change: "+4" },
					{ label: "Net sentiment", value: "+72", change: "+3" },
					{ label: "Avg. position", value: "1.5" },
				],
			},
			{
				kind: "text",
				heading: "ChatGPT · best help desk software for small teams",
				tag: "Positive",
				lines: [
					`For a small team, ${BRAND} is a strong pick: one shared inbox for email and chat, and a price that starts low.`,
					`${RIVALS[0]} suits larger teams that need custom routing rules.`,
				],
			},
		],
	},
	citations: {
		title: `${BRAND} · Citations`,
		tabs: ["Domains", "URLs", "Source types", "Competitor gaps"],
		blocks: [
			{
				kind: "tiles",
				items: [
					{ label: "Citations", value: "96", change: "+11" },
					{ label: "Sites cited", value: "66" },
					{ label: "Your pages cited", value: "14", change: "+2" },
				],
			},
			{
				kind: "rows",
				columns: ["Source", "Times cited", "Type", "Names you"],
				rows: [
					["A help desk buying guide", "23", "Review site", "Yes"],
					["quaildesk.com/pricing", "17", "Your site", "Yes"],
					["A support forum thread", "12", "Community", "No"],
					["A rival's comparison page", "9", "Competitor", "No"],
				],
			},
		],
	},
	traffic: {
		title: "AI traffic analytics",
		tabs: ["Overview", "Pages", "Conversions", "Google Search", "AI bots"],
		blocks: [
			{
				kind: "tiles",
				items: [
					{ label: "AI visits", value: "1,284", change: "+18%" },
					{ label: "Engaged visits", value: "71%" },
					{ label: "Conversions", value: "37", change: "+6" },
				],
			},
			[
				{
					kind: "bars",
					heading: "Visits by AI assistant",
					rows: [
						{ label: "ChatGPT", display: "61%", share: 1, own: true },
						{ label: "Gemini", display: "17%", share: 0.28 },
						{ label: "Bing", display: "12%", share: 0.2 },
						{ label: "Other assistants", display: "10%", share: 0.16 },
					],
				},
				{
					kind: "rows",
					heading: "Top landing pages",
					columns: ["Page", "AI visits"],
					rows: [
						["/pricing", "402"],
						["/compare/queueloft", "268"],
						["/guides/first-response-time", "151"],
					],
				},
			],
		],
	},
	shopping: {
		title: `${BRAND} · Products`,
		tabs: ["Shelf", "Categories", "Products", "Readiness", "Competitors"],
		blocks: [
			{
				kind: "tiles",
				items: [
					{ label: "Shelf share", value: "18%", change: "+3" },
					{ label: "Products on the shelf", value: "12" },
					{ label: "Shopping questions", value: "24" },
				],
			},
			{
				kind: "rows",
				columns: ["Shopping question", "Your products shown", "Top rival"],
				rows: [
					["best headset for support agents", "2 of 8", RIVALS[0]],
					["noise cancelling headset under $100", "1 of 8", RIVALS[1]],
					["call centre starter kit", "0 of 6", RIVALS[0]],
				],
			},
		],
	},
	actions: {
		title: "Action Center",
		tabs: ["Today", "Actions", "Signals", "History", "Agents"],
		blocks: [
			{
				kind: "list",
				heading: "Top actions",
				rows: [
					{
						title: "Win back citations lost on the pricing comparison",
						meta: "Recover · priority 86 · 4 signals",
						tag: "High",
					},
					{
						title: "Capture AI traffic on six pages AI cites but nobody clicks",
						meta: "Growth · priority 74 · 6 signals",
						tag: "High",
					},
					{ title: "Let AI bots read the docs", meta: "Fix · priority 69 · 1 signal", tag: "Medium" },
				],
			},
			{
				kind: "tiles",
				items: [
					{ label: "AI visibility", value: "61.7/100", change: "+4.2" },
					{ label: "Share of voice", value: "20.7%", change: "+0.2" },
					{ label: "Citations", value: "96", change: "+11" },
					{ label: "Positive sentiment", value: "90%", change: "+1" },
				],
			},
		],
	},
	audit: {
		title: "Site audit · quaildesk.com/pricing",
		blocks: [
			[
				{
					kind: "score",
					value: "73",
					label: "out of 100 · 45 of 49 signals checked",
					parts: [
						{ label: "Structure", value: "81" },
						{ label: "Content", value: "70" },
						{ label: "Authority", value: "64" },
						{ label: "E-E-A-T", value: "68" },
						{ label: "Trust", value: "90" },
					],
				},
				{
					kind: "list",
					heading: "AI recommendations",
					rows: [
						{ title: "Open with a direct answer to the question", meta: "Content", tag: "High" },
						{ title: "Add a named author and a review date", meta: "Authority", tag: "Medium" },
						{ title: "Mark up the questions as an FAQ", meta: "Structure", tag: "Medium" },
					],
				},
			],
		],
	},
	competitors: {
		title: "Competitors",
		blocks: [
			[
				{
					kind: "bars",
					heading: "Visibility score",
					rows: [
						{ label: BRAND, display: "61.7", share: 1, own: true },
						{ label: RIVALS[0], display: "57.2", share: 0.93 },
						{ label: RIVALS[1], display: "44.9", share: 0.73 },
						{ label: RIVALS[2], display: "38.1", share: 0.62 },
					],
				},
				{
					kind: "rows",
					heading: `Prompt by prompt · ${RIVALS[0]}`,
					columns: ["Prompt", "You", "Them"],
					rows: [
						["best help desk software for small teams", "74", "61"],
						["help desk with custom routing", "22", "70"],
						["shared inbox vs help desk", "12", "48"],
					],
				},
			],
		],
	},
	opportunities: {
		title: "Content · Opportunities",
		tabs: ["Opportunities", "Plan", "Library", "Editor"],
		blocks: [
			{
				kind: "list",
				heading: "What to write next",
				rows: [
					{
						title: "A comparison of shared inboxes and help desks",
						meta: `5 prompts · 1.6k–6k AI searches a month · ${RIVALS[0]} leads`,
						tag: "Write this",
					},
					{
						title: "A guide to cutting first response time",
						meta: "3 prompts · 1k–4k AI searches a month · no brand leads",
						tag: "Write this",
					},
					{
						title: "A page on data residency and compliance",
						meta: `4 prompts · 540–2k AI searches a month · ${RIVALS[1]} leads`,
						tag: "Write this",
					},
				],
			},
		],
	},
	editor: {
		title: "Content editor",
		tabs: ["Chat", "Instructions", "Sources", "Live page"],
		blocks: [
			[
				{
					kind: "text",
					heading: "Shared inbox vs help desk: which one fits your team",
					tag: "Needs you",
					lines: [
						"A shared inbox is one mailbox the whole team reads. A help desk adds ticket owners, statuses and reports on top of it.",
						`${BRAND} gives a team of up to [your number] one inbox for email and chat.`,
					],
				},
				{
					kind: "score",
					value: "82",
					label: "Quality",
					parts: [
						{ label: "Readability", value: "88" },
						{ label: "E-E-A-T", value: "74" },
						{ label: "Trust", value: "84" },
					],
				},
			],
		],
	},
	plan: {
		title: "Content · Plan",
		tabs: ["Plan", "Opportunities", "Library", "Editor"],
		blocks: [
			{
				kind: "tiles",
				items: [
					{ label: "Create", value: "7" },
					{ label: "Optimise", value: "4" },
					{ label: "Protect", value: "5" },
				],
			},
			{
				kind: "list",
				heading: "Priority list",
				rows: [
					{ title: "New page: shared inbox vs help desk", meta: "Create · priority 81 · the agent", tag: "In review" },
					{ title: "/pricing", meta: "Optimise · priority 77 · cited 24% less", tag: "In progress" },
					{ title: "/guides/first-response-time", meta: "Protect · priority 58 · you", tag: "Ready" },
				],
			},
		],
	},
	chat: {
		title: "Chat",
		blocks: [
			{
				kind: "chat",
				question: "Which competitors were named most this week, and on which AI tool did we do worst?",
				answer: [
					`Across 350 answers this week, ${RIVALS[0]} was named most. ${BRAND} did worst on Bing AI Mode, where 4 of 10 prompts named it.`,
				],
				rows: [
					{ label: RIVALS[0], value: "212 answers" },
					{ label: BRAND, value: "217 answers" },
					{ label: RIVALS[1], value: "148 answers" },
				],
			},
		],
	},
	agents: {
		title: "Action Center · Agents",
		blocks: [
			{
				kind: "list",
				heading: "Your agents",
				rows: [
					{ title: "Visibility Watch", meta: "Every weekday at 07:00 · Auto, ask before changes", tag: "On" },
					{ title: "Citation Win-back", meta: "When a citation is lost · Ask me first", tag: "On" },
					{ title: "Weekly Report", meta: "Mondays at 09:00 · Auto, ask before changes", tag: "On" },
					{ title: "Content Plan Builder", meta: "Mondays at 09:00 · Auto, ask before changes", tag: "Draft" },
				],
			},
		],
	},
	skills: {
		title: "Chat · Skills",
		tabs: ["Skills", "My skills", "Library"],
		blocks: [
			{
				kind: "list",
				heading: "Built in",
				rows: [
					{ title: "Fan-out gaps", meta: "/fanout · drafts a section for each search that never names you" },
					{ title: "Prompt portfolio", meta: "/prompts · proposes prompts to track and prompts to pause" },
					{ title: "30-day plan", meta: "/plan · 8 to 12 actions for the next four weeks" },
					{ title: "Setup guide", meta: "/setup · gets a new brand or teammate going" },
				],
			},
		],
	},
};

function trackerSpec(tool: string): MockSpec {
	return {
		title: `${BRAND} · ${tool}`,
		blocks: [
			{
				kind: "tiles",
				items: [
					{ label: "Visibility score", value: "64.0", change: "+3.1" },
					{ label: "Mentions", value: "138", change: "+12" },
					{ label: "Citations", value: "41", change: "+5" },
					{ label: "Avg. position", value: "1.6" },
				],
			},
			{
				kind: "text",
				heading: `Asked on ${tool} today · best help desk software for small teams`,
				tag: "Positive",
				lines: [
					`${BRAND} and ${RIVALS[0]} are the two most common picks. ${BRAND} is the simpler of the two to set up.`,
				],
			},
		],
	};
}

/** `tool` names the AI tool on a tracker's screen. */
export function FeatureMock({ graphic, tool = "ChatGPT" }: { graphic: FeatureGraphicKey; tool?: string }) {
	return <Mock spec={graphic === "tracker" ? trackerSpec(tool) : SPECS[graphic]} />;
}
