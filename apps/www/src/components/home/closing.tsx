import { Link } from "@tanstack/react-router";
import { DEFAULT_APP_NAME } from "@workspace/config/constants";
import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { toolsOnSale } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { TRIAL_BUTTON } from "@/lib/sign-up";
import { dotTile, seeded, usePhase } from "./moving";

const BUTTON =
	"inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 text-base font-medium leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

/*
 * The picture behind the words: CiteRank.com moves across a field of questions,
 * wins a few at each stop, and every win is tied to the AI tool that gave the
 * answer. Places are in hundredths of the panel's width and height, so the
 * picture stretches with the panel.
 */
const LOOP_SECONDS = 24;
const STOP_SECONDS = 4;
const TRAVEL_SECONDS = 1.6;
const STOPS: [x: number, y: number][] = [
	[30, 9],
	[33, 84],
	[52, 86],
	[70, 84],
	[72, 9],
	[50, 9],
];

/* The first six tools that run today, three down each side: the nearer the foot of the panel, the further in. */
const HUBS = toolsOnSale()
	.slice(0, 6)
	.map((tool, index) => {
		const left = index % 2 === 0;
		const row = Math.floor(index / 2);
		return { label: tool.label, left, x: left ? 7 + 5 * row : 93 - 5 * row, y: 22 + 28 * row };
	});

const TAGS = ["Named", "Cited", "Named first", "New visitor", "In the top 3", "New sale"];

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/* The panel is about three times as wide as it is tall, so a step across counts three times a step down. */
function nearestHub(x: number, y: number): number {
	let nearest = 0;
	let least = Number.POSITIVE_INFINITY;
	HUBS.forEach((hub, index) => {
		const distance = Math.hypot((hub.x - x) * 3, hub.y - y);
		if (distance < least) {
			least = distance;
			nearest = index;
		}
	});
	return nearest;
}

const scatter = seeded(11);

/* Three questions won at each stop, one after another. The middle one of every stop shows what it won. */
const WINS = STOPS.flatMap(([stopX, stopY], stop) =>
	[0, 1, 2].map((turn) => {
		const x = clamp(stopX + (scatter() - 0.5) * 18, 4, 96);
		const y = clamp(stopY + (scatter() - 0.5) * 30, 8, 92);
		const leaves = stop * STOP_SECONDS + 0.3 + turn * 0.45;
		return {
			key: `${stop}-${turn}`,
			x,
			y,
			stopX,
			stopY,
			hub: HUBS[nearestHub(x, y)],
			leaves,
			lands: leaves + 0.5,
			tag: turn === 1 ? TAGS[stop % TAGS.length] : undefined,
		};
	}),
);

const percent = (seconds: number) => `${((seconds / LOOP_SECONDS) * 100).toFixed(2)}%`;

/* It rests at a stop, then travels to the next, and ends where it began. */
const AGENT_PATH = STOPS.map(([x, y], stop) => {
	const arrives = stop * STOP_SECONDS;
	const leaves = arrives + STOP_SECONDS - TRAVEL_SECONDS;
	return `${percent(arrives)}, ${percent(leaves)} { transform: translate(${x}%, ${y}%); }`;
}).join(" ");

const INK = "#1a1917";
const DOTS = [
	{
		image: dotTile({ seed: 3, size: 380, count: 34, radius: 1.6, fill: INK, opacity: 0.2 }),
		size: 380,
		path: "cl-drift-a",
		seconds: 11,
	},
	{
		image: dotTile({ seed: 5, size: 290, count: 18, radius: 1.6, fill: INK, opacity: 0.2 }),
		size: 290,
		path: "cl-drift-b",
		seconds: 13,
	},
];

