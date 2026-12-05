import { Copy } from "lucide-react";
import { Fragment } from "react";
import { BOX, BOX_META, BOX_PAD, BOX_TITLE, CAPS, Sample } from "./figures";
import { Live, nth } from "./parts";
import { BRAND } from "./sample";

/* Bars that ease between most and all of their length, and a line that draws itself and back, both only while on screen. */
const AUDIT_CSS = `
.fa-bars{transform-origin:left center}
@keyframes fa-bars{from{transform:scaleX(.8)}to{transform:none}}
@keyframes fa-line{from{stroke-dashoffset:1200}to{stroke-dashoffset:0}}
@media (prefers-reduced-motion: no-preference){
[data-fx="loop"] .fa-bars{animation:fa-bars 3s ease-in-out infinite alternate}
[data-fx="loop"] .fa-line{animation:fa-line 4s ease-in-out infinite alternate}
}
`;

function AuditStyles() {
	return <style>{AUDIT_CSS}</style>;
}

type Priority = "High" | "Medium" | "Low";

interface Fix {
	priority: Priority;
	area: string;
	issue: string;
	draft: string;
	code?: boolean;
}

const PLACEHOLDER = /(\[[a-z][a-z ]*\])/;

/* A draft with each part only the brand knows set apart, as the report marks it. */
function Draft({ text }: { text: string }) {
	const parts = text.split(PLACEHOLDER);
	return (
		<>
			{parts.map((part, index) => {
				const at = parts.slice(0, index).join("").length;
				return PLACEHOLDER.test(part) ? (
					<mark key={at} className="rounded-sm bg-amber-100 px-0.5 text-ink">
						{part}
					</mark>
				) : (
					<Fragment key={at}>{part}</Fragment>
				);
			})}
		</>
	);
}

/** One written fix from an audit report: its priority, the check, what is wrong and the text to paste. */
function FixCard({ fix }: { fix: Fix }) {
	const high = fix.priority === "High";
	const asks = PLACEHOLDER.test(fix.draft);
	return (
		<Sample says={`A sample ${fix.priority.toLowerCase()} priority fix for ${fix.area}: ${fix.issue}`}>
			<div className={`${BOX} ${BOX_PAD} flex h-full flex-col`}>
				<p className="flex flex-wrap items-center justify-between gap-2">
					<span
						className={`rounded-full px-2.5 py-1 text-[0.75rem] leading-4 font-semibold ${high ? "bg-ink text-white" : "bg-paper-2 text-zinc-700 ring-1 ring-zinc-200"}`}
					>
						{fix.priority} priority
					</span>
					<span className={CAPS}>{fix.area}</span>
				</p>
				<p className="mt-3 text-[0.8125rem] leading-5 text-zinc-700">{fix.issue}</p>
				<div className="group/copy relative mt-3 flex-1 rounded-lg bg-paper-2 p-3.5 pr-12 ring-1 ring-zinc-200">
					<p
						className={`font-mono text-[0.75rem] leading-[1.6] break-words text-ink ${fix.code ? "whitespace-pre-wrap" : ""}`}
					>
						<Draft text={fix.draft} />
					</p>
					<span className="absolute top-2.5 right-2.5 grid size-7 place-items-center rounded-md bg-white text-zinc-600 ring-1 ring-zinc-200">
						<Copy className="size-3.5" strokeWidth={1.75} />
					</span>
					<span className="pointer-events-none absolute top-11 right-2.5 rounded bg-ink px-1.5 py-0.5 text-[0.6875rem] leading-4 text-white opacity-0 transition-opacity duration-150 group-hover/copy:opacity-100">
						Copy
					</span>
				</div>
				{asks ? (
					<p className={`${BOX_META} mt-3 flex items-center gap-2`}>
						<span className="size-2 rounded-sm bg-amber-200" />
						Your input needed
					</p>
				) : null}
			</div>
		</Sample>
	);
}

const FIXES: Record<string, Fix> = {
	heading: {
		priority: "High",
		area: "Structure · H1",
		issue: "The H1 does not say which question the page answers.",
		draft: "Help desk software for small teams: how to choose one in a week",
	},
	evidence: {
		priority: "Medium",
		area: "E-E-A-T · First-person evidence",
		issue: "No sentence says what your own team tried or found.",
		draft: `We moved [customer name] to ${BRAND} in two weeks, and their first replies now go out in [your result].`,
	},
	schema: {
		priority: "Medium",
		area: "Structure · FAQ schema",
		issue: "The questions on the page carry no FAQ markup.",
		code: true,
		draft: `{
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "Is ${BRAND} free for small teams?"
  }]
}`,
	},
	sources: {
		priority: "Low",
		area: "Authority · Outbound links",
		issue: "The page makes claims without linking to any source.",
		draft:
			"Link the reply-time figure to the study it comes from, and add one line quoting a support lead by name and role.",
	},
};

