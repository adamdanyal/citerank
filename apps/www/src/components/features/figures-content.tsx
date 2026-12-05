import { BOX, BOX_META, BOX_TITLE, CAPS, Sample, UP } from "./figures";
import { after, LiveDot, MotionStyles } from "./figures-motion";
import { Live } from "./parts";
import { BRAND, QUESTION, RIVALS } from "./sample";

const HEAD = "flex items-start justify-between gap-4 border-b border-zinc-200 px-4 py-4 sm:px-5";
const TAG =
	"w-fit rounded-md bg-paper-2 px-2 py-0.5 text-[0.75rem] leading-5 font-medium text-zinc-700 ring-1 ring-zinc-200";

const PLAN = [
	{
		page: `/${QUESTION.replaceAll(" ", "-")}`,
		action: "Create",
		why: `${RIVALS[0]} leads · 2,400 a month`,
		who: "Agent",
	},
	{ page: "/pricing", action: "Improve", why: "Lost 3 citations this week", who: "You" },
	{ page: "/compare/queueloft", action: "Protect", why: "Cited on 9 questions", who: "Team" },
	{ page: "/help-desk-for-startups", action: "Create", why: "No page answers 4 questions", who: "Agent" },
	{ page: "/features/shared-inbox", action: "Improve", why: "Low quality score · 58", who: "You" },
];

/** The content plan: each page to create, improve or protect, with the reason and who is on it. */
function ContentPlan() {
	return (
		<Sample
			says={`A sample content plan for ${BRAND}: five pages to create, improve or protect, each with its reason.`}
		>
			<MotionStyles />
			<Live className={BOX}>
				<div className={HEAD}>
					<div>
						<p className={BOX_TITLE}>Content plan</p>
						<p className={`${BOX_META} mt-0.5`}>{BRAND} · this month</p>
					</div>
					<p className={`${BOX_META} flex items-center gap-2`}>
						<LiveDot />
						Updated today
					</p>
				</div>
				<ul className="px-4 pb-2 sm:px-5">
					{PLAN.map((row, index) => (
						<li
							key={row.page}
							style={after(index * 0.25)}
							className="cx-row grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 border-b border-zinc-200 py-3 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_5.5rem_3.5rem]"
						>
							<span className="min-w-0">
								<span className="block truncate text-[0.8125rem] leading-5 font-semibold text-ink">{row.page}</span>
								<span className={`${BOX_META} block truncate`}>{row.why}</span>
							</span>
							<span className={TAG}>{row.action}</span>
							<span className="hidden sm:block">
								<span
									className={`rounded-md px-2 py-0.5 text-[0.75rem] leading-5 ${row.who === "Agent" ? "cx-who bg-ink text-paper" : "text-zinc-600"}`}
								>
									{row.who}
								</span>
							</span>
						</li>
					))}
				</ul>
			</Live>
		</Sample>
	);
}

const OUTLINE = [
	"What a help desk does for a small team",
	"The five features that matter most",
	`${BRAND}, ${RIVALS[0]} and ${RIVALS[1]} side by side`,
	"What each plan costs",
	"How to choose in one afternoon",
];

/** A brief: the sources AI cites for the question, and the outline the page will follow. */
function Brief() {
	return (
		<Sample says={`A sample brief for the page “${QUESTION}”: four cited sources and a five-part outline.`}>
			<MotionStyles />
			<Live className={BOX}>
				<div className={HEAD}>
					<div className="min-w-0">
						<p className={BOX_TITLE}>Brief</p>
						<p className={`${BOX_META} mt-0.5 truncate`}>{QUESTION}</p>
					</div>
				</div>
				<div className="grid grid-cols-[minmax(0,1fr)] gap-4 p-4 sm:grid-cols-2 sm:p-5">
					<div>
						<p className={CAPS}>Sources AI cites</p>
						<ul className="mt-2 flex flex-wrap gap-1.5">
							{["g2.com", "reddit.com", "youtube.com", "techradar.com"].map((source) => (
								<li key={source} className={TAG}>
									{source}
								</li>
							))}
						</ul>
						<p className={`${CAPS} mt-4`}>Brand facts</p>
						<p className="mt-2 text-[0.8125rem] leading-5 text-zinc-700">Free plan up to 3 agents · from $19 a seat</p>
						<p className="mt-1 text-[0.8125rem] leading-5 text-zinc-600">[Your launch year]</p>
					</div>
					<div>
						<p className={CAPS}>Outline</p>
						<ol className="mt-2 space-y-1.5">
							{OUTLINE.map((part, index) => (
								<li
									key={part}
									style={index < 4 ? after(index * 2) : undefined}
									className={`flex gap-2 rounded-lg bg-paper-2 px-2.5 py-1.5 text-[0.8125rem] leading-5 text-zinc-700 ring-1 ring-zinc-200 ${index < 4 ? "cx-hi" : ""}`}
								>
									<span className="font-mono text-zinc-500">H2</span>
									{part}
								</li>
							))}
						</ol>
					</div>
				</div>
			</Live>
		</Sample>
	);
}

const SCORES = [
	{ name: "Readability", value: 84 },
	{ name: "E-E-A-T", value: 72 },
	{ name: "Trust", value: 78 },
];

const TODOS = [
	{ name: "Fill in 1 bracketed fact", done: false },
	{ name: "Name a reviewer", done: false },
	{ name: "Add article markup", done: true },
	{ name: "Link the 4 cited sources", done: true },
];

