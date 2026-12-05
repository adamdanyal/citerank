import { Link } from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";
import { stats } from "@/data/statistics";
import { seeded, usePhase } from "./moving";
import { CARD, SectionHeading } from "./ui";

/* Three figures from the site's own sourced list, each linking to the post that examines it. */
const CARDS: { slug: string; title: string; chart: (percent: number) => ReactNode }[] = [
	{ slug: "ai-overviews-share-of-searches", title: "AI answers are spreading", chart: () => <Rise /> },
	{
		slug: "where-ai-citations-come-from",
		title: "Most citations are not on your site",
		chart: (percent) => <Ring percent={percent} on="Other sites" off="Your own site" />,
	},
	{
		slug: "ghost-citations",
		title: "Cited, but not named",
		chart: (percent) => <Dots percent={percent} on="Cited, not named" off="Named" />,
	},
];

const FIGURES = CARDS.flatMap((card) => {
	const stat = stats.find((entry) => entry.slug === card.slug);
	return stat ? [{ ...card, stat }] : [];
});

const TILE = "flex h-28 items-center justify-center gap-5 rounded-lg bg-zinc-50 px-4 ring-1 ring-zinc-200/70";
const KEY = "flex items-center gap-1.5 text-[11px] leading-none text-zinc-600";

function Key({ on, off }: { on: string; off: string }) {
	return (
		<ul className="space-y-2">
			<li className={KEY}>
				<span className="size-2 rounded-full bg-blue-600" />
				{on}
			</li>
			<li className={KEY}>
				<span className="size-2 rounded-full bg-zinc-300" />
				{off}
			</li>
		</ul>
	);
}

/* The share of searches that carry an AI Overview, a year ago and now: the first figure's own two numbers. */
function Rise() {
	return (
		<div aria-hidden="true" className={`${TILE} flex-col !gap-1.5`}>
			<div className="relative h-16 w-full">
				<svg viewBox="0 0 240 64" className="size-full" preserveAspectRatio="none" role="presentation">
					<path className="why-area fill-blue-600/10" d="M8 44 C 100 43, 160 37, 232 14 L 232 60 L 8 60 Z" />
					<path
						className="why-line fill-none stroke-blue-600"
						pathLength={1}
						strokeWidth={2.5}
						strokeLinecap="round"
						vectorEffect="non-scaling-stroke"
						d="M8 44 C 100 43, 160 37, 232 14"
					/>
				</svg>
				{/* The line's end. It is drawn outside the stretched chart, which would flatten a circle. */}
				<span className="why-end absolute top-[21.9%] left-[96.7%] -mt-1 -ml-1 size-2 rounded-full bg-blue-600" />
			</div>
			<p className="flex w-full justify-between text-[11px] leading-none text-zinc-600">
				<span>A year ago, 15%</span>
				<span>Now, 40%+</span>
			</p>
		</div>
	);
}

function Ring({ percent, on, off }: { percent: number; on: string; off: string }) {
	return (
		<div aria-hidden="true" className={TILE}>
			<svg viewBox="0 0 72 72" className="size-[4.5rem] -rotate-90" role="presentation">
				<circle cx="36" cy="36" r="28" className="fill-none stroke-zinc-200" strokeWidth={9} />
				<circle
					cx="36"
					cy="36"
					r="28"
					pathLength={100}
					className="why-ring fill-none stroke-blue-600"
					strokeWidth={9}
					strokeLinecap="round"
					style={{ "--share": Math.round(percent) } as CSSProperties}
				/>
			</svg>
			<Key on={on} off={off} />
		</div>
	);
}

const DOTS = Array.from({ length: 100 }, (_, dot) => dot);

/* Each dot lights at its own moment after the loop begins. The moments come out the same on the server and in the browser. */
const LIGHTS_AFTER_MS = (() => {
	const random = seeded(76);
	return DOTS.map(() => Math.round(random() * 1180));
})();

function Dots({ percent, on, off }: { percent: number; on: string; off: string }) {
	const filled = Math.round(percent);
	return (
		<div aria-hidden="true" className={`${TILE} flex-col !gap-2.5`}>
			<div className="grid w-full max-w-[15rem] grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px]">
				{DOTS.map((dot) =>
					dot < filled ? (
						<span
							key={dot}
							className="why-dot aspect-square rounded-full bg-blue-600"
							style={{ "--d": `${LIGHTS_AFTER_MS[dot]}ms` } as CSSProperties}
						/>
					) : (
						<span key={dot} className="aspect-square rounded-full bg-zinc-300" />
					),
				)}
			</div>
			<ul className="flex gap-4">
				<li className={KEY}>
					<span className="size-2 rounded-full bg-blue-600" />
					{on}
				</li>
				<li className={KEY}>
					<span className="size-2 rounded-full bg-zinc-300" />
					{off}
				</li>
			</ul>
		</div>
	);
}

/* The three charts draw, hold and start again for as long as the cards are on the screen. */
export function WhyNow() {
	const { ref, phase } = usePhase<HTMLUListElement>();
	return (
		<section className="border-t border-zinc-200/80 bg-zinc-50/70">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<SectionHeading
					label="Why now"
					title="Why AI answers matter now"
					lede="Buyers ask an AI tool before they open a website. If the answer does not name you, you are not on their list."
				/>
				<ul ref={ref} data-phase={phase} className="mt-10 grid gap-4 md:grid-cols-3">
					{FIGURES.map(({ stat, title, chart }) => (
						<li key={stat.slug} className={`flex flex-col p-6 ${CARD}`}>
							{chart(Number.parseFloat(stat.value))}
							<p className="mt-6 text-[2.75rem] font-semibold leading-none tracking-[-0.04em] text-zinc-950 tabular-nums">
								{stat.value}
							</p>
							<h3 className="mt-4 text-[17px] font-semibold tracking-[-0.01em] text-zinc-950">{title}</h3>
							<p className="mt-2 flex-1 text-pretty text-[15px]/6 text-zinc-700">
								{stat.value} {stat.claim}
							</p>
							<p className="mt-5 text-[13px] text-zinc-500">
								<Link
									to="/blog/$"
									params={{ _splat: stat.slug }}
									className="font-medium text-zinc-900 underline decoration-dotted underline-offset-4 hover:text-blue-700"
								>
									{stat.source}
								</Link>
							</p>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
