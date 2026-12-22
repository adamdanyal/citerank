import { DEFAULT_APP_ICON } from "@workspace/config/constants";
import type { ReferralSource } from "@workspace/config/referrals";
import type { CSSProperties } from "react";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { SMALL } from "@/components/citerank/v2/kit";
import { QUESTION, StartLink, WRAP_WIDE } from "@/components/site-page-kit";
import { type AiTool, toolsOnSale } from "@/data/product";
import { START_NOTE } from "@/lib/sign-up";

/* Everything here turns or fades, and at rest the card is whole: every name in place, every tool on its ring. */
const css = `
@keyframes ig-turn { to { transform: rotate(360deg); } }
@keyframes ig-back { to { transform: rotate(-360deg); } }
@keyframes ig-glow { 0%, 100% { opacity: 0.35; transform: scale(0.94); } 50% { opacity: 0.8; transform: scale(1); } }
@keyframes ig-name { 0%, 100% { opacity: 0.7; } 12%, 60% { opacity: 1; } }
.ig-ring { animation: ig-turn var(--lap) linear infinite; }
.ig-ring .ig-upright { animation: ig-back var(--lap) linear infinite; }
.ig-glow { animation: ig-glow 4s ease-in-out infinite; }
.ig-name { animation: ig-name 9s ease-in-out infinite; animation-delay: var(--d, 0s); }
@media (prefers-reduced-motion: reduce) { .ig-ring, .ig-ring .ig-upright, .ig-glow, .ig-name { animation: none; } }
`;

const LEFT = ["AI answers", "Mentions", "Citations"];
const RIGHT = ["Visibility score", "Share of voice", "AI traffic", "Revenue"];
const NAME =
	"ig-name flex h-10 w-fit items-center gap-2 rounded-full bg-white px-3.5 text-[0.8125rem] leading-none font-semibold whitespace-nowrap text-ink shadow-lift ring-1 ring-zinc-200";

function Names({ names, side }: { names: string[]; side: "left" | "right" }) {
	return (
		<ul
			className={`absolute top-1/2 hidden -translate-y-1/2 flex-col gap-3.5 lg:flex ${side === "left" ? "left-[4%] items-start xl:left-[7%]" : "right-[4%] items-end xl:right-[7%]"}`}
		>
			{names.map((name, index) => (
				<li
					key={name}
					className={`${NAME} ${index % 2 ? (side === "left" ? "-ml-10" : "-mr-10") : ""}`}
					style={{ "--d": `${(side === "left" ? index : index + LEFT.length) * 1.2}s` } as CSSProperties}
				>
					<span className="size-1.5 rounded-full bg-rust" />
					{name}
				</li>
			))}
		</ul>
	);
}

function Disc({ tool }: { tool: AiTool }) {
	return (
		<span className="ig-upright grid size-[2.375rem] place-items-center rounded-full bg-white shadow-lift ring-1 ring-zinc-200">
			{tool.icon ? (
				<AppLogo id={appIconId(tool.icon)} className="size-[1.125rem]" />
			) : (
				<span className="text-[0.75rem] leading-none font-semibold text-zinc-700">{tool.label.charAt(0)}</span>
			)}
		</span>
	);
}

/* The tools stand evenly round a ring, each kept upright while the ring turns. */
function Ring({ tools, radius, lap }: { tools: AiTool[]; radius: number; lap: number }) {
	return (
		<span className="ig-ring absolute top-1/2 left-1/2 block size-0" style={{ "--lap": `${lap}s` } as CSSProperties}>
			{tools.map((tool, index) => {
				const angle = (360 / tools.length) * index;
				return (
					<span
						key={tool.id}
						className="absolute -top-[1.1875rem] -left-[1.1875rem] block"
						style={{ transform: `rotate(${angle}deg) translateY(-${radius}rem) rotate(-${angle}deg)` }}
					>
						<Disc tool={tool} />
					</span>
				);
			})}
		</span>
	);
}

/**
 * The card an integration's page ends its own part on: what winning a question
 * brings, drawn as the AI tools turning round the product, then the start button.
 */
export function GrowthScene({ line, text, from }: { line: string; text: string; from: ReferralSource }) {
	const tools = toolsOnSale();
	const outer = tools.slice(0, 5);
	const inner = tools.slice(5);
	return (
		<section className="relative bg-paper py-9 sm:py-12">
			<style>{css}</style>
			<div className={WRAP_WIDE}>
				<div className="relative overflow-hidden rounded-[1.75rem] bg-white px-5 py-12 text-center ring-1 ring-zinc-200 sm:px-10 sm:py-14 lg:mx-5">
					<h2 className={`${QUESTION} mx-auto max-w-[20ch] text-ink`}>Put AI search to work for your brand</h2>
					<p className="mx-auto mt-4 max-w-[40rem] text-[1.125rem] leading-[1.6] text-pretty text-zinc-700">
						Each question you win brings more mentions and more citations. CiteRank.com keeps showing you the next one
						to work on.
					</p>
					<div aria-hidden="true" className="relative mx-auto mt-8 h-60">
						<Names names={LEFT} side="left" />
						<Names names={RIGHT} side="right" />
						<div className="absolute top-1/2 left-1/2 size-0 max-sm:scale-[0.82]">
							<span className="ig-glow absolute -top-[7.75rem] -left-[7.75rem] block size-[15.5rem] rounded-full bg-[radial-gradient(closest-side,var(--color-blue-100),transparent)]" />
							<span className="absolute -top-[7.375rem] -left-[7.375rem] block size-[14.75rem] rounded-full ring-1 ring-zinc-300" />
							<span className="absolute -top-[4.875rem] -left-[4.875rem] block size-[9.75rem] rounded-full ring-1 ring-zinc-300" />
							<Ring tools={outer} radius={7.375} lap={54} />
							<Ring tools={inner} radius={4.875} lap={36} />
							<span className="absolute -top-8 -left-8 grid size-16 place-items-center rounded-full bg-white shadow-lift ring-1 ring-zinc-200">
								<img
									src={DEFAULT_APP_ICON}
									alt=""
									width={36}
									height={36}
									loading="lazy"
									decoding="async"
									className="size-9"
								/>
							</span>
						</div>
					</div>
					<p className="mx-auto mt-8 max-w-[22ch] font-heading text-[clamp(1.5rem,2vw+1rem,2.25rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-balance text-ink">
						{line}
					</p>
					<p className="mx-auto mt-3 max-w-[40rem] text-[1rem] leading-[1.6] text-zinc-600">{text}</p>
					<div className="mt-6 flex justify-center max-sm:flex-col">
						<StartLink from={from} arrow />
					</div>
					<p className={`${SMALL} mt-3 text-balance text-zinc-600`}>{START_NOTE} Cancel any time.</p>
					<p
						aria-hidden="true"
						className="mt-8 hidden items-center justify-between text-[0.75rem] leading-5 text-zinc-600 sm:flex"
					>
						<span className="flex items-center gap-2">
							<span className="size-1.5 rounded-full bg-rust" />
							Win in AI answers
						</span>
						<span className="flex items-center gap-2">
							<span className="size-1.5 rounded-full bg-zinc-400" />
							Win new customers
						</span>
					</p>
				</div>
			</div>
		</section>
	);
}
