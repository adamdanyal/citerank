import { Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppPicture } from "@/components/app-shot";
import { BrowserFrame } from "@/components/home/ui";
import { CHAT_ACTIONS, CHAT_DRAFT_STEPS, CHAT_QUESTIONS, CHAT_SOURCES, CHAT_TOUR } from "./data-agents";
import { BOX, BOX_META, BOX_PAD, BOX_TITLE, CAPS, MINI_TAG, Sample } from "./figures";
import { Live, nth } from "./parts";
import { BRAND } from "./sample";

const STOP_MS = 6400;
const RESUME_MS = 20000;

/*
 * The tour steps through the app's screens on its own while a quarter of it is
 * on screen: the bar under the open tab fills, then the next screen fades in.
 * A click on a tab holds that screen, and the tour goes on after 20 seconds.
 */
const TOUR_CSS = `
@keyframes ct-fill{from{width:0}to{width:100%}}
@keyframes ct-in{from{opacity:0}to{opacity:1}}
@keyframes ct-rise{from{transform:scaleY(.78)}to{transform:none}}
@media (prefers-reduced-motion: no-preference){
.ct-fill{animation:ct-fill ${STOP_MS}ms linear both}
.ct-pane{transition:opacity .3s ease}
.ct-say{animation:ct-in .3s ease both}
[data-fx="loop"] .ct-rise{animation:ct-rise 2.8s ease-in-out infinite alternate;transform-origin:bottom}
}
`;

