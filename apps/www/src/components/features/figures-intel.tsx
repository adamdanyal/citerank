import { Check, CircleCheck } from "lucide-react";
import { BOX, BOX_META, BOX_TITLE, CAPS, Sample, UP } from "./figures";
import { Live, nth } from "./parts";
import { BRAND, RIVALS } from "./sample";

/*
 * What moves on the content samples, each only while its card is on screen:
 * score bars that grow and hold, AI searches that light up one after another,
 * plan rows that rise in, and the button a suggestion waits on.
 */
const INTEL_CSS = `
.fi-grow{transform-origin:left center}
@keyframes fi-grow{0%{transform:scaleX(0)}18%,100%{transform:none}}
@keyframes fi-fan{0%,8%{opacity:.35;transform:translateY(3px)}16%,90%{opacity:1;transform:none}100%{opacity:.35}}
@keyframes fi-row{0%{opacity:0;transform:translateY(6px)}6%,100%{opacity:1;transform:none}}
@keyframes fi-btn{0%,100%{box-shadow:0 0 0 0 rgb(26 25 23/.3)}50%{box-shadow:0 0 0 5px rgb(26 25 23/0)}}
@media (prefers-reduced-motion: no-preference){
[data-fx="loop"] .fi-grow{animation:fi-grow 7s ease infinite backwards;animation-delay:calc(var(--i,0)*200ms)}
[data-fx="loop"] .fi-fan{animation:fi-fan 8s ease infinite backwards;animation-delay:calc(var(--i,0)*600ms)}
[data-fx="loop"] .fi-row{animation:fi-row 8s ease infinite backwards;animation-delay:calc(var(--i,0)*250ms)}
[data-fx="loop"] .fi-btn{animation:fi-btn 2.4s infinite}
}
`;

export function IntelStyles() {
	return <style>{INTEL_CSS}</style>;
}

const HEAD = "flex items-start justify-between gap-4 border-b border-zinc-200 px-4 py-4 sm:px-5";
const TAG =
	"w-fit rounded-md bg-paper-2 px-2 py-0.5 text-[0.75rem] leading-5 font-medium text-zinc-700 ring-1 ring-zinc-200";
const TILE = "rounded-lg bg-paper-2 px-3 py-2.5 ring-1 ring-zinc-200";

function LiveDot({ children }: { children: string }) {
	return (
		<span className={`${BOX_META} flex shrink-0 items-center gap-2`}>
			<span className="fx-ping size-[7px] rounded-full bg-good" />
			{children}
		</span>
	);
}

const WEIGHTS = [
	{ name: "Demand", value: 78, weight: "40%" },
	{ name: "Visibility gap", value: 85, weight: "30%" },
	{ name: "Competitor gap", value: 70, weight: "20%" },
	{ name: "Intent", value: 95, weight: "10%" },
];

const SOURCE_DATA = [
	{ name: "Est. AI volume", value: "1.2k–3.1k a month" },
	{ name: "Current visibility", value: "18%" },
	{ name: "Strongest competitor", value: `${RIVALS[0]} · 70%` },
	{ name: "Search intent", value: "Pricing, comparison" },
];

