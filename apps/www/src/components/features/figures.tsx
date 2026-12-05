import { ArrowRight, MessageSquare, Tag } from "lucide-react";
import type { ReactNode } from "react";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { CARD_LIFT } from "@/components/citerank/v2/kit";
import { nth } from "./parts";
import { BRAND, QUESTION, RIVALS, SCORE, TOOL_ROWS } from "./sample";

/*
 * Drawn samples of the app's own cards, filled with the made-up brand. A
 * reader hears one sentence that says what a sample shows; its made-up figures
 * are kept from a screen reader, which would read them as real.
 */
export function Sample({
	says,
	children,
	className = "",
	inner = "",
}: {
	says: string;
	children: ReactNode;
	className?: string;
	/** Classes for the drawn part itself, where it lays out more than one card. */
	inner?: string;
}) {
	return (
		<figure className={`min-w-0 ${className}`}>
			<figcaption className="sr-only">{says}</figcaption>
			<div aria-hidden="true" className={`h-full ${inner}`}>
				{children}
			</div>
		</figure>
	);
}

export const BOX = `${CARD_LIFT} min-w-0`;
export const BOX_PAD = "p-4 sm:p-5";
export const BOX_TITLE = "text-[0.875rem] leading-5 font-semibold text-ink";
export const BOX_META = "text-[0.8125rem] leading-5 text-zinc-600";
export const CAPS = "text-[0.75rem] leading-4 font-medium text-zinc-600";
export const UP = "text-good";
export const DOWN = "text-bad";
export const MINI_TAG = "rounded-md bg-paper-2 px-2 py-0.5 text-[0.75rem] leading-5 text-zinc-700";

export function tone(change: string) {
	return change.startsWith("−") || change.startsWith("-") ? DOWN : UP;
}

/** A card's first line: its name on the left, and a word about it on the right. */
export function BoxHead({ title, sub, aside }: { title: string; sub?: string; aside?: ReactNode }) {
	return (
		<div className="flex items-start justify-between gap-4">
			<div className="min-w-0">
				<p className={BOX_TITLE}>{title}</p>
				{sub ? <p className={`${BOX_META} mt-0.5`}>{sub}</p> : null}
			</div>
			{aside ? <div className={`${BOX_META} shrink-0`}>{aside}</div> : null}
		</div>
	);
}

/** The small dot and word that say a card is fresh. */
export function Fresh({ children }: { children: ReactNode }) {
	return (
		<span className="inline-flex items-center gap-2">
			<span className="fx-pulse size-1.5 rounded-full bg-rust" />
			{children}
		</span>
	);
}

/** A track with its filled share, which grows from the left as it comes into view. */
export function Meter({
	share,
	className = "",
	fill = "bg-zinc-700",
}: {
	share: number;
	className?: string;
	fill?: string;
}) {
	return (
		<span className={`block h-1.5 overflow-hidden rounded-full bg-zinc-200 ${className}`}>
			<span className={`fx-grow block h-full rounded-full ${fill}`} style={{ width: `${Math.round(share * 100)}%` }} />
		</span>
	);
}

function StatusLine() {
	const part = "inline-flex flex-wrap items-baseline gap-x-1.5";
	const dot = <span className="text-zinc-500 max-sm:hidden">·</span>;
	return (
		<Sample
			says={`A sample of the overview's one line: ${BRAND} scores ${SCORE.value}, is first of ${SCORE.brands} brands, and ChatGPT moved it up most.`}
		>
			<div
				className={`${BOX} fx-up flex flex-col gap-x-4 gap-y-1.5 px-5 py-4 text-[0.9375rem] leading-6 text-zinc-700 sm:flex-row sm:flex-wrap sm:items-baseline`}
			>
				<span className={part}>
					<b className="font-semibold text-ink">{SCORE.value}</b> visibility{" "}
					<span className={`font-medium ${UP}`}>{SCORE.change}</span>
				</span>
				{dot}
				<span className={part}>
					<b className="font-semibold text-ink">#{SCORE.place}</b> of {SCORE.brands} ·{" "}
					<b className="font-semibold text-ink">{SCORE.lead} pts</b> ahead of {RIVALS[0]}
				</span>
				{dot}
				<span className={part}>
					Up most: <b className="font-semibold text-ink">ChatGPT</b> <span className={`font-medium ${UP}`}>+5.1</span>
				</span>
				{dot}
				<span className={part}>
					Down most: <b className="font-semibold text-ink">Google AI Mode</b>{" "}
					<span className={`font-medium ${DOWN}`}>−1.3</span>
				</span>
			</div>
			<ul className="mt-3 flex flex-wrap gap-2 text-[0.8125rem] leading-5 text-zinc-700">
				{[
					<Fresh key="last">Last run 10h ago</Fresh>,
					"Next run in 13h",
					"Filter by date, topic, region and AI tool",
					"Export CSV · reports",
				].map((chip, index) => (
					<li
						key={typeof chip === "string" ? chip : "last"}
						style={nth(index + 1)}
						className="fx-up rounded-full bg-white px-3 py-1 ring-1 ring-zinc-200"
					>
						{chip}
					</li>
				))}
			</ul>
		</Sample>
	);
}

