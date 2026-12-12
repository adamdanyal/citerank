import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight, Check } from "lucide-react";
import { Fragment, type ReactNode, useEffect, useRef, useState } from "react";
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
	"Best-value AI tracking",
	`${toolsOnSale().length} AI platforms`,
	`Plans from ${usd(ENTRY_PLAN.monthlyUsd)}/mo`,
];

const HEADLINE = "The AI visibility platform to rank in";

// The names in the headline are the AI tools a buyer knows by sight. ChatGPT with ads would only repeat ChatGPT's mark.
const HEADLINE_TOOLS = toolsOnSale().filter((tool) => tool.icon && tool.id !== "chatgpt-ads");
/* A tool's logo on a small white disc, as it is drawn in the tool's own app. ChatGPT's mark stands without one. */
function ToolDisc({ icon }: { icon: string }) {
	if (icon === "chatgpt") return <AppLogo id={appIconId(icon)} className="size-[0.92em]" />;
	return (
		<span className="grid size-[0.98em] shrink-0 place-items-center rounded-full bg-white shadow-[0_0_0_1px_rgb(26_25_23/0.08),0_1px_2px_rgb(26_25_23/0.08)]">
			<AppLogo id={appIconId(icon)} className="size-[0.58em]" />
		</span>
	);
}

const TURN_MS = 2800;
const LEAVE_MS = 700;
const QUIET_START_MS = 20_000;
const FIRST_MOVES = ["pointermove", "pointerdown", "keydown", "scroll", "touchstart"] as const;

/*
 * The last line of the headline: one AI tool's logo and name, changed every few
 * seconds. Every tool is in the line from the start, one over the other. The
 * one on show slides up and out, the next slides up into its place, and the
 * line's width follows the new name, so the name is uncovered from its first
 * letter on. The names are drawn by CSS from an attribute, so the heading's own
 * text stays one sentence. They start to change once the visitor moves or a few
 * seconds have passed, so the page finishes drawing before anything on it moves.
 */
function RotatingTool() {
	const [{ turn, leaving }, setShown] = useState({ turn: 0, leaving: -1 });
	const [widths, setWidths] = useState<number[]>([]);
	const items = useRef<(HTMLSpanElement | null)[]>([]);

	useEffect(() => {
		const measure = () => setWidths(items.current.map((item) => Math.ceil(item?.getBoundingClientRect().width ?? 0)));
		measure();
		document.fonts?.ready.then(measure).catch(() => {});
		window.addEventListener("resize", measure);
		return () => window.removeEventListener("resize", measure);
	}, []);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let timer: number | undefined;
		let settle: number | undefined;
		const step = () => {
			if (document.hidden) return;
			setShown((shown) => ({ turn: shown.turn + 1, leaving: shown.turn % HEADLINE_TOOLS.length }));
			window.clearTimeout(settle);
			settle = window.setTimeout(() => setShown((shown) => ({ ...shown, leaving: -1 })), LEAVE_MS);
		};
		const start = () => {
			if (timer !== undefined) return;
			timer = window.setInterval(step, TURN_MS);
			window.clearTimeout(wait);
			for (const move of FIRST_MOVES) window.removeEventListener(move, start);
		};
		const wait = window.setTimeout(start, QUIET_START_MS);
		for (const move of FIRST_MOVES) window.addEventListener(move, start, { passive: true });
		return () => {
			window.clearTimeout(wait);
			window.clearTimeout(settle);
			window.clearInterval(timer);
			for (const move of FIRST_MOVES) window.removeEventListener(move, start);
		};
	}, []);

	const index = turn % HEADLINE_TOOLS.length;
	const width = widths[index];

	return (
		<span className="flex justify-center">
			<span className="sr-only">AI answers</span>
			<span aria-hidden="true" className="hero-rot" style={width ? { width } : undefined}>
				{HEADLINE_TOOLS.map((tool, position) => (
					<span
						key={tool.id}
						ref={(node) => {
							items.current[position] = node;
						}}
						data-state={position === index ? "on" : position === leaving ? "out" : "off"}
						data-name={tool.label}
						// The full name of Google's two tools and of Copilot is wider than a phone's line at this size.
						data-short={tool.label.replace(/^(Google|Microsoft) /, "")}
						className="hero-ri"
					>
						{tool.icon ? <ToolDisc icon={tool.icon} /> : null}
					</span>
				))}
			</span>
		</span>
	);
}

const DEFAULT_LEDE =
	"See what ChatGPT, Gemini and Google’s AI say about you, get a list of fixes, and let our AI agents write and update pages for your site. You approve every change.";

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
		<section data-cta="hero" className="relative overflow-hidden bg-white">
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
					<p data-speakable className="mt-6 max-w-[64ch] text-balance text-[17px]/7 text-zinc-600 md:text-xl/8">
						{lede}
					</p>
					<div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
						<a
							href={REPORT_PATH}
							onClick={() => trackEvent("report_click", { from })}
							className={`${BUTTON} bg-white text-zinc-950 ring-1 ring-inset ring-zinc-200 hover:bg-zinc-50 hover:ring-zinc-300`}
						>
							Get your free AI report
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
					{/* One line of words: where it has to wrap, it breaks after a dot, never inside a promise. */}
					<p className="mt-5 text-balance text-center text-sm/6 text-zinc-600">
						<Check className="mr-1.5 inline size-4 align-[-0.2em] text-blue-600" aria-hidden="true" />
						{PROMISES.map((promise, index) => (
							<Fragment key={promise}>
								{index > 0 ? "\u00A0· " : null}
								<span className="whitespace-nowrap">{promise}</span>
							</Fragment>
						))}
					</p>
				</div>

				<ProductWindow mat className="mt-16 md:mt-20" />
			</div>
		</section>
	);
}