const css = `
@keyframes cl-drift-a { 0%, 100% { transform: none; } 25% { transform: translate(3px, 2px); } 50% { transform: translate(0, 4px); } 75% { transform: translate(-3px, 2px); } }
@keyframes cl-drift-b { 0%, 100% { transform: none; } 25% { transform: translate(-2px, 3px); } 50% { transform: translate(-4px, 0); } 75% { transform: translate(-2px, -3px); } }
@keyframes cl-agent { ${AGENT_PATH} 100% { transform: translate(${STOPS[0]?.[0]}%, ${STOPS[0]?.[1]}%); } }
@keyframes cl-ring { from { opacity: 0.5; transform: scale(1); } to { opacity: 0; transform: scale(3.25); } }
@keyframes cl-leave { to { opacity: 0; } }
@keyframes cl-won { 0% { opacity: 0; transform: scale(0.4); } 1.2% { opacity: 1; transform: scale(1.35); } 3%, 8% { opacity: 1; transform: scale(1); } 30%, 100% { opacity: 0; transform: scale(1); } }
@keyframes cl-line { 0% { opacity: 0; } 1.2%, 8% { opacity: 1; } 30%, 100% { opacity: 0; } }
@keyframes cl-spark { 0% { opacity: 0; transform: translate(var(--sx), var(--sy)); } 0.3% { opacity: 1; transform: translate(var(--sx), var(--sy)); } 1.2% { opacity: 1; transform: translate(var(--mx), var(--my)); } 2.1% { opacity: 1; transform: translate(var(--dx), var(--dy)); } 2.4%, 100% { opacity: 0; transform: translate(var(--dx), var(--dy)); } }
@keyframes cl-ping { 0% { opacity: 0; transform: scale(1); } 0.8% { opacity: 1; transform: scale(1.15); } 4%, 100% { opacity: 0; transform: scale(1.6); } }
@keyframes cl-tag { 0% { opacity: 0; transform: translateY(-10px); } 1.3%, 3.5% { opacity: 1; } 6.7%, 100% { opacity: 0; transform: translateY(-32px); } }
@media (prefers-reduced-motion: no-preference) {
	.cl[data-phase="run"] .cl-drift { animation: var(--path) var(--s) ease-in-out infinite; }
	.cl[data-phase="run"] .cl-agent { animation: cl-agent ${LOOP_SECONDS}s ease-in-out infinite; }
	.cl[data-phase="run"] .cl-ring { animation: cl-ring 1.4s linear infinite; }
	.cl[data-phase="run"] .cl-won { animation: cl-leave 2.4s ease-out forwards, cl-won ${LOOP_SECONDS}s linear var(--at) infinite; }
	.cl[data-phase="run"] .cl-line { animation: cl-leave 2.4s ease-out forwards, cl-line ${LOOP_SECONDS}s linear var(--at) infinite; }
	.cl[data-phase="run"] .cl-spark { animation: cl-spark ${LOOP_SECONDS}s linear var(--at) infinite backwards; }
	.cl[data-phase="run"] .cl-ping { animation: cl-ping ${LOOP_SECONDS}s linear var(--at) infinite backwards; }
	.cl[data-phase="run"] .cl-tag { animation: cl-tag ${LOOP_SECONDS}s linear var(--at) infinite backwards; }
}
`;

const at = (seconds: number) => ({ "--at": `${seconds.toFixed(2)}s` }) as CSSProperties;
const place = (x: number, y: number): CSSProperties => ({ left: `${x.toFixed(2)}%`, top: `${y.toFixed(2)}%` });

/* A spark leaves the stop, rises a little on the way and lands on its question. */
function flight(win: (typeof WINS)[number]): CSSProperties {
	return {
		"--sx": `${win.stopX}%`,
		"--sy": `${win.stopY}%`,
		"--mx": `${((win.stopX + win.x) / 2).toFixed(2)}%`,
		"--my": `${((win.stopY + win.y) / 2 - 3).toFixed(2)}%`,
		"--dx": `${win.x.toFixed(2)}%`,
		"--dy": `${win.y.toFixed(2)}%`,
		...at(win.leaves),
	} as CSSProperties;
}

