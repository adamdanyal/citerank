import type { ReferralSource } from "@workspace/config/referrals";
import { Check, X } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { AppPicture } from "@/components/app-shot";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { QuickReportForm } from "@/components/report/quick-form";
import { HeroActions } from "@/components/site-page-kit";
import { STARTER_PLAN, TOOL_COUNT, toolsOnSale } from "@/data/product";
import { BrowserFrame } from "./ui";

// The names at the end of the line under the headline are the AI tools a buyer knows by sight. ChatGPT with ads would only repeat ChatGPT's mark.
const NAMED_TOOLS = toolsOnSale().filter((tool) => tool.icon && tool.id !== "chatgpt-ads");

/* A tool's logo on a small white disc, as it is drawn in the tool's own app. ChatGPT's mark stands without one. */
function ToolDisc({ icon }: { icon: string }) {
	if (icon === "chatgpt") return <AppLogo id={appIconId(icon)} className="size-[1em]" />;
	return (
		<span className="grid size-[1.1em] shrink-0 place-items-center rounded-full bg-white shadow-[0_0_0_1px_rgb(26_25_23/0.08),0_1px_2px_rgb(26_25_23/0.08)]">
			<AppLogo id={appIconId(icon)} className="size-[0.66em]" />
		</span>
	);
}

const TURN_MS = 2800;
const LEAVE_MS = 700;
const QUIET_START_MS = 20_000;
const FIRST_MOVES = ["pointermove", "pointerdown", "keydown", "scroll", "touchstart"] as const;

/*
 * The end of the line under the headline: one AI tool's logo and name, changed
 * every few seconds. Every tool is in the line from the start, one over the
 * other. The one on show slides up and out, the next slides up into its place,
 * and the width follows the new name. The names are drawn by CSS from an
 * attribute, so the sentence's own text stays one sentence. They start to
 * change once the visitor moves or a few seconds have passed, so the page
 * finishes drawing before anything on it moves.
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
			setShown((shown) => ({ turn: shown.turn + 1, leaving: shown.turn % NAMED_TOOLS.length }));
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

	const index = turn % NAMED_TOOLS.length;
	const width = widths[index];

	return (
		<>
			<span className="sr-only">AI answers</span>
			<span aria-hidden="true" className="hero-rot" style={width ? { width } : undefined}>
				{NAMED_TOOLS.map((tool, position) => (
					<span
						key={tool.id}
						ref={(node) => {
							items.current[position] = node;
						}}
						data-state={position === index ? "on" : position === leaving ? "out" : "off"}
						data-name={tool.label}
						// The full name of Google's two tools and of Copilot is wider than a phone's line.
						data-short={tool.label.replace(/^(Google|Microsoft) /, "")}
						className="hero-ri"
					>
						{tool.icon ? <ToolDisc icon={tool.icon} /> : null}
					</span>
				))}
			</span>
		</>
	);
}

/* The AI tools a buyer knows by sight, overlapped as one mark, beside how many are covered. */
function ToolProof() {
	const shown = NAMED_TOOLS.slice(0, 6);
	return (
		<p className="mt-7 flex items-center gap-3 text-sm text-zinc-600">
			<span aria-hidden="true" className="flex -space-x-1.5">
				{shown.map((tool) => (
					<span
						key={tool.id}
						className="grid size-7 place-items-center rounded-full bg-white shadow-[0_0_0_1px_rgb(26_25_23/0.1),0_1px_2px_rgb(26_25_23/0.08)]"
					>
						<AppLogo id={appIconId(tool.icon ?? tool.id)} className="size-4" />
					</span>
				))}
			</span>
			Tracks {TOOL_COUNT} AI platforms
		</p>
	);
}

/* One buyer's question and which AI tools named the sample brand in their answer. */
const ANSWERS: { tool: string; icon: string; named: boolean }[] = [
	{ tool: "ChatGPT", icon: "chatgpt", named: true },
	{ tool: "Gemini", icon: "gemini", named: true },
	{ tool: "Google AI Overviews", icon: "google-ai-overview", named: false },
	{ tool: "Google AI Mode", icon: "google-ai-mode", named: true },
];

/*
 * What the product shows, before a word of explanation: one question a buyer
 * asks, which AI tools named the brand in their answer, and the app's own
 * screen behind it.
 */