/** An opportunity's score taken apart: the four parts it is built from, and the data under them. */
function WhyScore() {
	return (
		<Sample says="A sample opportunity scored 92: demand 78, visibility gap 85, competitor gap 70 and intent 95, with its source data.">
			<IntelStyles />
			<Live className={BOX}>
				<div className={HEAD}>
					<div className="min-w-0">
						<p className={BOX_TITLE}>Why this score</p>
						<p className={`${BOX_META} mt-0.5`}>Add a per-seat price table to the pricing page · Score 92</p>
					</div>
					<span className="shrink-0 rounded-full bg-red-50 px-2.5 py-0.5 text-[0.75rem] leading-5 font-medium text-bad ring-1 ring-red-100">
						High
					</span>
				</div>
				<div className="space-y-3.5 px-4 pt-4 sm:px-5">
					{WEIGHTS.map((row, index) => (
						<div key={row.name}>
							<p className="flex justify-between gap-3 text-[0.8125rem] leading-5">
								<span className="text-ink">{row.name}</span>
								<span className="text-zinc-600 tabular-nums">
									{row.value} · {row.weight} of score
								</span>
							</p>
							<span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-paper-2">
								<span
									style={{ ...nth(index), width: `${row.value}%` }}
									className="fi-grow block h-full rounded-full bg-ink"
								/>
							</span>
						</div>
					))}
				</div>
				<ul className="grid grid-cols-[minmax(0,1fr)] gap-2 p-4 sm:grid-cols-2 sm:p-5">
					{SOURCE_DATA.map((cell) => (
						<li key={cell.name} className={TILE}>
							<span className={`${BOX_META} block`}>{cell.name}</span>
							<span className="mt-0.5 block text-[0.875rem] leading-5 font-semibold text-ink">{cell.value}</span>
						</li>
					))}
				</ul>
			</Live>
		</Sample>
	);
}

const PROMPTS = [
	"How much does a help desk cost for a team of 10?",
	"Cheapest help desk with a shared inbox",
	`${BRAND} vs ${RIVALS[0]} pricing`,
	`Is ${RIVALS[0]} worth it for small teams?`,
];

const SEARCHES = [
	{ text: "help desk pricing per agent", times: 3 },
	{ text: `${RIVALS[0].toLowerCase()} pricing plans`, times: 2 },
	{ text: "small business help desk cost", times: 2 },
	{ text: "shared inbox software price", times: 1 },
	{ text: `${BRAND.toLowerCase()} free trial`, times: 1 },
];

/** One topic's basket: the prompts one page can answer, and the searches AI ran before it answered them. */
function Basket() {
	return (
		<Sample says="A sample basket of four related prompts on help desk pricing and the five searches AI ran for them, which one page can answer.">
			<IntelStyles />
			<Live className={BOX}>
				<div className={HEAD}>
					<div className="min-w-0">
						<p className={BOX_TITLE}>Opportunity basket</p>
						<p className={`${BOX_META} mt-0.5`}>4 prompts · 9 searches in · 1 left out</p>
					</div>
					<LiveDot>Last 30 days</LiveDot>
				</div>
				<div className="p-4 sm:p-5">
					<p className="flex flex-wrap items-center gap-2 text-[0.875rem] leading-5 font-semibold text-ink">
						Help desk pricing for small teams
						<span className="rounded-full bg-white px-2 py-0.5 text-[0.75rem] font-medium text-zinc-700 ring-1 ring-zinc-200">
							Pricing
						</span>
					</p>
					<ul className="mt-3 space-y-1.5">
						{PROMPTS.map((prompt) => (
							<li
								key={prompt}
								className="flex items-center gap-2.5 rounded-lg bg-paper-2 px-3 py-2 text-[0.8125rem] leading-5 text-ink ring-1 ring-zinc-200"
							>
								<span className="size-1.5 shrink-0 rounded-full bg-ink" />
								{prompt}
							</li>
						))}
					</ul>
					<p className={`${CAPS} mt-4`}>Searches AI ran for these prompts</p>
					<ul className="mt-2 flex flex-wrap gap-1.5">
						{SEARCHES.map((search, index) => (
							<li
								key={search.text}
								style={nth(index)}
								className="fi-fan rounded-full bg-blue-50 px-2.5 py-0.5 text-[0.75rem] leading-5 text-ink ring-1 ring-blue-100"
							>
								{search.text} <span className="text-zinc-600">×{search.times}</span>
							</li>
						))}
					</ul>
				</div>
				<p className="flex items-start gap-2.5 border-t border-zinc-200 bg-paper-2 px-4 py-3.5 text-[0.8125rem] leading-5 text-zinc-700 sm:px-5">
					<CircleCheck className="mt-0.5 size-4 shrink-0 text-ink" strokeWidth={1.75} />
					<span>
						<strong className="font-semibold text-ink">One page answers all four.</strong> Four separate posts would
						split the citations between them.
					</span>
				</p>
			</Live>
		</Sample>
	);
}

