import { Link } from "@tanstack/react-router";
import { DEFAULT_APP_ICON } from "@workspace/config/constants";
import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight, Check } from "lucide-react";
import type { CSSProperties } from "react";
import { dotTile, usePhase } from "@/components/home/moving";
import { type AiTool, toolsOnSale } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { TRIAL_BUTTON, TRIAL_NOTE } from "@/lib/sign-up";
import { AppLogo, appIconId } from "../v2/app-logo";
import { ACTION, ACTION_QUIET, DISPLAY, DISPLAY_S, LEAD, SMALL } from "../v2/kit";

/* What the app counts, in the order it happens: first an answer that names the brand, last the money it brings. */
const GROWS = ["AI answers", "Mentions", "Citations", "Visibility score", "Share of voice", "AI traffic", "Revenue"];

/* Where each name floats: three down the left of the orbit and four down the right, each column bowed around it. */
const SPOTS: { side: "left" | "right"; inset: number; y: number }[] = [
	{ side: "left", inset: 7, y: -67 },
	{ side: "left", inset: 2, y: 0 },
	{ side: "left", inset: 7, y: 67 },
	{ side: "right", inset: 7, y: -87 },
	{ side: "right", inset: 2, y: -29 },
	{ side: "right", inset: 2, y: 29 },
	{ side: "right", inset: 7, y: 87 },
];

const LOOP_SECONDS = 16;
const SIGNAL_SECONDS = 4.8;

/* Only the tools that run today circle the mark: the first three close in, the rest on the outer ring, turning the other way. */
const TOOLS = toolsOnSale();
const ORBITS = [
	{ tools: TOOLS.slice(0, 3), radius: 78, seconds: 36, back: false, turn: -90 },
	{ tools: TOOLS.slice(3), radius: 118, seconds: 54, back: true, turn: -54 },
].map((orbit, ring) => ({
	...orbit,
	nodes: orbit.tools.map((tool, index) => {
		const angle = orbit.turn + (index * 360) / orbit.tools.length;
		const radians = (angle * Math.PI) / 180;
		return {
			tool,
			angle,
			x: (orbit.radius * Math.cos(radians)).toFixed(1),
			y: (orbit.radius * Math.sin(radians)).toFixed(1),
			delay: `${((ring * 3 + index) * 0.6).toFixed(1)}s`,
		};
	}),
}));

const INK = "#1a1917";
const RUST = "#b84d25";
const DOTS = [
	{
		image: dotTile({ seed: 21, size: 400, count: 26, radius: 1.7, fill: INK, opacity: 0.22 }),
		size: 400,
		path: "gp-drift-a",
		seconds: 11,
	},
	{
		image: dotTile({ seed: 22, size: 340, count: 16, radius: 1.7, fill: INK, opacity: 0.22 }),
		size: 340,
		path: "gp-drift-b",
		seconds: 13,
	},
	{
		image: dotTile({ seed: 23, size: 460, count: 22, radius: 2.3, fill: RUST, opacity: 0.5 }),
		size: 460,
		path: "gp-drift-c",
		seconds: 12,
	},
];

/* The loop opens on the whole picture. The names leave together as the panel turns to its one line, then come back one after another, the last as the loop closes. */
const CHIP_FRAMES = GROWS.map((_, index) => {
	const enters = 54 + index * 7;
	return `@keyframes gp-chip-${index} { 0%, 12% { opacity: 1; transform: none; } 16% { opacity: 0; transform: none; } ${enters}% { opacity: 0; transform: translateY(5px); } ${enters + 4}%, 100% { opacity: 1; transform: none; } }`;
}).join("\n");
const CHIP_RUNS = GROWS.map(
	(_, index) =>
		`.gp[data-phase="run"] .gp-chip:nth-child(${index + 1}) { animation: gp-chip-${index} ${LOOP_SECONDS}s linear infinite; }`,
).join("\n");

