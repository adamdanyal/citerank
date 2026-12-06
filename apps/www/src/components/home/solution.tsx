import { Link } from "@tanstack/react-router";
import { cloudSignupUrl } from "@workspace/config/referrals";
import { ArrowRight, Check } from "lucide-react";
import type { CSSProperties } from "react";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { ENTRY_PLAN, toolsOnSale } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { TRIAL_BUTTON } from "@/lib/sign-up";
import { usePhase } from "./moving";
import { SectionHeading } from "./ui";

const FROM = "marketing-page-cta";

/* Each step is one ticked line on the page, so its text opens with its name. */
export const SOLUTION_STEPS = [
	{ title: "Find the questions", body: "Find the questions your buyers ask AI tools." },
	{ title: "Track the answers", body: "Track the answers every day, on every AI tool in your plan." },
	{ title: "Do the work", body: "Do the work: our AI agents write or update the page, and you approve it." },
];

const BRAND = "Brewline Coffee";
const RIVAL = "Northbound Roasters";
const QUESTION = "Best coffee for small offices";
const DAYS = 30;

type Tone = "Positive" | "Neutral";

/* One made-up month on one question: of the answers each AI tool gave, one a day, how many named the sample brand, how many named its rival, and the tone of what was said. */
const SAMPLE: Record<string, { named: number; rivalNamed: number; tone: Tone }> = {
	chatgpt: { named: 26, rivalNamed: 21, tone: "Positive" },
	gemini: { named: 25, rivalNamed: 20, tone: "Positive" },
	"google-ai-overviews": { named: 23, rivalNamed: 21, tone: "Neutral" },
	"google-ai-mode": { named: 24, rivalNamed: 17, tone: "Positive" },
	"bing-ai-mode": { named: 22, rivalNamed: 19, tone: "Neutral" },
	"meta-ai": { named: 18, rivalNamed: 19, tone: "Neutral" },
};

const share = (named: number, answers: number) => Math.round((named / answers) * 100);

const ROWS = toolsOnSale().flatMap((tool) => {
	const month = SAMPLE[tool.id];
	if (!month) return [];
	const you = share(month.named, DAYS);
	const rival = share(month.rivalNamed, DAYS);
	// The mark beside a name stands for its maker, and the full name would be cut short on a phone.
	const maker = tool.label.startsWith("Google ") ? "Google " : "";
	return [{ tool, maker, name: tool.label.slice(maker.length), ...month, you, rival, lead: you - rival }];
});
const ANSWERS = ROWS.length * DAYS;
const YOU = share(
	ROWS.reduce((sum, row) => sum + row.named, 0),
	ANSWERS,
);
const THEM = share(
	ROWS.reduce((sum, row) => sum + row.rivalNamed, 0),
	ANSWERS,
);
const AHEAD = ROWS.filter((row) => row.lead > 0).length;

// Everything here moves by transform or opacity alone, and at rest the card is complete: full bars, no glow.
const css = `
.sol-fill { transform-origin: left center; }
@keyframes sol-grow { 0% { transform: scaleX(0.35); } 12%, 100% { transform: scaleX(1); } }
@keyframes sol-sweep { 0%, 12%, 100% { opacity: 0; } 4%, 8% { opacity: 1; } }
@keyframes sol-ping { 0% { opacity: 0.5; transform: scale(1); } 70%, 100% { opacity: 0; transform: scale(3); } }
@keyframes sol-halo { 0% { opacity: 0.35; transform: scale(1); } 70% { opacity: 0; transform: scale(1.08, 1.36); } 100% { opacity: 0; transform: scale(1); } }
@keyframes sol-shine { 0%, 60% { transform: translateX(-130%); } 100% { transform: translateX(345%); } }
[data-phase="run"] .sol-fill { animation: sol-grow 12s ease-in-out infinite; }
[data-phase="run"] .sol-sweep { animation: sol-sweep 12s ease-in-out infinite; animation-delay: calc(var(--row) * 1.5s); }
[data-phase="run"] .sol-ping { animation: sol-ping 2s ease-out infinite; }
[data-phase="run"] .sol-halo { animation: sol-halo 2.6s ease-out infinite; }
[data-phase="run"] .sol-shine { animation: sol-shine 3.2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .sol-fill, .sol-sweep, .sol-ping, .sol-halo, .sol-shine { animation: none !important; } }
`;

const TAG =
	"inline-flex items-center rounded-full px-[9px] py-[3px] text-[11.5px]/[1.6] font-medium whitespace-nowrap ring-1";
const TONE_TAG: Record<Tone, string> = {
	Positive: "bg-good-tint text-good ring-good/25",
	Neutral: "bg-white text-zinc-700 ring-zinc-200",
};