function useTourMotion() {
	const ref = useRef<HTMLDivElement | null>(null);
	const [seen, setSeen] = useState(false);
	const [moving, setMoving] = useState(false);

	useEffect(() => {
		const node = ref.current;
		if (!node || !("IntersectionObserver" in window)) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		setMoving(true);
		const observer = new IntersectionObserver(([entry]) => setSeen(Boolean(entry?.isIntersecting)), {
			threshold: 0.25,
		});
		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	return { ref, seen, moving };
}

function ChatTour() {
	const { ref, seen, moving } = useTourMotion();
	const [at, setAt] = useState(0);
	const [held, setHeld] = useState(false);
	const [opened, setOpened] = useState<number[]>([0]);
	const resume = useRef<number | undefined>(undefined);
	const playing = moving && seen && !held;
	const next = (at + 1) % CHAT_TOUR.length;

	useEffect(() => () => window.clearTimeout(resume.current), []);

	function open(index: number) {
		setAt(index);
		setOpened((list) => (list.includes(index) ? list : [...list, index]));
	}

	function pick(index: number) {
		open(index);
		setHeld(true);
		window.clearTimeout(resume.current);
		resume.current = window.setTimeout(() => setHeld(false), RESUME_MS);
	}

	const stop = CHAT_TOUR[at] ?? CHAT_TOUR[0];
	return (
		<figure ref={ref} className="min-w-0">
			<style>{TOUR_CSS}</style>
			<BrowserFrame url={`app.citerank.com/dashboard/${stop.path}`} className="shadow-lift ring-1 ring-zinc-200">
				<div className="grid">
					{CHAT_TOUR.map((entry, index) =>
						opened.includes(index) || index === next ? (
							<div
								key={entry.tab}
								aria-hidden={index !== at}
								className={`ct-pane [grid-area:1/1] ${index === at ? "z-[1] opacity-100" : "opacity-0"}`}
							>
								<AppPicture screen={entry.screen} priority={false} sizes="(min-width: 1280px) 1152px, 94vw" />
							</div>
						) : null,
					)}
				</div>
			</BrowserFrame>
			<figcaption className="mt-6 flex flex-col items-center gap-3">
				<div
					role="tablist"
					aria-label="Screens in Chat"
					className="grid w-full grid-cols-2 gap-1 rounded-2xl bg-white p-1.5 shadow-lift ring-1 ring-zinc-200 sm:flex sm:w-auto sm:flex-wrap sm:justify-center"
				>
					{CHAT_TOUR.map((entry, index) => {
						const on = index === at;
						return (
							<button
								key={entry.tab}
								type="button"
								role="tab"
								aria-selected={on}
								onClick={() => pick(index)}
								className={`relative h-10 rounded-xl px-4 text-[0.875rem] font-medium whitespace-nowrap transition-colors last:col-span-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust ${
									on ? "bg-ink text-white" : "text-zinc-600 hover:text-ink"
								}`}
							>
								{entry.tab}
								{on ? (
									<span
										aria-hidden="true"
										className="absolute inset-x-3 bottom-1 h-0.5 overflow-hidden rounded-full bg-white/20"
									>
										{playing ? (
											<span
												key={`${at}:${seen}`}
												onAnimationEnd={() => open(next)}
												className="ct-fill block h-full rounded-full bg-[#e8a07f]"
											/>
										) : (
											<span className="block h-full w-full rounded-full bg-[#e8a07f]" />
										)}
									</span>
								) : null}
							</button>
						);
					})}
				</div>
				<p
					key={stop.tab}
					className="ct-say min-h-12 max-w-[60ch] text-center text-[0.9375rem] leading-6 text-pretty text-zinc-600"
				>
					{stop.says}
				</p>
			</figcaption>
		</figure>
	);
}

/* Where each source card stands around Chat on a wide screen, and the angle of the line that reaches it. */
const PLACES = [
	"lg:top-[42px] lg:left-[7%]",
	"lg:top-[45px] lg:right-[7%]",
	"lg:bottom-[42px] lg:left-[7%]",
	"lg:bottom-[42px] lg:right-[7%]",
	"lg:top-[calc(50%-46px)] lg:left-[2.5%]",
	"lg:top-[calc(50%-46px)] lg:right-[2.5%]",
];
const ANGLES = [
	"rotate-[-48deg]",
	"rotate-[48deg]",
	"rotate-[-132deg]",
	"rotate-[132deg]",
	"rotate-[-90deg]",
	"rotate-90",
];

/* Chat in the middle and the parts of the data it reads around it, a dot running in along each line. */
function ChatHub() {
	return (
		<Live className="relative flex flex-col items-center gap-3 overflow-hidden rounded-[1.375rem] bg-white/60 p-4 ring-1 ring-zinc-200 sm:p-6 lg:grid lg:min-h-[500px] lg:place-items-center lg:p-0">
			{ANGLES.map((angle) => (
				<span
					key={angle}
					aria-hidden="true"
					className={`absolute top-1/2 left-1/2 hidden h-[180px] w-0.5 origin-top bg-linear-to-b from-zinc-400/60 to-zinc-300/0 lg:block ${angle}`}
				>
					<span className="fx-flow absolute top-0 -left-[2.5px] size-[7px] rounded-full bg-rust" />
				</span>
			))}
			<div className="relative z-[2] my-3 grid size-[140px] shrink-0 place-items-center rounded-full bg-white text-center shadow-lift ring-1 ring-zinc-200 lg:my-0 lg:size-[170px]">
				<div>
					<Sparkles aria-hidden="true" className="mx-auto size-5 text-rust" strokeWidth={1.75} />
					<p className="mt-2 font-heading text-[1.25rem] leading-6 text-ink">Chat</p>
					<p className="mt-1 text-[0.75rem] leading-4 text-zinc-600">Reads all of your data</p>
				</div>
			</div>
			<ul className="grid w-full grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 md:grid-cols-3 lg:contents">
				{CHAT_SOURCES.map((source, index) => (
					<li
						key={source.name}
						style={nth(index)}
						className={`fx-float z-[3] min-w-0 rounded-[13px] bg-white p-4 shadow-[0_15px_35px_rgb(26_25_23/0.05)] ring-1 ring-zinc-200 lg:absolute lg:w-[185px] ${PLACES[index]}`}
					>
						<strong className="block text-[0.8125rem] leading-5 font-semibold text-ink">{source.name}</strong>
						<span className="mt-1 block text-[0.75rem] leading-4 text-zinc-600">{source.text}</span>
					</li>
				))}
			</ul>
		</Live>
	);
}

const REPORT_BARS = [52, 64, 58, 76, 70, 88];
const BAR_DELAYS = ["0s", ".3s", ".6s", ".9s", "1.2s", "0s"];

function ChatReport() {
	return (
		<Sample
			says={`A sample monthly report Chat wrote for ${BRAND}: share of voice 31.4%, 132 mentions and 48 citations.`}
		>
			<style>{TOUR_CSS}</style>
			<Live className={`${BOX} ${BOX_PAD}`}>
				<p className="flex items-center justify-between gap-3">
					<span className={BOX_TITLE}>Monthly visibility report</span>
					<span className={BOX_META}>Last 30 days</span>
				</p>
				<div className="mt-4 grid grid-cols-3 gap-2">
					{[
						["Share of voice", "31.4%"],
						["Mentions", "132"],
						["Citations", "48"],
					].map(([name, value]) => (
						<div key={name} className="min-w-0 rounded-lg bg-paper-2 p-3">
							<span className={`${CAPS} block truncate`}>{name}</span>
							<strong className="mt-1.5 block font-heading text-[1.25rem] leading-6 text-ink tabular-nums">
								{value}
							</strong>
						</div>
					))}
				</div>
				<div className="mt-4 flex h-[125px] items-end gap-2 border-b border-zinc-200 bg-[repeating-linear-gradient(to_top,transparent_0,transparent_34px,rgb(26_25_23/0.07)_35px)] px-3 pt-3.5">
					{REPORT_BARS.map((height, index) => (
						<span
							key={BAR_DELAYS[index] + String(height)}
							style={{ height: `${height}%`, animationDelay: BAR_DELAYS[index] }}
							className={`ct-rise block max-w-[38px] flex-1 rounded-t-[5px] ${index === REPORT_BARS.length - 1 ? "bg-rust" : "bg-ink"}`}
						/>
					))}
				</div>
			</Live>
		</Sample>
	);
}

function ChatContent() {
	return (
		<Sample says="A sample of the four steps Chat takes before it drafts a page.">
			<ol className={`${BOX} ${BOX_PAD} grid gap-2`}>
				{CHAT_DRAFT_STEPS.map((step, index) => (
					<li
						key={step}
						className="flex min-h-12 items-center gap-3 rounded-lg bg-white px-3 py-2.5 text-[0.8125rem] leading-5 text-ink ring-1 ring-zinc-200"
					>
						<span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-[0.6875rem] font-medium text-white">
							{index + 1}
						</span>
						{step}
					</li>
				))}
			</ol>
		</Sample>
	);
}

function ChatQuestions() {
	return (
		<Sample says={`Three sample questions about ${BRAND} and Chat's short answers.`}>
			<ul className={`${BOX} ${BOX_PAD} grid gap-2`}>
				{CHAT_QUESTIONS.map((row) => (
					<li
						key={row.ask}
						className="rounded-lg bg-white p-3 text-[0.8125rem] leading-5 text-ink ring-1 ring-zinc-200"
					>
						{row.ask}
						<p className="mt-2 border-l-2 border-rust pl-3 text-[0.75rem] leading-[1.45] text-zinc-600">{row.answer}</p>
					</li>
				))}
			</ul>
		</Sample>
	);
}

function ChatActions() {
	return (
		<Sample says="A sample of four actions Chat proposed, each with why and its kind.">
			<ol className={`${BOX} ${BOX_PAD} grid gap-2`}>
				{CHAT_ACTIONS.map((row, index) => (
					<li
						key={row.name}
						className="grid min-h-[51px] grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-3 rounded-lg bg-white p-2.5 ring-1 ring-zinc-200"
					>
						<span className="grid size-7 place-items-center rounded-md bg-paper-2 text-[0.6875rem] font-semibold text-ink">
							{String(index + 1).padStart(2, "0")}
						</span>
						<span className="min-w-0">
							<strong className="block truncate text-[0.8125rem] leading-5 font-semibold text-ink">{row.name}</strong>
							<span className="block truncate text-[0.75rem] leading-4 text-zinc-600">{row.why}</span>
						</span>
						<span className={`${MINI_TAG} rounded-full`}>{row.tag}</span>
					</li>
				))}
			</ol>
		</Sample>
	);
}

export const CHAT_FIGURES = {
	"chat-tour": ChatTour,
	"chat-hub": ChatHub,
	"chat-report": ChatReport,
	"chat-content": ChatContent,
	"chat-questions": ChatQuestions,
	"chat-actions": ChatActions,
};