const css = `
@keyframes gp-drift-a { 0%, 100% { transform: none; } 25% { transform: translate(4px, 2px); } 50% { transform: translate(0, 5px); } 75% { transform: translate(-4px, 2px); } }
@keyframes gp-drift-b { 0%, 100% { transform: none; } 25% { transform: translate(-3px, 3px); } 50% { transform: translate(-5px, 0); } 75% { transform: translate(-3px, -3px); } }
@keyframes gp-drift-c { 0%, 100% { transform: none; } 25% { transform: translate(2px, -4px); } 50% { transform: translate(5px, 0); } 75% { transform: translate(2px, 4px); } }
@keyframes gp-spin { to { transform: rotate(360deg); } }
@keyframes gp-glow { 50% { opacity: 0.7; transform: scale(1.12); } }
@keyframes gp-beam { 0%, 100% { opacity: 0; } 20%, 45% { opacity: 1; } 70% { opacity: 0; } }
@keyframes gp-ping { 0%, 15% { opacity: 0; transform: scale(0.8); } 30%, 45% { opacity: 1; transform: scale(1); } 70%, 100% { opacity: 0; transform: scale(1.25); } }
@keyframes gp-scene { 0%, 14% { opacity: 1; } 19%, 50% { opacity: 0; } 52%, 100% { opacity: 1; } }
@keyframes gp-head { 0%, 12% { opacity: 1; transform: none; } 16%, 47% { opacity: 0; transform: translateY(-10px); } 50%, 100% { opacity: 1; transform: none; } }
@keyframes gp-call { 0%, 18% { opacity: 0; transform: translateY(10px); } 23%, 47% { opacity: 1; transform: none; } 50%, 100% { opacity: 0; transform: none; } }
@keyframes gp-pulse { 0%, 23% { opacity: 0; transform: none; } 24% { opacity: 0.35; transform: none; } 33% { opacity: 0; transform: scale(1.08, 1.4); } 34% { opacity: 0; transform: none; } 35% { opacity: 0.35; transform: none; } 44%, 100% { opacity: 0; transform: scale(1.08, 1.4); } }
@keyframes gp-shine { 0%, 25% { opacity: 0; transform: translateX(-120%); } 26% { opacity: 1; transform: translateX(-120%); } 37% { opacity: 1; transform: translateX(420%); } 38%, 100% { opacity: 0; transform: translateX(420%); } }
${CHIP_FRAMES}
@media (prefers-reduced-motion: no-preference) {
	.gp[data-phase="run"] .gp-drift { animation: var(--path) var(--s) ease-in-out infinite; }
	.gp[data-phase="run"] .gp-scene { animation: gp-scene ${LOOP_SECONDS}s linear infinite; }
	.gp[data-phase="run"] .gp-head { animation: gp-head ${LOOP_SECONDS}s ease infinite; }
	.gp[data-phase="run"] .gp-call { animation: gp-call ${LOOP_SECONDS}s ease infinite; }
	.gp[data-phase="run"] .gp-spin { animation: gp-spin var(--s) linear infinite; }
	.gp[data-phase="run"] .gp-node { animation: gp-spin var(--s) linear infinite reverse; }
	.gp[data-phase="run"] .gp-back { animation-direction: reverse; }
	.gp[data-phase="run"] .gp-back .gp-node { animation-direction: normal; }
	.gp[data-phase="run"] .gp-beam { animation: gp-beam ${SIGNAL_SECONDS}s ease-in-out var(--d) infinite; }
	.gp[data-phase="run"] .gp-node::after { animation: gp-ping ${SIGNAL_SECONDS}s ease-in-out var(--d) infinite; }
	.gp[data-phase="run"] .gp-glow { animation: gp-glow 4s ease-in-out infinite; }
	.gp[data-phase="run"] .gp-pulse { animation: gp-pulse ${LOOP_SECONDS}s linear infinite; }
	.gp[data-phase="run"] .gp-shine { animation: gp-shine ${LOOP_SECONDS}s linear infinite; }
	${CHIP_RUNS}
}
`;

function Mark({ tool }: { tool: AiTool }) {
	if (tool.icon) return <AppLogo id={appIconId(tool.icon)} className="size-5" />;
	return <span className="text-[13px] leading-none font-semibold text-zinc-700">{tool.label.charAt(0)}</span>;
}

/* Our mark in the middle, the AI tools circling it, and a line that lights from the mark to each tool in turn. */
function Orbit() {
	return (
		<div
			aria-hidden="true"
			className="absolute top-1/2 left-1/2 size-0 scale-[0.76] min-[480px]:scale-[0.82] md:scale-100"
		>
			<i className="gp-glow absolute -top-[110px] -left-[110px] size-[220px] rounded-full bg-[radial-gradient(circle,rgb(184_77_37/0.2),rgb(184_77_37/0)_65%)]" />
			{ORBITS.map((orbit) => (
				<i
					key={orbit.radius}
					className="absolute rounded-full border border-dashed border-zinc-950/20"
					style={{ inset: -orbit.radius }}
				/>
			))}
			{ORBITS.map((orbit) => (
				<div
					key={orbit.radius}
					className={`gp-spin absolute top-0 left-0 size-0 ${orbit.back ? "gp-back" : ""}`}
					style={{ "--s": `${orbit.seconds}s` } as CSSProperties}
				>
					{orbit.nodes.map((node) => (
						<i
							key={node.tool.id}
							className="gp-beam absolute -top-px left-0 h-0.5 origin-left bg-gradient-to-r from-blue-600/80 to-blue-600/10 opacity-40"
							style={{ width: orbit.radius, transform: `rotate(${node.angle}deg)`, "--d": node.delay } as CSSProperties}
						/>
					))}
					{orbit.nodes.map((node) => (
						<span
							key={node.tool.id}
							className="gp-node absolute -mt-[19px] -ml-[19px] grid size-[38px] place-items-center rounded-full bg-white shadow-[0_8px_18px_-10px_rgb(26_25_23/0.4)] ring-1 ring-zinc-200 after:absolute after:-inset-1 after:rounded-full after:border-2 after:border-blue-600 after:opacity-0"
							style={{ left: `${node.x}px`, top: `${node.y}px`, "--d": node.delay } as CSSProperties}
						>
							<Mark tool={node.tool} />
						</span>
					))}
				</div>
			))}
			<span className="absolute -top-8 -left-8 grid size-16 place-items-center rounded-full bg-white shadow-[0_10px_30px_-10px_rgb(26_25_23/0.45),0_0_0_6px_rgb(184_77_37/0.16)]">
				<img src={DEFAULT_APP_ICON} alt="" width={44} height={44} loading="lazy" decoding="async" className="size-11" />
			</span>
		</div>
	);
}