const TREND: { name: string; own?: boolean; stroke: string; dot: string; path: string; end: number }[] = [
	{ name: BRAND, own: true, stroke: "stroke-rust", dot: "bg-rust", path: "M48 62 C 210 58, 390 52, 608 26", end: 26 },
	{ name: RIVALS[0], stroke: "stroke-chart-1", dot: "bg-chart-1", path: "M48 52 C 230 49, 410 46, 608 41", end: 41 },
	{
		name: RIVALS[1],
		stroke: "stroke-chart-8",
		dot: "bg-chart-8",
		path: "M48 108 C 230 111, 410 114, 608 116",
		end: 116,
	},
	{
		name: RIVALS[2],
		stroke: "stroke-chart-7",
		dot: "bg-chart-7",
		path: "M48 154 C 230 152, 410 150, 608 147",
		end: 147,
	},
	{
		name: RIVALS[3],
		stroke: "stroke-chart-2",
		dot: "bg-chart-2",
		path: "M48 180 C 230 183, 410 187, 608 190",
		end: 190,
	},
];

/* Where each mark of the chart's scale stands, down from the top of the drawing. */
const TREND_SCALE = [
	{ label: "65", y: 40 },
	{ label: "50", y: 108 },
	{ label: "35", y: 176 },
];

const BOARD = [
	{ name: BRAND, own: true, note: "Coverage 95% · share of voice 20.7%", score: SCORE.value, change: "↑ 4.2" },
	{ name: RIVALS[0], note: "Coverage 91% · share of voice 16.3%", score: "57.2", change: "↑ 1.1" },
	{ name: RIVALS[1], note: "Coverage 74% · share of voice 11.8%", score: "44.9", change: "↓ 0.6" },
	{ name: RIVALS[2], note: "Coverage 63% · share of voice 10.9%", score: "38.1", change: "↑ 0.8" },
];

