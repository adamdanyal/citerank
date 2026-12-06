import type { ReactNode } from "react";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { toolsOnSale } from "@/data/product";
import { useListedPaths } from "@/lib/site-menu";
import { BENTO_CARD, CardLink, CardRows, Pills, PULSE_CSS } from "./bento";
import { usePhase } from "./moving";
import { SectionHeading } from "./ui";

const CSS = `
@keyframes bento-bar { from { transform: translateX(-45%); } }
@keyframes bento-line { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: no-preference) {
	[data-phase="run"] .bento-bar { animation: bento-bar 2.4s ease infinite alternate; }
	[data-phase="run"] .bento-line { stroke-dasharray: 1; animation: bento-line 4s ease infinite; }
}
${PULSE_CSS}`;

/* The sample brand's score on each AI tool. Only the tools running today get a row. */
const SCORES: Record<string, number> = {
	chatgpt: 58,
	"google-ai-overviews": 49,
	gemini: 46,
	"google-ai-mode": 46,
	"bing-ai-mode": 41,
};

const TOOL_ROWS = toolsOnSale()
	.flatMap((tool) => {
		const score = SCORES[tool.id];
		return score === undefined ? [] : [{ tool, score }];
	})
	.sort((a, b) => b.score - a.score);

const TRACK = "h-[7px] overflow-hidden rounded bg-zinc-200";

function VisibilityGraphic() {
	return (
		<div className="flex flex-col gap-[22px] lg:flex-row lg:items-center">
			<div className="relative mx-auto size-[118px] shrink-0 lg:mx-0">
				<svg viewBox="0 0 118 118" className="size-full -rotate-90" role="presentation">
					<circle cx="59" cy="59" r="52.5" className="fill-none stroke-zinc-200" strokeWidth={13} />
					<circle
						cx="59"
						cy="59"
						r="52.5"
						pathLength={100}
						strokeDasharray="48.9 100"
						className="fill-none stroke-blue-600"
						strokeWidth={13}
					/>
				</svg>
				<div className="absolute inset-0 flex flex-col items-center justify-center">
					<b className="text-[26px]/[1.2] font-bold tracking-[-0.02em] text-zinc-950 tabular-nums">48.9</b>
					<span className="text-[11px]/[1.3] text-zinc-500">#2 of 5</span>
				</div>
			</div>
			<div className="flex min-w-0 flex-1 flex-col gap-2">
				{TOOL_ROWS.map(({ tool, score }) => (
					<div
						key={tool.id}
						className="grid grid-cols-[110px_minmax(0,1fr)_40px] items-center gap-2.5 text-[12.5px]/[26px] text-zinc-950"
					>
						<span className="flex min-w-0 items-center gap-1.5">
							{tool.icon ? <AppLogo id={appIconId(tool.icon)} className="size-3.5" /> : null}
							{/* The mark beside it stands for the maker. */}
							<span className="truncate">{tool.label.replace(/^(Google|Microsoft) /, "")}</span>
						</span>
						<span className={TRACK}>
							<span className="bento-bar block h-full rounded bg-zinc-950" style={{ width: `${score}%` }} />
						</span>
						<span className="tabular-nums">{score}</span>
					</div>
				))}
			</div>
		</div>
	);
}

function MentionsGraphic() {
	const tool = TOOL_ROWS[0]?.tool.label;
	return (
		<>
			<p className="rounded-[14px] bg-zinc-100 p-3.5 text-sm/[1.55] text-zinc-950">
				“For beans roasted to order, <span className="rounded bg-blue-100 px-[3px] font-semibold">Brewline Coffee</span>{" "}
				is the one to try first…”
			</p>
			<Pills items={[{ label: "Positive", good: true }, { label: "#1 of 4" }, ...(tool ? [{ label: tool }] : [])]} />
		</>
	);
}

const SOURCES = [
	{ page: "beanbulletin.example/decaf…", count: 129 },
	{ page: "dailybrewnews.example/gifts…", count: 124 },
	{ page: "brewersforum.example/beans…", count: 118 },
];

