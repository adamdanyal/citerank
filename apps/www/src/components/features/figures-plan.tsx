import { Bot, Check } from "lucide-react";
import { BOX, BOX_META, BOX_TITLE, CAPS, Sample } from "./figures";
import { IntelStyles } from "./figures-intel";
import { Live, nth } from "./parts";
import { BRAND, RIVALS } from "./sample";

/*
 * The writers' cards: a caret that blinks in the draft, the agent's three
 * steps ticking off in turn while its bar runs across, and the dots that say
 * it is still at work. Each runs only while its card is on screen.
 */
const PLAN_CSS = `
.fp-prog{transform-origin:left center}
@keyframes fp-caret{50%{opacity:0}}
@keyframes fp-dot{0%,60%,100%{transform:none}30%{transform:translateY(-3px)}}
@keyframes fp-prog{from{transform:scaleX(0)}to{transform:none}}
@keyframes fp-s1{0%,15%{background:var(--color-zinc-200);color:transparent}18%,100%{background:var(--color-good);color:#fff}}
@keyframes fp-s2{0%,40%{background:var(--color-zinc-200);color:transparent}43%,100%{background:var(--color-good);color:#fff}}
@keyframes fp-s3{0%,65%{background:var(--color-zinc-200);color:transparent}68%,100%{background:var(--color-good);color:#fff}}
@media (prefers-reduced-motion: no-preference){
[data-fx="loop"] .fp-caret{animation:fp-caret 1s steps(1) infinite}
[data-fx="loop"] .fp-dot{animation:fp-dot 1s infinite;animation-delay:calc(var(--i,0)*150ms)}
[data-fx="loop"] .fp-prog{animation:fp-prog 6s linear infinite}
[data-fx="loop"] .fp-s1{animation:fp-s1 6s infinite}
[data-fx="loop"] .fp-s2{animation:fp-s2 6s infinite}
[data-fx="loop"] .fp-s3{animation:fp-s3 6s infinite}
}
`;

const MINI = "rounded-lg bg-paper-2 p-3.5 ring-1 ring-zinc-200";
const PILL = "rounded-full bg-white px-2 py-0.5 text-[0.75rem] leading-5 text-zinc-700 ring-1 ring-zinc-200";

function SignalRow({ says, line, source }: { says: string; line: string; source: string }) {
	return (
		<Sample says={says}>
			<p className={`${MINI} text-[0.8125rem] leading-5 text-ink`}>
				{line}
				<span className={`${BOX_META} block text-[0.75rem]`}>{source}</span>
			</p>
		</Sample>
	);
}

const signalOpportunity = () => (
	<SignalRow
		says="A sample plan row from an opportunity: two rivals cited, you in 4% of answers."
		line={`${RIVALS[0]} and ${RIVALS[1]} cited · you 4%`}
		source="Opportunity"
	/>
);

const signalDrop = () => (
	<SignalRow
		says="A sample plan row from a citation drop of 18% on ChatGPT and Gemini."
		line="Cited 18% less on ChatGPT and Gemini"
		source="Citations"
	/>
);

const signalTeam = () => (
	<SignalRow says="A sample plan row a teammate marked as a priority." line="Marked by your team" source="Priority" />
);