function QuestionCard() {
	return (
		<div
			role="img"
			aria-label={`A sample result for one question on ${ROWS.length} AI tools: ${BRAND} is named in ${YOU}% of the answers and ${RIVAL} in ${THEM}%.`}
			className="overflow-hidden rounded-[18px] bg-white shadow-[0_24px_60px_-34px_rgb(26_25_23/0.3)] ring-1 ring-zinc-200"
		>
			<div className="flex items-start justify-between gap-3 border-b border-zinc-200 px-[18px] py-4">
				<div className="min-w-0">
					<p className="text-sm/6 font-semibold text-zinc-950">{QUESTION}</p>
					<p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs/5 text-zinc-600">
						<span className={`${TAG} bg-white text-zinc-700 ring-zinc-200`}>Comparison</span>
						<span className="whitespace-nowrap">
							{ROWS.length} AI tools · {ANSWERS} answers
						</span>
					</p>
				</div>
				<div className="flex gap-2.5 text-right sm:shrink-0 sm:gap-4">
					<p>
						<span className="block text-[11px] text-zinc-600">You</span>
						<b className="text-lg font-bold tracking-[-0.3px] text-blue-700 tabular-nums">{YOU}%</b>
					</p>
					<p>
						<span className="block text-[11px] text-zinc-600">{RIVAL}</span>
						<b className="text-lg font-bold tracking-[-0.3px] text-zinc-950 tabular-nums">{THEM}%</b>
					</p>
				</div>
			</div>

			<div className="px-2.5 pt-1.5 pb-2.5">
				{ROWS.map((row, index) => (
					<div
						key={row.tool.id}
						className="relative grid grid-cols-[minmax(0,7.5rem)_minmax(2.5rem,1fr)_2.5rem] items-center gap-2.5 px-2 py-2.5 text-[13px]/[21px] sm:grid-cols-[10rem_minmax(0,1fr)_3.375rem_4.625rem] sm:gap-3"
					>
						<span
							className="sol-sweep absolute inset-0 rounded-[10px] bg-zinc-100 opacity-0"
							style={{ "--row": index } as CSSProperties}
						/>
						<span className="relative flex min-w-0 items-center gap-2 font-medium text-zinc-950">
							{row.tool.icon ? <AppLogo id={appIconId(row.tool.icon)} className="size-4" /> : null}
							<span className="truncate">
								{row.maker ? <span className="max-sm:hidden">{row.maker}</span> : null}
								{row.name}
							</span>
						</span>
						<span
							title={`You ${row.you}% · ${RIVAL} ${row.rival}%`}
							className="relative h-[7px] overflow-hidden rounded bg-zinc-200"
						>
							<span
								className="sol-fill absolute inset-y-0 left-0 rounded bg-blue-600"
								style={{ width: `${row.you}%` }}
							/>
							<span
								className={`absolute inset-y-0 w-0.5 rounded-[1px] ${row.lead > 0 ? "bg-white" : "bg-zinc-500"}`}
								style={{ left: `${row.rival}%` }}
							/>
						</span>
						<span
							className={`relative text-right text-[12.5px] font-semibold tabular-nums ${row.lead > 0 ? "text-good" : "text-red-600"}`}
						>
							{row.lead > 0 ? "+" : "−"}
							{Math.abs(row.lead)}
						</span>
						<span className={`${TAG} ${TONE_TAG[row.tone]} relative justify-self-end max-sm:hidden`}>{row.tone}</span>
					</div>
				))}
			</div>

			<div className="flex flex-wrap items-center justify-between gap-x-2.5 gap-y-0.5 border-t border-zinc-200 bg-zinc-50 px-[18px] py-3 text-xs/5 whitespace-nowrap text-zinc-600">
				<span className="flex items-center gap-1.5">
					<span className="relative size-[7px] shrink-0">
						<span className="sol-ping absolute inset-0 rounded-full bg-blue-600 opacity-0" />
						<span className="absolute inset-0 rounded-full bg-blue-600" />
					</span>
					Updated 2 hours ago
				</span>
				<span>
					Ahead on{" "}
					<b className="font-semibold text-zinc-950">
						{AHEAD} of {ROWS.length}
					</b>{" "}
					AI tools
				</span>
			</div>
		</div>
	);
}

const BUTTON =
	"inline-flex h-12 items-center justify-center gap-2 rounded-lg px-[18px] text-[15px] font-medium leading-none whitespace-nowrap transition duration-200 hover:-translate-y-px motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export function Solution() {
	const { ref, phase } = usePhase<HTMLDivElement>();
	return (
		<section id="how-it-works" className="border-t border-zinc-200/80 bg-white">
			<style>{css}</style>
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<div
					ref={ref}
					data-phase={phase}
					className="grid grid-cols-[minmax(0,1fr)] items-center gap-9 rounded-[20px] bg-zinc-100 p-[18px] sm:rounded-[28px] sm:p-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 lg:p-12"
				>
					<QuestionCard />
					<div className="min-w-0">
						<SectionHeading
							label="How it works"
							title="From what AI says to what you do next"
							lede="Three steps, repeated every day, so each week you are named in more answers than the week before."
						/>
						<ol className="mt-6 grid gap-3">
							{SOLUTION_STEPS.map((step) => (
								<li key={step.title} className="flex gap-2.5">
									<span
										aria-hidden="true"
										className="mt-px inline-flex size-[22px] shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-800"
									>
										<Check className="size-3" strokeWidth={3} />
									</span>
									<span className="min-w-0 text-pretty text-[15px]/6 text-zinc-700">{step.body}</span>
								</li>
							))}
						</ol>
						<div className="mt-7 flex flex-wrap gap-2.5">
							<span className="relative inline-flex">
								<span
									aria-hidden="true"
									className="sol-halo pointer-events-none absolute inset-0 rounded-lg bg-blue-600 opacity-0"
								/>
								<a
									href={cloudSignupUrl(FROM)}
									onClick={() => trackEvent("signup_click", { from: FROM })}
									className={`${BUTTON} relative isolate overflow-hidden bg-blue-600 text-white hover:bg-blue-700`}
								>
									<span
										aria-hidden="true"
										className="sol-shine pointer-events-none absolute inset-y-0 left-0 -z-10 w-[35%] [transform:translateX(-130%)] bg-[linear-gradient(100deg,transparent,rgb(255_255_255/0.3),transparent)]"
									/>
									{TRIAL_BUTTON}
									<ArrowRight className="size-4" aria-hidden="true" />
								</a>
							</span>
							<Link
								to="/pricing"
								className={`${BUTTON} bg-white text-zinc-950 ring-1 ring-inset ring-zinc-200 hover:bg-zinc-50 hover:ring-zinc-300`}
							>
								See plans from ${ENTRY_PLAN.monthlyUsd} a month
							</Link>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