function Rivals() {
	return (
		<Sample
			says={`A sample chart of ${BRAND}'s visibility over 30 days beside four competitors, and a leaderboard where ${BRAND} leads ${RIVALS[0]} by ${SCORE.lead} points.`}
			inner="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)]"
		>
			<div className={`${BOX} ${BOX_PAD} fx-up`}>
				<BoxHead title="Visibility against competitors · last 30 days" aside="Goal 70" />
				<div className="relative mt-4">
					<svg viewBox="0 0 640 220" className="h-auto w-full" role="presentation">
						{TREND_SCALE.map((mark) => (
							<line
								key={mark.label}
								x1="48"
								x2="628"
								y1={mark.y}
								y2={mark.y}
								className="stroke-zinc-200"
								strokeWidth="1"
							/>
						))}
						<line x1="48" x2="628" y1="18" y2="18" className="stroke-zinc-400" strokeWidth="1" strokeDasharray="4 4" />
						{TREND.map((line, index) => (
							<path
								key={line.name}
								d={line.path}
								pathLength={1}
								style={nth(index)}
								className={`fx-draw fill-none ${line.stroke}`}
								strokeWidth={line.own ? 2.5 : 2}
								strokeLinecap="round"
							/>
						))}
						{TREND.map((line) => (
							<circle
								key={line.name}
								cx="608"
								cy={line.end}
								r="4"
								className={`fill-white ${line.stroke}`}
								strokeWidth="2"
							/>
						))}
					</svg>
					{TREND_SCALE.map((mark) => (
						<span
							key={mark.label}
							style={{ top: `${(mark.y / 220) * 100}%` }}
							className="absolute left-0 -translate-y-1/2 text-[0.75rem] leading-4 text-zinc-600 tabular-nums"
						>
							{mark.label}
						</span>
					))}
					<span
						style={{ top: `${(18 / 220) * 100}%` }}
						className="absolute left-[9%] -translate-y-1/2 bg-white px-1 text-[0.75rem] leading-4 font-medium text-warn"
					>
						Goal 70
					</span>
				</div>
				<ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.75rem] leading-5 text-zinc-600">
					{TREND.map((line) => (
						<li key={line.name} className="flex items-center gap-1.5">
							<span className={`size-2 rounded-full ${line.dot}`} />
							{line.name}
						</li>
					))}
				</ul>
			</div>
			<div className={`${BOX} ${BOX_PAD}`}>
				<BoxHead
					title="Leaderboard"
					aside={
						<span className="inline-flex items-center gap-1">
							Head-to-Head <ArrowRight className="size-3.5" />
						</span>
					}
				/>
				<ol className="mt-3 space-y-2">
					{BOARD.map((row, index) => (
						<li key={row.name} style={nth(index)} className="fx-up">
							<div
								className={`flex items-center gap-3 rounded-lg px-3 py-2 ring-1 ring-zinc-200 ${row.own ? "bg-paper-2" : "bg-white"}`}
							>
								<span className="w-4 text-[0.75rem] text-zinc-600 tabular-nums">{index + 1}</span>
								<span className="min-w-0 flex-1">
									<span className="flex items-baseline gap-2 text-[0.8125rem] leading-5 font-semibold text-ink">
										{row.name}
										{row.own ? <span className="text-[0.75rem] font-medium text-zinc-600">You</span> : null}
									</span>
									<span className="block truncate text-[0.75rem] leading-5 text-zinc-600">{row.note}</span>
								</span>
								<span className="text-right">
									<span className="block text-[0.8125rem] leading-5 font-semibold text-ink tabular-nums">
										{row.score}
									</span>
									<span
										className={`block text-[0.75rem] leading-5 font-medium tabular-nums ${row.change.startsWith("↓") ? DOWN : UP}`}
									>
										{row.change}
									</span>
								</span>
							</div>
							{row.own ? (
								<p className="mt-2 w-fit rounded-full bg-warn-tint px-2.5 py-0.5 text-[0.75rem] leading-5 text-warn">
									Lead by {SCORE.lead} pts · keep: Gemini
								</p>
							) : null}
						</li>
					))}
				</ol>
			</div>
		</Sample>
	);
}