/** The quality check: three scores and what is still open before the page goes out. */
function Quality() {
	return (
		<Sample says="A sample quality check: readability 84, E-E-A-T 72 and trust 78, with two to-dos left open.">
			<MotionStyles />
			<Live className={BOX}>
				<div className={HEAD}>
					<div>
						<p className={BOX_TITLE}>Quality</p>
						<p className={`${BOX_META} mt-0.5`}>2 to-dos left</p>
					</div>
					<span className="cx-btn rounded-lg bg-ink px-2.5 py-1 text-[0.75rem] leading-5 font-medium text-paper">
						Hand to the agent
					</span>
				</div>
				<div className="p-4 sm:p-5">
					<ul className="space-y-3">
						{SCORES.map((score) => (
							<li
								key={score.name}
								className="grid grid-cols-[6rem_minmax(0,1fr)_2rem] items-center gap-3 text-[0.8125rem] leading-5"
							>
								<span className="text-zinc-700">{score.name}</span>
								<span className="h-1.5 overflow-hidden rounded-full bg-paper-2">
									<span style={{ width: `${score.value}%` }} className="block h-full rounded-full bg-ink" />
								</span>
								<span className="text-right font-semibold text-ink tabular-nums">{score.value}</span>
							</li>
						))}
					</ul>
					<p className={`${CAPS} mt-5`}>Before you publish</p>
					<ul className="mt-2 space-y-1.5">
						{TODOS.map((todo) => (
							<li key={todo.name} className="flex items-center gap-2 text-[0.8125rem] leading-5">
								<span
									className={`grid size-4 place-items-center rounded-full ring-1 ${todo.done ? "bg-ink text-paper ring-ink" : "ring-zinc-300"}`}
								>
									{todo.done ? "✓" : ""}
								</span>
								<span className={todo.done ? "text-zinc-500 line-through" : "text-ink"}>{todo.name}</span>
							</li>
						))}
					</ul>
				</div>
			</Live>
		</Sample>
	);
}

const SHIPPED = [
	{
		page: `/${QUESTION.replaceAll(" ", "-")}`,
		bot: "Read by AI bots after 2 days",
		change: "+12 citations",
		trend: "M0 20 L25 19 L50 17 L75 18 L100 13 L125 11 L150 8 L175 5 L200 2",
	},
	{
		page: "/pricing",
		bot: "Read by AI bots after 1 day",
		change: "+3 citations",
		trend: "M0 19 L25 18 L50 18 L75 15 L100 14 L125 10 L150 9 L175 6 L200 3",
	},
	{
		page: "/compare/queueloft",
		bot: "Read by AI bots after 4 days",
		change: "+5 mentions",
		trend: "M0 20 L25 18 L50 19 L75 16 L100 15 L125 12 L150 10 L175 9 L200 6",
	},
];

/** What shipped pages did: when AI bots first read each one, and what moved in AI answers. */
function Impact() {
	return (
		<Sample says="A sample of three published pages, each with when AI bots first read it and what moved in AI answers.">
			<MotionStyles />
			<Live className={BOX}>
				<div className={HEAD}>
					<div>
						<p className={BOX_TITLE}>Shipped this month</p>
						<p className={`${BOX_META} mt-0.5`}>3 pages</p>
					</div>
					<p className={`${BOX_META} flex items-center gap-2`}>
						<LiveDot />
						Tracking since publish
					</p>
				</div>
				<ul className="px-4 pb-2 sm:px-5">
					{SHIPPED.map((row) => (
						<li
							key={row.page}
							className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 border-b border-zinc-200 py-3 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_5rem_auto]"
						>
							<span className="min-w-0">
								<span className="block truncate text-[0.8125rem] leading-5 font-semibold text-ink">{row.page}</span>
								<span className={`${BOX_META} block`}>{row.bot}</span>
							</span>
							<svg
								aria-hidden="true"
								viewBox="0 0 200 22"
								preserveAspectRatio="none"
								className="hidden h-[22px] w-full sm:block"
							>
								<path d={row.trend} className="cx-draw fill-none stroke-good" strokeWidth={1.6} />
							</svg>
							<span className={`shrink-0 text-[0.8125rem] leading-5 font-semibold tabular-nums ${UP}`}>
								{row.change}
							</span>
						</li>
					))}
				</ul>
			</Live>
		</Sample>
	);
}

const STEPS = [
	{
		name: "Plan",
		text: "A brief sets the outline and the questions the page must answer, from the sources AI already cites.",
	},
	{
		name: "Write",
		text: "The agent drafts, or you write with its help beside the page, and each change waits for you.",
	},
	{ name: "Prove", text: "Once the page is out, see when AI bots read it and what changed in AI answers." },
];

/* The three steps of the editor, each card ending on a bar that fills in turn, one card after another. */
function EditorSteps() {
	return (
		<Live>
			<MotionStyles />
			<ol className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{STEPS.map((step, index) => (
					<li
						key={step.name}
						className="flex min-w-0 flex-col rounded-card bg-white p-6 shadow-lift ring-1 ring-zinc-200 sm:p-7"
					>
						<span aria-hidden="true" className="font-mono text-[0.75rem] font-medium tracking-wide text-zinc-600">
							{String(index + 1).padStart(2, "0")}
						</span>
						<h3 className="mt-4 font-heading text-[1.1875rem] leading-[1.3] text-ink">{step.name}</h3>
						<p className="mt-2.5 flex-1 text-[0.9375rem] leading-[1.6] text-pretty text-zinc-600">{step.text}</p>
						<span aria-hidden="true" className="mt-6 block h-1 overflow-hidden rounded-full bg-paper-2">
							<span style={after(index * 3)} className="cx-step block h-full rounded-full bg-ink" />
						</span>
					</li>
				))}
			</ol>
		</Live>
	);
}

export const CONTENT_FIGURES = {
	"content-plan": ContentPlan,
	brief: Brief,
	quality: Quality,
	impact: Impact,
	"editor-steps": EditorSteps,
};