function CitationsGraphic() {
	return (
		<div className="flex flex-col gap-[7px]">
			{SOURCES.map((source) => (
				<div
					key={source.page}
					className="flex justify-between gap-3 rounded-[9px] bg-zinc-100 px-2.5 py-2 text-[12.5px]/[26px] text-zinc-950"
				>
					<span className="truncate">{source.page}</span>
					<b className="font-semibold tabular-nums">{source.count}</b>
				</div>
			))}
		</div>
	);
}

function EditorGraphic() {
	return (
		<div className="rounded-[14px] bg-zinc-50 px-3.5 py-3 text-[13px]/[1.5] ring-1 ring-zinc-200 ring-inset">
			<p className="text-zinc-500 line-through decoration-red-500">Low-acid coffee is coffee with less acid.</p>
			<p className="text-zinc-950">
				<span className="rounded bg-blue-100 box-decoration-clone px-[3px]">
					Low-acid coffee is gentle on a sensitive stomach when the beans are roasted dark.
				</span>
			</p>
			<div className="mt-2.5 flex items-center justify-between gap-2.5 text-xs text-zinc-500">
				<span>Content agent · 3 suggestions</span>
				<b className="flex h-[26px] items-center rounded-lg bg-blue-600 px-2.5 font-semibold text-white">Accept</b>
			</div>
		</div>
	);
}

const TRAFFIC = [
	{ value: "707", label: "AI visits" },
	{ value: "20", label: "orders" },
	{ value: "$654", label: "revenue" },
];

function TrafficGraphic() {
	return (
		<>
			<svg viewBox="0 0 300 80" preserveAspectRatio="none" className="block h-20 w-full" role="presentation">
				<path
					d="M0 69 L30 63 L60 66 L90 56 L120 59 L150 47 L180 49 L210 37 L240 31 L270 20 L300 9"
					pathLength={1}
					className="bento-line fill-none stroke-zinc-950"
					strokeWidth={2.2}
				/>
			</svg>
			<div className="mt-1.5 flex gap-[18px]">
				{TRAFFIC.map((figure) => (
					<div key={figure.label} className="text-xs/[26px] text-zinc-500">
						<b className="block text-[22px]/[26px] font-semibold text-zinc-950 tabular-nums">{figure.value}</b>
						{figure.label}
					</div>
				))}
			</div>
		</>
	);
}

const BOARD = [
	{ name: "Northbound Roasters", score: 65.8 },
	{ name: "Brewline Coffee", score: 48.9, own: true },
	{ name: "Kettle & Crate", score: 47.4 },
	{ name: "Morning Ritual Co.", score: 33.3 },
	{ name: "Daybreak Beans", score: 24.8 },
];

function CompetitorsGraphic() {
	return (
		<div className="grid grid-cols-[auto_auto_minmax(40px,1fr)_auto] items-center gap-x-2.5 gap-y-2 text-[12.5px]/[26px] text-zinc-950">
			{BOARD.map((brand, index) => (
				<div key={brand.name} className="contents">
					<span className="text-zinc-500 tabular-nums">{index + 1}</span>
					<span className={`flex min-w-0 items-center gap-1.5 ${brand.own ? "font-semibold" : ""}`}>
						<span className="truncate">{brand.name}</span>
						{brand.own ? (
							<span className="rounded bg-blue-600 px-1.5 text-[10.5px]/[18px] font-semibold text-white">You</span>
						) : null}
					</span>
					<span className={TRACK}>
						<span
							className={`block h-full rounded ${brand.own ? "bg-blue-600" : "bg-zinc-950"}`}
							style={{ width: `${brand.score}%` }}
						/>
					</span>
					<span className="tabular-nums">{brand.score}</span>
				</div>
			))}
		</div>
	);
}

interface Module {
	question: string;
	name: string;
	body: string;
	/** The feature page that goes into the screen. */
	href: string;
	/** How many of the grid's six columns the card takes on a wide screen. */
	span: string;
	graphic: ReactNode;
}