function ByTool() {
	const top = Math.max(...TOOL_ROWS.map((row) => row.share));
	const head = "pb-2 text-[0.75rem] leading-5 font-medium text-zinc-600";
	const cell = "py-2.5 text-[0.8125rem] leading-5 tabular-nums";
	return (
		<Sample
			says={`A sample table of ${BRAND}'s visibility, change, coverage, share of voice and average position on six AI tools, with ChatGPT highest.`}
		>
			<div className={`${BOX} ${BOX_PAD} fx-up`}>
				<p className={BOX_TITLE}>By AI tool</p>
				<table className="mt-3 w-full border-collapse text-left">
					<thead>
						<tr className="border-b border-zinc-200">
							<th className={`${head} pr-3`}>AI tool</th>
							<th className={`${head} px-3 text-right`}>Visibility</th>
							<th className={`${head} px-3 text-right`}>Change</th>
							<th className={`${head} px-3 text-right max-sm:hidden`}>Coverage</th>
							<th className={`${head} px-3 max-md:hidden`}>Share of voice</th>
							<th className={`${head} pl-3 text-right max-sm:hidden`}>Avg. pos</th>
						</tr>
					</thead>
					<tbody>
						{TOOL_ROWS.map((row, index) => (
							<tr key={row.label} className="border-b border-zinc-100 last:border-b-0">
								<td className={`${cell} pr-3 font-medium text-ink`}>
									<span className="flex items-center gap-2">
										<AppLogo id={appIconId(row.icon)} className="size-3.5" />
										<span className="min-w-0 truncate">{row.label}</span>
									</span>
								</td>
								<td className={`${cell} px-3 text-right font-semibold text-ink`}>{row.visibility}</td>
								<td className={`${cell} px-3 text-right font-medium ${tone(row.change)}`}>{row.change}</td>
								<td className={`${cell} px-3 text-right text-zinc-700 max-sm:hidden`}>{row.coverage}</td>
								<td className={`${cell} px-3 max-md:hidden`}>
									<span className="flex items-center gap-2 text-zinc-700" style={nth(index)}>
										<Meter share={row.share / top} className="min-w-16 flex-1" />
										<span className="w-11 text-right">{row.share.toFixed(1)}%</span>
									</span>
								</td>
								<td className={`${cell} pl-3 text-right text-zinc-700 max-sm:hidden`}>{row.position}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</Sample>
	);
}

const MOVES: { group: string; rows: { kind: string; name: string; from: string; to: string; change: string }[] }[] = [
	{
		group: "Gains",
		rows: [
			{ kind: "AI tool", name: "ChatGPT", from: "63.3", to: "68.4", change: "+5.1" },
			{ kind: "Topic", name: "Pricing", from: "58.2", to: "66.0", change: "+7.8" },
			{ kind: "Question", name: QUESTION, from: "68.0", to: "74.0", change: "+6.0" },
		],
	},
	{
		group: "Drops",
		rows: [
			{ kind: "AI tool", name: "Google AI Mode", from: "56.4", to: "55.1", change: "−1.3" },
			{ kind: "Topic", name: "Data residency", from: "31.0", to: "29.6", change: "−1.4" },
		],
	},
];

function Changes() {
	return (
		<Sample
			says={`A sample of the Why it changed card: gains from ChatGPT, the pricing topic and one question, and drops from Google AI Mode and one topic, each with its score before and after.`}
		>
			<div className={`${BOX} ${BOX_PAD} fx-up`}>
				<BoxHead
					title="Why it changed"
					aside={
						<span className="inline-flex items-center gap-1">
							Full breakdown <ArrowRight className="size-3.5" />
						</span>
					}
				/>
				{MOVES.map((group, groupIndex) => (
					<div key={group.group} className="mt-4">
						<p className={CAPS}>{group.group}</p>
						<ul className="mt-2">
							{group.rows.map((row, index) => (
								<li
									key={row.name}
									style={nth(groupIndex * 3 + index)}
									className="fx-up flex items-center gap-3 border-b border-zinc-200 py-2.5 text-[0.8125rem] leading-5"
								>
									<span className={`${MINI_TAG} shrink-0`}>{row.kind}</span>
									<span className="min-w-0 flex-1 truncate text-ink">{row.name}</span>
									<span className="shrink-0 text-[0.75rem] text-zinc-600 tabular-nums max-sm:hidden">
										{row.from} → {row.to}
									</span>
									<span className={`w-10 shrink-0 text-right font-semibold tabular-nums ${tone(row.change)}`}>
										{row.change}
									</span>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</Sample>
	);
}

const TOPIC_ROWS: { topic: string; scores: number[] }[] = [
	{ topic: "Shared inbox", scores: [81.2, 44.6, 39.8, 28.1, 22.4] },
	{ topic: "Pricing", scores: [72.4, 58.9, 41.0, 47.3, 30.2] },
	{ topic: "Automation", scores: [66.0, 61.2, 38.4, 24.9, 19.7] },
	{ topic: "Live chat", scores: [58.3, 40.1, 29.6, 62.1, 25.8] },
	{ topic: "Integrations", scores: [47.5, 52.4, 63.2, 21.7, 18.3] },
	{ topic: "Data residency", scores: [29.6, 71.4, 33.5, 12.8, 9.6] },
];

function gap(scores: number[]) {
	const [own = 0, ...rest] = scores;
	const lead = Math.max(...rest);
	return own >= lead ? "Lead" : `−${(lead - own).toFixed(1)}`;
}

function Topics() {
	const columns = ["You", ...RIVALS];
	const head = `${CAPS} pb-2 text-center`;
	return (
		<Sample
			says={`A sample table of six topics with ${BRAND}'s score beside four competitors: it leads three topics and trails most on data residency.`}
		>
			<div className={`${BOX} ${BOX_PAD}`}>
				<p className={BOX_TITLE}>Topics against competitors</p>
				<table className="mt-3 w-full table-fixed border-separate border-spacing-x-1 border-spacing-y-1 text-[0.8125rem] leading-5">
					<thead>
						<tr>
							<th className={`${CAPS} w-[28%] pb-2 text-left sm:w-[26%]`}>Topic</th>
							{columns.map((column, index) => (
								<th key={column} className={`${head} truncate ${index > 2 ? "max-md:hidden" : ""}`}>
									{column}
								</th>
							))}
							<th className={`${CAPS} w-14 pb-2 text-right`}>Gap</th>
						</tr>
					</thead>
					<tbody>
						{TOPIC_ROWS.map((row, rowIndex) => {
							const behind = gap(row.scores);
							return (
								<tr key={row.topic}>
									<td className="truncate py-1.5 pr-2 font-medium text-ink">{row.topic}</td>
									{row.scores.map((score, index) => (
										<td
											key={columns[index]}
											style={{
												...nth(rowIndex * 2 + index),
												backgroundColor: `rgb(26 25 23 / ${(0.05 + (score / 100) * 0.22).toFixed(3)})`,
											}}
											className={`fx-pop rounded-md py-1.5 text-center text-ink tabular-nums ${index > 2 ? "max-md:hidden" : ""}`}
										>
											{score.toFixed(1)}
										</td>
									))}
									<td className={`py-1.5 text-right font-semibold tabular-nums ${behind === "Lead" ? UP : DOWN}`}>
										{behind}
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
		</Sample>
	);
}

const MISSING: { name: string; note: string; topic: boolean; first: string; second: string }[] = [
	{
		name: "Data residency",
		note: `4 questions · 6k–22k a month · ${RIVALS[1]} leads`,
		topic: true,
		first: "Track 4",
		second: "Send action",
	},
	{
		name: "Help desk integrations",
		note: `3 questions · 3.8k–14k a month · ${RIVALS[0]} leads`,
		topic: true,
		first: "Track 3",
		second: "Send action",
	},
	{
		name: "Which help desk has the best after-hours auto reply?",
		note: "4.1k–16k a month · not tracked",
		topic: false,
		first: "Track",
		second: "Suggest content",
	},
];

function Missing() {
	const button = "rounded-md px-2.5 py-1 text-[0.75rem] leading-5 font-medium whitespace-nowrap";
	return (
		<Sample says="A sample of the Opportunities card: two topics and one question that are not tracked yet, each with an estimated monthly volume and the brand that leads it.">
			<div className={`${BOX} ${BOX_PAD}`}>
				<BoxHead title="Opportunities" aside="See all" />
				<ul className="mt-2">
					{MISSING.map((row, index) => (
						<li
							key={row.name}
							style={nth(index)}
							className="fx-up flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-zinc-200 py-3 last:border-b-0 last:pb-0"
						>
							<span className="grid size-7 shrink-0 place-items-center rounded-full bg-paper-2 text-zinc-600">
								{row.topic ? <Tag className="size-3.5" /> : <MessageSquare className="size-3.5" />}
							</span>
							<span className="min-w-0 flex-1 basis-48">
								<span className="block text-[0.875rem] leading-5 font-medium text-ink">{row.name}</span>
								<span className="block text-[0.75rem] leading-5 text-zinc-600">{row.note}</span>
							</span>
							<span className="flex shrink-0 gap-1.5">
								<span className={`${button} bg-rust text-paper`}>{row.first}</span>
								<span className={`${button} bg-white text-ink ring-1 ring-zinc-200`}>{row.second}</span>
							</span>
						</li>
					))}
				</ul>
			</div>
		</Sample>
	);
}

export const INSIGHT_FIGURES = {
	"status-line": StatusLine,
	rivals: Rivals,
	"by-tool": ByTool,
	changes: Changes,
	topics: Topics,
	missing: Missing,
};
