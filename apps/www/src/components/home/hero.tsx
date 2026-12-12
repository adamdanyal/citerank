import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { toolsOnSale } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { REPORT_PATH } from "@/lib/report";
import { TRIAL_BUTTON } from "@/lib/sign-up";
import { Showcase } from "./showcase";

// One size and box model for both buttons, so they sit on the same line.
const BUTTON =
	"inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-[15px] font-medium leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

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

/*
 * The top of the home page: the headline with its last words in the brand's
 * colour, one sentence that ends on an AI tool's name, the two actions, and
 * the product in four tabs. Title, lede and source are overridden when a
 * visitor arrives from an AI assistant, or on a tested variant.
 */
export function Hero({
	title,
	lede,
	from = "marketing-hero",
}: {
	title?: string;
	lede?: ReactNode;
	from?: ReferralSource;
} = {}) {
	const signupUrl = cloudSignupUrl(from);

	return (
		<section data-cta="hero" className="bg-white">
			<div className="mx-auto max-w-6xl px-4 pt-16 md:px-6 md:pt-24">
				<div className="mx-auto flex max-w-4xl flex-col items-center text-center">
					<h1 className="text-[2.25rem] leading-[1.1] font-semibold tracking-[-0.035em] text-balance text-zinc-950 sm:text-5xl sm:leading-[1.12]">
						{title ?? (
							<>
								The AI visibility platform{" "}
								<span className="sm:block">
									to <span className="text-blue-600">rank in AI answers</span>
								</span>
							</>
						)}
					</h1>
					<p data-speakable className="mt-5 max-w-[58ch] text-pretty text-[17px]/7 text-zinc-600 md:text-lg/8">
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
					<div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
						<a
							href={signupUrl}
							onClick={() => trackEvent("signup_click", { from })}
							className={`${BUTTON} bg-blue-600 text-white shadow-[0_1px_2px_rgb(26_25_23/0.2)] hover:bg-blue-700`}
						>
							{TRIAL_BUTTON}
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
						<a
							href={REPORT_PATH}
							onClick={() => trackEvent("report_click", { from })}
							className={`${BUTTON} bg-white text-zinc-950 ring-1 ring-inset ring-zinc-200 hover:bg-zinc-50 hover:ring-zinc-300`}
						>
							Get your free AI report
						</a>
					</div>
				</div>

				<Showcase className="mt-16 md:mt-24" />
			</div>
		</section>
	);
}