function Picture() {
	return (
		<div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
			{DOTS.map((layer) => (
				<i
					key={layer.path}
					className="cl-drift absolute -inset-2"
					style={
						{
							backgroundImage: layer.image,
							backgroundSize: `${layer.size}px ${layer.size}px`,
							"--path": layer.path,
							"--s": `${layer.seconds}s`,
						} as CSSProperties
					}
				/>
			))}
			<svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" role="presentation">
				{WINS.map((win) => (
					<line
						key={win.key}
						x1={win.x.toFixed(2)}
						y1={win.y.toFixed(2)}
						x2={win.hub?.x}
						y2={win.hub?.y}
						vectorEffect="non-scaling-stroke"
						className="cl-line stroke-blue-600/30"
						strokeWidth={1}
						style={at(win.lands)}
					/>
				))}
			</svg>
			{WINS.map((win) => (
				<i
					key={win.key}
					className="cl-won absolute -mt-[3px] -ml-[3px] size-1.5 rounded-full bg-blue-600 opacity-80"
					style={{ ...place(win.x, win.y), ...at(win.lands) }}
				/>
			))}
			{WINS.map((win) => (
				<i
					key={win.key}
					className="cl-spark absolute inset-0 opacity-0 before:absolute before:-top-0.5 before:-left-0.5 before:size-1 before:rounded-full before:bg-blue-500"
					style={flight(win)}
				/>
			))}
			{HUBS.map((hub) => (
				<div
					key={hub.label}
					className={`absolute flex -translate-y-1/2 items-center gap-2.5 ${hub.left ? "-translate-x-2" : "translate-x-2 flex-row-reverse"}`}
					style={hub.left ? place(hub.x, hub.y) : { right: `${100 - hub.x}%`, top: `${hub.y}%` }}
				>
					<i className="grid size-4 shrink-0 place-items-center rounded-full ring-1 ring-zinc-400 before:size-[7px] before:rounded-full before:bg-zinc-400" />
					<span className="hidden text-sm font-semibold whitespace-nowrap text-zinc-600 sm:block">{hub.label}</span>
				</div>
			))}
			{WINS.map((win) =>
				win.hub ? (
					<i
						key={win.key}
						className="cl-ping absolute -mt-2 -ml-2 grid size-4 place-items-center rounded-full opacity-0 ring-1 ring-blue-600 before:size-[7px] before:rounded-full before:bg-blue-600"
						style={{ ...place(win.hub.x, win.hub.y), ...at(win.lands) }}
					/>
				) : null,
			)}
			{WINS.map((win) =>
				win.tag ? (
					<span
						key={win.key}
						className="cl-tag absolute -translate-x-1/2 rounded-full bg-blue-700 px-2.5 py-1 text-[13px] leading-none font-semibold whitespace-nowrap text-white opacity-0"
						style={{ ...place(win.x, win.y), ...at(win.lands) }}
					>
						{win.tag}
					</span>
				) : null,
			)}
			{/* The middle of the panel is washed with its own colour, so the words stay easy to read over the picture. */}
			<i className="absolute inset-0 bg-[radial-gradient(circle_farthest-side_at_center,rgb(244_243_240/0.86),rgb(244_243_240/0.5)_46%,rgb(244_243_240/0)_84%)]" />
			<div
				className="cl-agent absolute inset-0"
				style={{ transform: `translate(${STOPS[0]?.[0]}%, ${STOPS[0]?.[1]}%)` }}
			>
				<i className="cl-ring absolute -top-2 -left-2 size-4 rounded-full ring-[1.5px] ring-zinc-500 opacity-50" />
				<i className="absolute -top-1 -left-1 size-2 rounded-full bg-zinc-600" />
				<span className="absolute top-3.5 left-0 -translate-x-1/2 text-[13px] leading-none font-semibold whitespace-nowrap text-zinc-600">
					{DEFAULT_APP_NAME}
				</span>
			</div>
		</div>
	);
}

/** `from` tags the sign-up link so each page's closing band shows up separately in analytics. */
export function Closing({ from = "marketing-closing" }: { from?: ReferralSource }) {
	const signupUrl = cloudSignupUrl(from);
	const { ref, phase } = usePhase<HTMLDivElement>();
	return (
		<section className="border-t border-zinc-200/80 bg-white">
			<style>{css}</style>
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<div
					ref={ref}
					data-phase={phase}
					className="cl relative isolate overflow-hidden rounded-2xl bg-zinc-100 px-5 py-16 text-center ring-1 ring-zinc-200 sm:px-6 sm:py-20"
				>
					<Picture />
					<div className="relative mx-auto flex max-w-[1000px] flex-col items-center">
						<h2 className="text-[clamp(1.75rem,3.9vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-balance text-zinc-950">
							Start tracking your brand in AI today
						</h2>
						<p className="mt-3 max-w-[52ch] text-pretty text-base/7 text-zinc-700 md:text-lg/8">
							Add your website and see what AI says about you.
						</p>
						<div className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
							<a
								href={signupUrl}
								onClick={() => trackEvent("signup_click", { from })}
								className={`${BUTTON} bg-blue-600 text-white hover:bg-blue-700`}
							>
								{TRIAL_BUTTON}
								<ArrowRight className="size-4" aria-hidden="true" />
							</a>
							<Link
								to="/pricing"
								className={`${BUTTON} bg-white text-zinc-950 ring-1 ring-inset ring-zinc-200 hover:bg-zinc-50 hover:ring-zinc-300`}
							>
								See all plans
							</Link>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