const PLAN_CARDS = [
	{ name: "Create", count: 8, text: "New pages AI needs" },
	{ name: "Optimize", count: 17, text: "Pages losing ground" },
	{ name: "Protect", count: 5, text: "Top pages, edit with care" },
	{ name: "Priority", count: 4, text: "Marked by your team" },
];

const ACTION_TONE: Record<string, string> = { Create: "text-good", Optimize: "text-warn", Protect: "text-ink" };

const PLAN_ROWS = [
	{
		page: "/pricing",
		type: "Pricing page",
		from: "From an opportunity",
		action: "Optimize",
		why: `${RIVALS[0]} cited in 4 pricing answers`,
		source: "Opportunity · score 92",
		who: "You",
	},
	{
		page: "Help desk for clinics",
		type: "Use-case page",
		from: "New page",
		action: "Create",
		why: "6 prompts with demand and no page of yours",
		source: "Opportunity",
		who: "Agent",
	},
	{
		page: `/compare/${RIVALS[1].toLowerCase()}`,
		type: "Comparison",
		from: "Cited 31 times",
		action: "Protect",
		why: "Your most cited page on ChatGPT and Gemini",
		source: "Citations · edit with care",
		who: "Maya",
	},
];

const PLAN_GRID =
	"grid grid-cols-[minmax(0,1fr)_4.5rem] gap-3 md:grid-cols-[1rem_minmax(0,1.4fr)_4.5rem_minmax(0,1.5fr)_3.5rem]";

/** The content plan's four cards over its ranked rows: what to create, optimize or protect, why and who. */
function PlanBoard() {
	return (
		<Sample says="A sample content plan: 8 pages to create, 17 to optimize, 5 to protect and 4 marked as a priority, with the top three rows.">
			<IntelStyles />
			<Live className={BOX}>
				<div className={HEAD}>
					<div className="min-w-0">
						<p className={BOX_TITLE}>Content plan</p>
						<p className={`${BOX_META} mt-0.5`}>What to create, optimize or protect next · Last 30 days</p>
					</div>
					<LiveDot>Updated today</LiveDot>
				</div>
				<ul className="grid grid-cols-2 gap-2 px-4 pt-4 sm:grid-cols-4 sm:px-5">
					{PLAN_CARDS.map((card, index) => (
						<li
							key={card.name}
							className={`rounded-lg bg-white px-3 py-2.5 ${index === 0 ? "ring-2 ring-ink" : "ring-1 ring-zinc-200"}`}
						>
							<span className={CAPS}>{card.name}</span>
							<span className="block text-[1.25rem] leading-7 font-semibold text-ink tabular-nums">{card.count}</span>
							<span className={`${BOX_META} block`}>{card.text}</span>
						</li>
					))}
				</ul>
				<div className="px-4 pt-3 pb-2 sm:px-5">
					<p className={`${PLAN_GRID} ${CAPS} hidden border-b border-zinc-200 py-2 md:grid`}>
						<span>#</span>
						<span>Page</span>
						<span>Action</span>
						<span>Why</span>
						<span>Who</span>
					</p>
					<ul>
						{PLAN_ROWS.map((row, index) => (
							<li
								key={row.page}
								style={nth(index)}
								className={`${PLAN_GRID} fi-row items-center border-b border-zinc-200 py-3 text-[0.8125rem] leading-5 last:border-b-0`}
							>
								<span className="hidden text-zinc-600 md:block">{index + 1}</span>
								<span className="min-w-0">
									<span className="block truncate font-semibold text-ink">{row.page}</span>
									<span className={`${BOX_META} mt-0.5 flex items-center gap-1.5 truncate`}>
										<span className={TAG}>{row.type}</span>
										<span className="truncate">{row.from}</span>
									</span>
								</span>
								<span className={`font-semibold ${ACTION_TONE[row.action]}`}>{row.action}</span>
								<span className="hidden min-w-0 text-zinc-700 md:block">
									{row.why}
									<span className={`${BOX_META} block text-[0.75rem]`}>{row.source}</span>
								</span>
								<span className="hidden text-zinc-700 md:block">{row.who}</span>
							</li>
						))}
					</ul>
				</div>
			</Live>
		</Sample>
	);
}