export function GrowthPanel({ from = "marketing-page-cta" }: { from?: ReferralSource }) {
	const { ref, phase } = usePhase<HTMLDivElement>();
	return (
		<div
			ref={ref}
			data-phase={phase}
			className="gp relative isolate overflow-hidden rounded-[1.25rem] bg-white pt-10 pb-14 text-center shadow-lift ring-1 ring-zinc-200 md:rounded-[1.75rem] md:pt-14"
		>
			<style>{css}</style>
			<div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
				{DOTS.map((layer) => (
					<i
						key={layer.path}
						className="gp-drift absolute -inset-3"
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
			</div>
			<div className="relative">
				<div className="gp-head px-5 sm:px-6">
					<h2 className={`${DISPLAY_S} mx-auto text-ink max-sm:text-[length:min(2.25rem,calc((100vw_-_5rem)_/_8.6))]`}>
						Turn AI answers into growth
					</h2>
					<p className={`${LEAD} mx-auto mt-4 max-w-[40rem] text-zinc-600`}>
						Each answer that names you sends more buyers your way. CiteRank.com shows which answer to win next.
					</p>
				</div>
				<div className="gp-scene relative mx-[3%] mt-6 h-[200px] md:mx-[4%] md:mt-10 md:h-[240px]">
					<ul aria-label="What grows" className="hidden md:block">
						{GROWS.map((name, index) => {
							const spot = SPOTS[index];
							if (!spot) return null;
							return (
								<li
									key={name}
									className="gp-chip absolute flex h-10 -translate-y-1/2 items-center gap-[7px] rounded-full bg-white px-3 text-[0.8125rem] font-medium whitespace-nowrap text-ink shadow-[0_8px_20px_-12px_rgb(26_25_23/0.3)] ring-1 ring-zinc-200"
									style={{ [spot.side]: `${spot.inset}%`, top: `calc(50% + ${spot.y}px)` }}
								>
									<i aria-hidden="true" className="size-[7px] rounded-full bg-rust" />
									{name}
								</li>
							);
						})}
					</ul>
					<Orbit />
				</div>
				{/* Shown only while the panel moves: it takes the place of the head and the orbit for a few seconds, over the buttons. */}
				<p
					aria-hidden="true"
					className={`gp-call ${DISPLAY} pointer-events-none absolute inset-0 flex items-center justify-center px-5 text-ink opacity-0 sm:px-6`}
				>
					Get named in AI answers
				</p>
			</div>
			<div className="relative mt-8 px-5 sm:px-6">
				<div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
					<a
						href={cloudSignupUrl(from)}
						onClick={() => trackEvent("signup_click", { from })}
						className={`${ACTION} relative isolate`}
					>
						<i aria-hidden="true" className="gp-pulse absolute inset-0 -z-10 rounded-[10px] bg-rust opacity-0" />
						<span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[10px]">
							<i className="gp-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0" />
						</span>
						{TRIAL_BUTTON}
						<ArrowRight className="size-4" aria-hidden="true" />
					</a>
					<Link to="/features" className={ACTION_QUIET}>
						See all features
					</Link>
				</div>
				<p className={`${SMALL} mt-4 text-balance text-zinc-600`}>
					<Check className="mr-1 inline size-4 align-[-3px] text-zinc-500" strokeWidth={2.5} aria-hidden="true" />
					Cancel any time. {TRIAL_NOTE}
				</p>
			</div>
			<ul
				aria-hidden="true"
				className="absolute inset-x-5 bottom-[18px] flex justify-between gap-4 text-xs text-zinc-500 sm:inset-x-6"
			>
				<li className="inline-flex items-center gap-1.5">
					<i className="size-[7px] rounded-full bg-rust" />
					Get named by AI
				</li>
				<li className="inline-flex items-center gap-1.5">
					<i className="size-[7px] rounded-full bg-zinc-400" />
					Get new customers
				</li>
			</ul>
		</div>
	);
}
