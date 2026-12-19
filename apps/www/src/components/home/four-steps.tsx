import { Check } from "lucide-react";
import { useState } from "react";
import { AppPicture, type AppScreen } from "@/components/app-shot";
import { trackEvent } from "@/lib/posthog";
import { BrowserFrame } from "./ui";

interface Step {
	id: string;
	label: string;
	screen: AppScreen;
	without: string[];
	with: string[];
}

/* The four jobs between not being named and being named, each told twice: by hand, and in the product. */
const STEPS: Step[] = [
	{
		id: "see",
		label: "See where you are missing",
		screen: "overview",
		without: [
			"You ask ChatGPT one question at a time.",
			"You cannot see what Gemini or Google’s AI say.",
			"Nothing is saved, so you cannot compare next week.",
		],
		with: [
			"Add your brand once. Your buyers’ questions are asked every day.",
			"See every answer: who was named and which pages were cited.",
			"One score shows where you stand beside competitors.",
		],
	},
	{
		id: "plan",
		label: "Get your list of fixes",
		screen: "actions",
		without: [
			"You guess which page to change.",
			"You read competitors’ pages by hand.",
			"You cannot tell which fix matters most.",
		],
		with: [
			"Action Center ranks what to do, from what changed in AI answers.",
			"Each action comes with its tasks and the answers behind it.",
			"Audit scores any page and writes the fix.",
		],
	},
	{
		id: "write",
		label: "Let AI agents write the pages",
		screen: "editor",
		without: [
			"You brief a writer and wait.",
			"You paste text from one tool to another.",
			"You hope the page says what AI looks for.",
		],
		with: [
			"The Content Agent drafts the page from your own data.",
			"You accept each change. Nothing goes out without you.",
			"Send it to WordPress, Webflow, Framer or Wix.",
		],
	},
	{
		id: "track",
		label: "Track your visibility climb",
		screen: "reports",
		without: [
			"You ask the same questions again by hand.",
			"You cannot show what your work changed.",
			"Your report is a screenshot.",
		],
		with: [
			"The same questions are asked again every day.",
			"History shows what each change moved.",
			"Reports go to your team every week or month.",
		],
	},
];

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600";

function Lines({ lines, ours }: { lines: string[]; ours: boolean }) {
	return (
		<ol className="mt-4 space-y-3">
			{lines.map((line, index) => (
				<li key={line} className="flex gap-3 text-[15px]/6 text-zinc-700">
					<span
						aria-hidden="true"
						className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-semibold ${
							ours ? "bg-blue-600 text-white" : "bg-zinc-200 text-zinc-600"
						}`}
					>
						{ours ? <Check className="size-3" strokeWidth={3} /> : index + 1}
					</span>
					<span className="min-w-0 text-pretty">{line}</span>
				</li>
			))}
		</ol>
	);
}

/*
 * The way in, in four steps a visitor picks between: what the job is like by
 * hand, what it is like in the product, and the product's own screen for it.
 */
export function FourSteps() {
	const [at, setAt] = useState(0);
	const step = STEPS[at] ?? STEPS[0];
	if (!step) return null;

	function open(index: number) {
		setAt(index);
		trackEvent("product_screen", { screen: STEPS[index]?.screen });
	}

	return (
		<section id="how-it-works" className="border-t border-zinc-200/80 bg-zinc-50/70">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-24">
				<div className="max-w-2xl">
					<h2 className="text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-zinc-950 md:text-[2.75rem]">
						Four steps to get <span className="text-blue-600 sm:block">into AI answers</span>
					</h2>
					<p className="mt-4 max-w-[56ch] text-pretty text-base/7 text-zinc-600 md:text-lg/8">
						The same four jobs, done by hand and done in CiteRank.com.
					</p>
				</div>

				<div
					role="tablist"
					aria-label="The four steps"
					className="mt-10 grid grid-cols-2 border-y border-zinc-200 lg:mt-14 lg:grid-cols-4"
				>
					{STEPS.map((entry, index) => {
						const on = index === at;
						return (
							<button
								key={entry.id}
								type="button"
								role="tab"
								id={`step-tab-${entry.id}`}
								aria-selected={on}
								aria-controls="step-panel"
								onClick={() => open(index)}
								className={`relative flex min-h-16 flex-col justify-center gap-0.5 border-zinc-200 px-3 py-3 text-left transition-colors max-lg:nth-[n+3]:border-t max-lg:even:border-l lg:border-l lg:first:border-l-0 ${FOCUS} ${
									on ? "bg-white text-zinc-950" : "text-zinc-600 hover:text-zinc-950"
								}`}
							>
								<span className={`text-[12px] font-semibold tabular-nums ${on ? "text-blue-700" : "text-zinc-500"}`}>
									0{index + 1}
								</span>
								<span className="text-[14px]/5 font-medium text-pretty sm:text-[15px]">{entry.label}</span>
								<span
									aria-hidden="true"
									className={`absolute inset-x-0 -bottom-px h-0.5 bg-blue-600 transition-opacity duration-200 ${on ? "opacity-100" : "opacity-0"}`}
								/>
							</button>
						);
					})}
				</div>

				<div role="tabpanel" id="step-panel" aria-labelledby={`step-tab-${step.id}`} className="mt-8">
					<div className="grid gap-5 md:grid-cols-2">
						<div className="rounded-2xl bg-white/70 p-6 ring-1 ring-zinc-200">
							<h3 className="text-[15px] font-semibold text-zinc-600">Without CiteRank.com</h3>
							<Lines lines={step.without} ours={false} />
						</div>
						<div className="rounded-2xl bg-white p-6 shadow-card ring-1 ring-blue-200">
							<h3 className="text-[15px] font-semibold text-zinc-950">With CiteRank.com</h3>
							<Lines lines={step.with} ours />
						</div>
					</div>
					<BrowserFrame url="app.citerank.com" className="mt-6 shadow-[0_24px_48px_-28px_rgb(26_25_23/0.3)]!">
						<AppPicture screen={step.screen} sizes="(min-width: 1152px) 1104px, 92vw" />
					</BrowserFrame>
				</div>
			</div>
		</section>
	);
}