const MINI = "rounded-lg bg-paper-2 p-3.5 ring-1 ring-zinc-200";

/** A suggestion the content agent left in the editor: the old words struck out, the new ones marked, and the buttons it waits on. */
function AgentSuggestion() {
	return (
		<Sample says="A sample suggestion: the agent replaces a vague price line with the exact price, and waits for Accept or Reject.">
			<IntelStyles />
			<Live className={MINI}>
				<p className={CAPS}>Content agent · Pricing table</p>
				<p className="mt-2 text-[0.8125rem] leading-5">
					<del className="bg-red-50 text-bad decoration-1">Plans start at a low monthly price.</del>{" "}
					<ins className="bg-amber-50 text-ink no-underline">
						{BRAND} costs $19 per agent a month, billed yearly, with the shared inbox included.
					</ins>
				</p>
				<p className="mt-3 flex gap-2">
					<span className="fi-btn rounded-md bg-ink px-3 py-1 text-[0.75rem] leading-5 font-medium text-white">
						Accept
					</span>
					<span className="rounded-md bg-white px-3 py-1 text-[0.75rem] leading-5 font-medium text-ink ring-1 ring-zinc-200">
						Reject
					</span>
				</p>
			</Live>
		</Sample>
	);
}

const LOG = [
	{ text: "Content agent · 6 suggestions", when: "now", on: true },
	{ text: "You accepted 4", when: "2 min", on: false },
	{ text: "Marked ready", when: "5 min", on: false },
];

/** The draft's history: what the agent suggested and what you did with it. */
function AgentLog() {
	return (
		<Sample says="A sample history: the agent made six suggestions, you accepted four and marked the page ready.">
			<ul className={MINI}>
				{LOG.map((row) => (
					<li
						key={row.text}
						className="flex items-center gap-2.5 border-b border-zinc-200 py-2 text-[0.8125rem] leading-5 first:pt-0 last:border-b-0 last:pb-0"
					>
						<span className={`size-2 shrink-0 rounded-full ${row.on ? "bg-rust" : "bg-zinc-300"}`} />
						<span className="min-w-0 flex-1 text-ink">{row.text}</span>
						<span className={BOX_META}>{row.when}</span>
					</li>
				))}
			</ul>
		</Sample>
	);
}

const RESULTS = [
	"Cited on ChatGPT for 3 of 4 prompts",
	"AI visits to /pricing up 38%",
	"Sign-ups from AI visits counted",
];

/** What a published page brought back, from the editor's impact view. */
function AgentResults() {
	return (
		<Sample says="A sample of what a published page brought back: new citations, more AI visits and the sign-ups they led to.">
			<ul className={MINI}>
				{RESULTS.map((row) => (
					<li
						key={row}
						className="flex items-center gap-2.5 border-b border-zinc-200 py-2 text-[0.8125rem] leading-5 text-ink first:pt-0 last:border-b-0 last:pb-0"
					>
						<span className={`grid size-4 shrink-0 place-items-center rounded-full bg-green-50 ${UP}`}>
							<Check className="size-3" strokeWidth={2.5} />
						</span>
						{row}
					</li>
				))}
			</ul>
		</Sample>
	);
}

export const INTEL_FIGURES = {
	"why-score": WhyScore,
	basket: Basket,
	"plan-board": PlanBoard,
	"agent-suggestion": AgentSuggestion,
	"agent-log": AgentLog,
	"agent-results": AgentResults,
};