/** You at the keyboard: the draft, the caret, and the brief, sources and rules beside it. */
function WriteMe() {
	return (
		<Sample says="A sample draft open in the editor, with its brief, 16 sources and 12 of 14 rules met.">
			<style>{PLAN_CSS}</style>
			<Live className={MINI}>
				<p className="flex items-center justify-between gap-2">
					<span className="flex items-center gap-2 text-[0.8125rem] leading-5 font-semibold text-ink">
						<span className="grid size-5 place-items-center rounded-full bg-white text-[0.625rem] ring-1 ring-zinc-200">
							DR
						</span>
						You
					</span>
					<span className={PILL}>Editing</span>
				</p>
				<p className="mt-2 text-[0.8125rem] leading-5 font-medium text-ink">
					How much does a help desk cost for 10 agents?
				</p>
				<span className="mt-3 block h-1.5 w-11/12 rounded-full bg-zinc-200" />
				<span className="mt-2 block h-1.5 w-3/4 rounded-full bg-zinc-200" />
				<span className="mt-2 flex items-center gap-1">
					<span className="block h-1.5 w-1/3 rounded-full bg-zinc-200" />
					<span className="fp-caret block h-3.5 w-0.5 bg-ink" />
				</span>
				<p className="mt-3 flex flex-wrap gap-1.5">
					<span className={PILL}>Brief</span>
					<span className={PILL}>Sources 16</span>
					<span className={PILL}>Rules 12/14</span>
				</p>
			</Live>
		</Sample>
	);
}

const AGENT_STEPS = [
	{ text: "Reading the page", tick: "fp-s1" },
	{ text: "Checking 21 AI searches", tick: "fp-s2" },
	{ text: "Writing suggestions", tick: "fp-s3" },
];

/** The content agent at work: its steps ticking off, its bar running, and where the draft will wait. */
function WriteAgent() {
	return (
		<Sample says="A sample of the content agent at work: it reads the page, checks 21 AI searches and writes suggestions for you to review.">
			<style>{PLAN_CSS}</style>
			<IntelStyles />
			<Live className={MINI}>
				<p className="flex items-center justify-between gap-2">
					<span className="flex items-center gap-2 text-[0.8125rem] leading-5 font-semibold text-ink">
						<Bot className="size-4" strokeWidth={1.75} />
						Content agent
					</span>
					<span className="flex gap-1">
						{[0, 1, 2].map((dot) => (
							<span key={dot} style={nth(dot)} className="fp-dot size-1.5 rounded-full bg-ink" />
						))}
					</span>
				</p>
				<ul className="mt-3 space-y-1.5">
					{AGENT_STEPS.map((step) => (
						<li key={step.text} className="flex items-center gap-2 text-[0.8125rem] leading-5 text-zinc-700">
							<span className={`${step.tick} grid size-4 place-items-center rounded-full bg-good text-white`}>
								<Check className="size-2.5" strokeWidth={3} />
							</span>
							{step.text}
						</li>
					))}
				</ul>
				<span className="mt-3 block h-1 overflow-hidden rounded-full bg-zinc-200">
					<span className="fp-prog block h-full rounded-full bg-ink" />
				</span>
				<p className="mt-3">
					<span className="rounded-full bg-amber-50 px-2 py-0.5 text-[0.75rem] leading-5 text-ink ring-1 ring-amber-200">
						Library › In review · 3 suggestions
					</span>
				</p>
			</Live>
		</Sample>
	);
}

const TASK = [
	{ name: "Owner", value: "Maya · Content" },
	{ name: "Measured by", value: "Citations, 30 days" },
	{ name: "Impact", value: "High · 12 prompts" },
];

/** A teammate's task in the Action Center, with its owner and how it is measured. */
function WriteTeam() {
	return (
		<Sample says="A sample Action Center task to rewrite a comparison page, owned by Maya and measured by citations.">
			<div className={MINI}>
				<p className="flex items-center justify-between gap-2">
					<span className="text-[0.8125rem] leading-5 font-semibold text-ink">Action AC-214</span>
					<span className="rounded-full bg-amber-50 px-2 py-0.5 text-[0.75rem] leading-5 text-ink ring-1 ring-amber-200">
						To do
					</span>
				</p>
				<p className="mt-2 truncate text-[0.8125rem] leading-5 font-medium text-ink">
					Rewrite /compare/{BRAND.toLowerCase()}-vs-{RIVALS[0].toLowerCase()}
				</p>
				<dl className="mt-2 space-y-1">
					{TASK.map((row) => (
						<div key={row.name} className="grid grid-cols-[6rem_minmax(0,1fr)] text-[0.8125rem] leading-5">
							<dt className="text-zinc-600">{row.name}</dt>
							<dd className="text-ink">{row.value}</dd>
						</div>
					))}
				</dl>
			</div>
		</Sample>
	);
}