const MODULES: Module[] = [
	{
		question: "Are we being named?",
		name: "Visibility",
		body: "Your score, your share of voice and your place among competitors, for each AI tool.",
		href: "/features/answer-engine-insights",
		span: "lg:col-span-4",
		graphic: <VisibilityGraphic />,
	},
	{
		question: "What does AI say about us?",
		name: "Mentions",
		body: "The exact words, the tone, your place.",
		href: "/features/ai-brand-mentions-sentiment",
		span: "lg:col-span-2",
		graphic: <MentionsGraphic />,
	},
	{
		question: "Whose pages does AI quote?",
		name: "Citations",
		body: "The sites and pages behind an answer.",
		href: "/features/citations-monitoring",
		span: "lg:col-span-2",
		graphic: <CitationsGraphic />,
	},
	{
		question: "What should the page say?",
		name: "Content editor",
		body: "An AI agent writes the page from your questions and the pages AI quotes. You accept each change.",
		href: "/features/agentic-content-editor",
		span: "lg:col-span-2",
		graphic: <EditorGraphic />,
	},
	{
		question: "Do AI answers bring visitors?",
		name: "AI traffic",
		body: "Visits, orders and revenue from AI tools.",
		href: "/features/ai-traffic-analytics",
		span: "lg:col-span-2",
		graphic: <TrafficGraphic />,
	},
	{
		question: "Who is named instead of us?",
		name: "Competitors",
		body: "Each rival's score beside yours, the questions they win and the gap.",
		href: "/features/competitor-tracking-benchmarking",
		span: "lg:col-span-2",
		graphic: <CompetitorsGraphic />,
	},
	{
		question: "Which questions are we missing?",
		name: "Opportunities",
		body: "Questions you do not follow yet, how often they are asked and who leads.",
		href: "/features/content-intelligence-optimization",
		span: "lg:col-span-2",
		graphic: (
			<CardRows
				rows={[
					{
						title: "Whole bean coffee",
						facts: ["2 questions", "2,400–9,800/mo", "Northbound Roasters leads"],
						tag: "Track 2",
					},
					{
						title: "Coffee subscriptions",
						facts: ["3 questions", "1,310–5,280/mo", "Kettle & Crate leads"],
						tag: "Track 3",
					},
				]}
			/>
		),
	},
	{
		question: "What do we do today?",
		name: "Action list",
		body: "Changes become a short ranked list. Each action names its page and fix.",
		href: "/features/ai-search-actions-kpis-action-center",
		span: "lg:col-span-2",
		graphic: (
			<CardRows
				rows={[
					{
						title: "Write a low-acid guide",
						facts: ["High priority", "1 question", "agent drafting"],
						tag: "In progress",
					},
					{
						title: "Ask cited sites for a link",
						facts: ["Medium", "1 source", "11 steps"],
						tag: "To do",
						quiet: true,
					},
				]}
			/>
		),
	},
];

export function Modules() {
	const listed = useListedPaths();
	const { ref, phase } = usePhase<HTMLUListElement>({ threshold: 0 });
	return (
		<section id="product" className="border-t border-zinc-200/80 bg-zinc-50/70">
			<style>{CSS}</style>
			<div className="mx-auto max-w-6xl px-4 pt-20 md:px-6 lg:pt-28">
				<SectionHeading
					title="Each screen answers one question"
					lede="Eight screens share the same data, so a number on one always matches the number on the next."
				/>
				<ul ref={ref} data-phase={phase} className="mt-14 grid gap-3.5 lg:grid-cols-6">
					{MODULES.map((module) => (
						<li key={module.name} className={`min-w-0 ${BENTO_CARD} ${module.span}`}>
							<CardLink href={module.href} listed={listed(module.href)}>
								{module.name}
							</CardLink>
							<h3 className="mt-2 py-[5px] text-[19px]/[1.3] font-semibold tracking-[-0.02em] text-zinc-950">
								{module.question}
							</h3>
							<p className="text-pretty text-sm/[1.55] text-zinc-700">{module.body}</p>
							<div aria-hidden="true" className="mt-2">
								{module.graphic}
							</div>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