function HeroVisual() {
	return (
		<div className="relative mx-auto w-full max-w-[34rem] pb-24 max-lg:hidden sm:pb-20 lg:mx-0 lg:max-w-none">
			<BrowserFrame
				url="app.citerank.com"
				className="shadow-[0_24px_48px_-28px_rgb(26_25_23/0.35)]! max-sm:max-h-[26rem]"
			>
				<AppPicture screen="overview" shape="beside" priority wideOnly sizes="(min-width: 1024px) 540px, 92vw" />
			</BrowserFrame>
			<div className="hero-card absolute bottom-0 left-3 w-[min(21rem,88%)] rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgb(26_25_23/0.08),0_24px_48px_-20px_rgb(26_25_23/0.4)] sm:-left-6 sm:p-5">
				<p className="text-[12px] font-medium text-zinc-500">A buyer asks AI</p>
				<p className="mt-1 text-[15px] leading-snug font-medium text-zinc-950">
					“Which coffee subscription is best for an office?”
				</p>
				<ul className="mt-3 divide-y divide-zinc-100 border-t border-zinc-100">
					{ANSWERS.map((answer) => (
						<li key={answer.tool} className="flex items-center justify-between gap-3 py-2 text-[13px]">
							<span className="flex min-w-0 items-center gap-2 text-zinc-700">
								<AppLogo id={appIconId(answer.icon)} className="size-4 shrink-0" />
								<span className="truncate">{answer.tool}</span>
							</span>
							{answer.named ? (
								<span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700">
									<Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
									Named you
								</span>
							) : (
								<span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 font-medium text-blue-800">
									<X aria-hidden="true" className="size-3.5" strokeWidth={3} />
									Not yet
								</span>
							)}
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}

/* What a customer gets, as three counted lines under the promise. */
const HERO_ROWS: [string, string][] = [
	[`${STARTER_PLAN.prompts} buyer questions`, "asked in AI tools every day."],
	["A ranked list of fixes,", "scored from 0 to 100."],
	["Pages written for you", "by AI agents. You approve each one."],
];

/*
 * The top of the home page: the promise in the headline, one sentence on how,
 * the one box that starts sign-up, and the product beside it. Title,
 * lede and source are overridden when a visitor arrives from an AI assistant,
 * or on a tested variant. A page that borrows this top shows the trial button
 * in place of the box.
 */
export function Hero({
	title,
	lede,
	from = "marketing-hero",
	start = "box",
}: {
	title?: string;
	lede?: ReactNode;
	from?: ReferralSource;
	start?: "box" | "button";
} = {}) {
	return (
		<section data-cta="hero" className="bg-white">
			<div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-x-14 gap-y-14 px-4 pt-12 pb-16 md:px-6 md:pt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:pt-20 lg:pb-24">
				<div className="min-w-0">
					<h1 className="text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-zinc-950 sm:text-[3.25rem] lg:text-[3.5rem]">
						{title ?? (
							<>
								Get your brand <span className="text-blue-600 sm:block">into AI answers</span>
							</>
						)}
					</h1>
					<p data-speakable className="mt-5 max-w-[52ch] text-pretty text-[17px]/7 text-zinc-600 md:text-lg/8">
						{lede ?? (
							<>
								See what AI says about you, get a list of fixes, and let our AI agents write and update pages for your
								site,{" "}
								<span className="whitespace-nowrap">
									so you show up in <RotatingTool />
								</span>
							</>
						)}
					</p>
					<ol className="mt-6 max-w-[34rem] space-y-2.5">
						{HERO_ROWS.map(([lead, rest], index) => (
							<li key={lead} className="flex items-start gap-3 text-[15px]/6 text-zinc-600 sm:text-base/6">
								<span
									aria-hidden="true"
									className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md bg-blue-600 text-[13px] font-semibold text-white tabular-nums"
								>
									{index + 1}
								</span>
								<span className="min-w-0">
									<strong className="font-semibold text-zinc-950">{lead}</strong> {rest}
								</span>
							</li>
						))}
					</ol>
					<div className="mt-8 max-w-[34rem]">
						{start === "box" ? (
							<QuickReportForm place="hero" align="start" source={from} />
						) : (
							<HeroActions from={from} quiet={{ href: "/pricing", label: "See pricing" }} />
						)}
					</div>
					<ToolProof />
				</div>
				<HeroVisual />
			</div>
		</section>
	);
}