const LIBRARY_TABS = [
	{ name: "All", count: 24 },
	{ name: "In review", count: 6 },
	{ name: "Ready", count: 4 },
	{ name: "Published", count: 9 },
	{ name: "Archived", count: 0 },
];

const STATUS_TONE: Record<string, string> = {
	"In review": "bg-amber-50 ring-amber-200",
	"Agent writing": "bg-white ring-zinc-200",
	Ready: "bg-green-50 ring-green-200",
	Published: "bg-paper-2 ring-zinc-200",
};

const LIBRARY_ROWS = [
	{
		title: "Best help desk for small teams",
		type: "Best-of list",
		method: "Optimize",
		by: "Agent",
		status: "In review",
	},
	{ title: "Help desk for clinics", type: "Use-case page", method: "Create", by: "Agent", status: "Agent writing" },
	{ title: `${BRAND} vs ${RIVALS[0]}`, type: "Comparison", method: "Create", by: "You", status: "Ready" },
	{ title: "Shared inbox for support teams", type: "Feature page", method: "Optimize", by: "You", status: "Published" },
];

const LIBRARY_GRID =
	"grid grid-cols-[minmax(0,1fr)_6.5rem] gap-3 md:grid-cols-[minmax(0,1.6fr)_7rem_4.5rem_4rem_6.5rem]";

/** The library: every page you and the agent wrote, with its type, method, author and status. */
function LibraryTable() {
	return (
		<Sample says="A sample library of 24 pages: six in review, four ready and nine published, with the four latest rows.">
			<div className={BOX}>
				<div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-4 py-4 sm:px-5">
					<div className="min-w-0">
						<p className={BOX_TITLE}>Library</p>
						<p className={`${BOX_META} mt-0.5`}>Everything you and the agent wrote or changed</p>
					</div>
					<span className={PILL}>Export</span>
				</div>
				<p className="flex flex-wrap gap-1 px-4 pt-3 text-[0.75rem] leading-5 sm:px-5">
					{LIBRARY_TABS.map((tab, index) => (
						<span
							key={tab.name}
							className={`rounded-md px-2.5 py-1 ${index === 0 ? "bg-paper-2 font-medium text-ink ring-1 ring-zinc-200" : "text-zinc-600"}`}
						>
							{tab.name} <span className="text-zinc-500">{tab.count}</span>
						</span>
					))}
				</p>
				<div className="px-4 pt-2 pb-2 sm:px-5">
					<p className={`${LIBRARY_GRID} ${CAPS} hidden border-b border-zinc-200 py-2 md:grid`}>
						<span>Content</span>
						<span>Type</span>
						<span>Method</span>
						<span>By</span>
						<span>Status</span>
					</p>
					<ul>
						{LIBRARY_ROWS.map((row) => (
							<li
								key={row.title}
								className={`${LIBRARY_GRID} items-center border-b border-zinc-200 py-3 text-[0.8125rem] leading-5 last:border-b-0`}
							>
								<span className="truncate font-medium text-ink">{row.title}</span>
								<span className={`${PILL} hidden w-fit md:block`}>{row.type}</span>
								<span className="hidden font-semibold text-ink md:block">{row.method}</span>
								<span className="hidden text-zinc-700 md:block">{row.by}</span>
								<span
									className={`w-fit rounded-full px-2 py-0.5 text-[0.75rem] leading-5 text-ink ring-1 ${STATUS_TONE[row.status]}`}
								>
									{row.status}
								</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</Sample>
	);
}

export const PLAN_FIGURES = {
	"signal-opportunity": signalOpportunity,
	"signal-drop": signalDrop,
	"signal-team": signalTeam,
	"write-me": WriteMe,
	"write-agent": WriteAgent,
	"write-team": WriteTeam,
	library: LibraryTable,
};
