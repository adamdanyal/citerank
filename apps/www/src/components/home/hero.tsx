import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight, Check } from "lucide-react";
import { Fragment, type ReactNode, useEffect, useState } from "react";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { ENTRY_PLAN, toolsOnSale, usd } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { REPORT_PATH } from "@/lib/report";
import { TRIAL_BUTTON } from "@/lib/sign-up";
import { ProductWindow } from "./product-window";

// One size and box model for both buttons, so they sit on the same line.
const BUTTON =
	"inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 text-base font-medium leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

function titleWords(title: string) {
	let at = 0;
	return title.split(" ").map((word) => {
		const entry = { word, at };
		at += word.length + 1;
		return entry;
	});
}

// The report is named first so nobody reads the trial's card as a condition of the report.
const PROMISES = [
	"Free report, no card",
	`${toolsOnSale().length} AI tools tracked daily`,
	`Plans from ${usd(ENTRY_PLAN.monthlyUsd)} a month`,
];

const HEADLINE = "The AI visibility platform to rank in";

// The names in the headline are tools that run today and that a buyer knows by sight.
const HEADLINE_TOOLS = toolsOnSale().filter((tool) => tool.icon);
const TURN_MS = 2200;
const QUIET_START_MS = 8000;
const FIRST_MOVES = ["pointermove", "pointerdown", "keydown", "scroll", "touchstart"] as const;

/*
 * The last line of the headline: one AI tool's name, changed every few seconds.
 * It keeps one line's height whatever the name, so nothing under it moves, and
 * the first name is in the page as sent, so it is there before any script runs.
 * The names start to change once the visitor moves or a few seconds have passed,
 * so the page finishes drawing before anything on it moves.
 */
function RotatingTool() {
	const [turn, setTurn] = useState(0);
	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let timer: number | undefined;
		const start = () => {
			if (timer !== undefined) return;
			timer = window.setInterval(() => setTurn((current) => current + 1), TURN_MS);
			window.clearTimeout(wait);
			for (const move of FIRST_MOVES) window.removeEventListener(move, start);
		};
		const wait = window.setTimeout(start, QUIET_START_MS);
		for (const move of FIRST_MOVES) window.addEventListener(move, start, { passive: true });
		return () => {
			window.clearTimeout(wait);
			window.clearInterval(timer);
			for (const move of FIRST_MOVES) window.removeEventListener(move, start);
		};
	}, []);
	const tool = HEADLINE_TOOLS[turn % HEADLINE_TOOLS.length];

	return (
		<span className="block h-[1.2em] whitespace-nowrap">
			<span key={turn} className={`flex items-center justify-center gap-[0.28em] ${turn > 0 ? "hero-word" : ""}`}>
				{tool.icon ? <AppLogo id={appIconId(tool.icon)} className="size-[0.82em]" /> : null}
				{/* The full name of Google's two tools is wider than a phone's line at this size. */}
				<span className="sm:hidden">{tool.label.replace(/^Google /, "")}</span>
				<span className="max-sm:hidden">{tool.label}</span>
			</span>
		</span>
	);
}

const DEFAULT_LEDE =
	"See what ChatGPT, Gemini and Google’s AI say about you, get a short list of what to do next, and let AI agents draft the pages. You approve every change.";

/* Title, lede and source are overridden when a visitor arrives from an AI assistant, or on a tested variant. Without a title the headline is the standing one, whose last line changes. */
export function Hero({
	title,
	lede = DEFAULT_LEDE,
	from = "marketing-hero",
}: {
	title?: string;
	lede?: ReactNode;
	from?: ReferralSource;
} = {}) {
	const signupUrl = cloudSignupUrl(from);
	// The display size suits a short slogan; a longer headline steps down so it holds to two lines.
	const short = title !== undefined && title.length <= 16;

	return (
		<section className="relative overflow-hidden bg-white">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgb(0_0_0/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.04)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
			/>

			<div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 md:px-6 md:pt-20 lg:pb-28">
				<div className="mx-auto flex max-w-5xl flex-col items-center text-center">
					<p className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm text-zinc-700 ring-1 ring-zinc-200">
						<span aria-hidden="true" className="size-1.5 rounded-full bg-blue-600" />
						Tracking, actions and AI agents
					</p>
					{title === undefined ? (
						<h1 className="text-[2.25rem] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-zinc-950 sm:text-5xl lg:text-[3.25rem] lg:whitespace-nowrap">
							{HEADLINE} <RotatingTool />
						</h1>
					) : (
						<h1
							className={`font-semibold text-balance text-zinc-950 ${short ? "text-[3.5rem] leading-[0.95] tracking-[-0.045em] sm:text-7xl lg:text-[6.5rem]" : "text-[2.75rem] leading-[1] tracking-[-0.04em] sm:text-6xl lg:text-7xl"}`}
						>
							{titleWords(title).map(({ word, at }) => (
								<Fragment key={at}>
									{at > 0 ? " " : null}
									{/* A display-size line break at a hyphen ("e-" / "commerce") reads as a typo. */}
									{word.includes("-") ? <span className="whitespace-nowrap">{word}</span> : word}
								</Fragment>
							))}
						</h1>
					)}
					<p data-speakable className="mt-6 max-w-[60ch] text-balance text-[17px]/7 text-zinc-600 md:text-xl/8">
						{lede}
					</p>
					<div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
						<a
							href={REPORT_PATH}
							onClick={() => trackEvent("report_click", { from })}
							className={`${BUTTON} bg-white text-zinc-950 ring-1 ring-inset ring-zinc-200 hover:bg-zinc-50 hover:ring-zinc-300`}
						>
							Get AI report
						</a>
						<a
							href={signupUrl}
							onClick={() => trackEvent("signup_click", { from })}
							className={`${BUTTON} bg-blue-600 text-white hover:bg-blue-700`}
						>
							{TRIAL_BUTTON}
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
					</div>
					<ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-zinc-600">
						{PROMISES.map((promise) => (
							<li key={promise} className="flex items-center gap-1.5">
								<Check className="size-4 text-blue-600" aria-hidden="true" />
								{promise}
							</li>
						))}
					</ul>
				</div>

				<ProductWindow className="mx-auto mt-16 max-w-5xl md:mt-20 [&>div:first-child]:shadow-[0_32px_64px_-32px_rgb(26_25_23/0.28)]" />
			</div>
		</section>
	);
}