const fixFigure = (key: keyof typeof FIXES) => () => <FixCard fix={FIXES[key] as Fix} />;

const COMPARE = [
	{ name: "Structure", scores: [72, 84, 91] },
	{ name: "Content", scores: [77, 88, 94] },
	{ name: "Authority", scores: [44, 79, 92] },
	{ name: "E-E-A-T", scores: [59, 82, 89] },
	{ name: "Trust", scores: [93, 96, 98] },
];
const COMPARED = ["Your page", "A rival's page", "A page AI cites"];
const COMPARE_GRID =
	"grid grid-cols-[4.75rem_repeat(3,minmax(0,1fr))] gap-x-3 sm:grid-cols-[7rem_repeat(3,minmax(0,1fr))] sm:gap-x-6";

/** Three audits side by side, category by category, each score over its bar. */
function AuditCompare() {
	return (
		<Sample
			says={`A sample of three audits side by side: your page scores 44 on authority, a rival's page 79 and a page AI cites 92.`}
		>
			<AuditStyles />
			<Live className={`${BOX} px-4 py-2 sm:px-6`}>
				<p className={`${COMPARE_GRID} ${CAPS} py-3`}>
					<span>Category</span>
					{COMPARED.map((name) => (
						<span key={name}>{name}</span>
					))}
				</p>
				<ul>
					{COMPARE.map((row) => (
						<li key={row.name} className={`${COMPARE_GRID} items-center border-t border-zinc-200 py-3.5`}>
							<span className="text-[0.8125rem] leading-5 text-zinc-700">{row.name}</span>
							{row.scores.map((score, index) => (
								<span key={COMPARED[index]} className="min-w-0">
									<span className="block text-[0.9375rem] leading-5 font-semibold text-ink tabular-nums">{score}</span>
									<span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-paper-2">
										<span
											style={{ ...nth(index), width: `${score}%` }}
											className={`fa-bars block h-full rounded-full ${index === 0 ? "bg-rust" : "bg-ink"}`}
										/>
									</span>
								</span>
							))}
						</li>
					))}
				</ul>
			</Live>
		</Sample>
	);
}

const TREND = [48, 50, 49, 53, 55, 54, 58, 61, 60, 64, 67, 69];
const CATEGORIES = [
	{ name: "Structure", score: 72 },
	{ name: "Content", score: 77 },
	{ name: "Authority", score: 44 },
	{ name: "E-E-A-T", score: 59 },
	{ name: "Trust", score: 93 },
];

function trendPath(): string {
	const step = 100 / (TREND.length - 1);
	return `M ${TREND.map((score, index) => `${(index * step).toFixed(1)},${(100 - (score - 40) * 2).toFixed(1)}`).join(" L ")}`;
}

/** The site score over 90 days beside each category's score out of 100. */
function AuditTrend() {
	return (
		<Sample
			says="A sample site score that climbs from 48 to 69 over 90 days, beside five category scores from 44 for authority to 93 for trust."
			className="rounded-[1.25rem] bg-paper-2 p-2.5 ring-1 ring-zinc-200 sm:p-3"
			inner="grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
		>
			<AuditStyles />
			<Live className={`${BOX} ${BOX_PAD} flex flex-col`}>
				<p className="flex items-center justify-between gap-3">
					<span className={BOX_TITLE}>Score over time</span>
					<span className={BOX_META}>Last 90 days</span>
				</p>
				<div className="relative mt-5 min-h-48 flex-1 border-b border-l border-zinc-200 bg-[repeating-linear-gradient(to_top,transparent_0,transparent_43px,rgb(24_24_27/0.06)_44px)]">
					<svg
						aria-hidden="true"
						viewBox="0 0 100 100"
						preserveAspectRatio="none"
						className="absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] overflow-visible"
					>
						<path
							d={trendPath()}
							fill="none"
							vectorEffect="non-scaling-stroke"
							strokeDasharray="1200"
							className="fa-line stroke-rust"
							strokeWidth="3"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</div>
			</Live>
			<ul className="grid gap-2">
				{CATEGORIES.map((row) => (
					<li key={row.name} className={`${BOX} px-4 py-3`}>
						<p className="flex items-center justify-between gap-3 text-[0.8125rem] leading-5">
							<span className="font-semibold text-ink">{row.name}</span>
							<span className="text-zinc-600 tabular-nums">{row.score}/100</span>
						</p>
						<span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-paper-2">
							<span style={{ width: `${row.score}%` }} className="block h-full rounded-full bg-ink" />
						</span>
					</li>
				))}
			</ul>
		</Sample>
	);
}

export const AUDIT_FIGURES = {
	"fix-heading": fixFigure("heading"),
	"fix-evidence": fixFigure("evidence"),
	"fix-schema": fixFigure("schema"),
	"fix-sources": fixFigure("sources"),
	"audit-compare": AuditCompare,
	"audit-trend": AuditTrend,
};
