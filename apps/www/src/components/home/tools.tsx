import { ArrowRight } from "lucide-react";
import { AppLogo, appIconId } from "@/components/citerank/v2/app-logo";
import { SoonTag } from "@/components/citerank/v2/kit";
import { MARKET_TOOLS, marketUsdPerThousand } from "@/data/market-costs";
import { type AiTool, allTools, TOOL_COUNT, TOP_PLAN, usdPerThousandAnswers } from "@/data/product";
import { useSiteMenu } from "@/lib/site-menu";
import { PRICE_SECTION_ID } from "./price-comparison";
import { SectionHeading } from "./ui";

const TOOLS = allTools();
const SOON_COUNT = TOOLS.filter((tool) => tool.soon).length;

/* The price tile takes what the tools leave of the last row of four, or a row of its own when they leave nothing. */
const PRICE_TILE_SPANS = ["lg:col-span-4", "lg:col-span-3", "lg:col-span-2", "lg:col-span-1"];
const PRICE_TILE_SPAN = PRICE_TILE_SPANS[TOOLS.length % 4];

const COST = usdPerThousandAnswers(TOP_PLAN);
/* Only the tools whose public price works out higher than ours are named, so the line stays true as prices change. */
const DEARER = MARKET_TOOLS.flatMap(({ tool, plan }) => (plan && marketUsdPerThousand(plan) > COST ? [tool] : []));
const DEARER_LINE =
	DEARER.length > 0
		? `Less than ${new Intl.ListFormat("en-GB", { style: "long", type: "conjunction" }).format(DEARER)} at their public prices.`
		: `${TOP_PLAN.prompts} questions, each asked once a day on every AI tool in the plan.`;

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";
const SURFACE = "bg-zinc-100 ring-1 ring-zinc-200";
const LIFT =
	"transition-[color,background-color,box-shadow,translate] duration-200 hover:-translate-y-px motion-reduce:transition-none motion-reduce:hover:translate-y-0";

function Mark({ tool }: { tool: AiTool }) {
	if (tool.icon) return <AppLogo id={appIconId(tool.icon)} className="size-7" />;
	return (
		<span
			aria-hidden="true"
			className="inline-flex size-7 shrink-0 items-center justify-center rounded-[7px] bg-zinc-100 text-[13px] font-semibold text-zinc-600 ring-1 ring-zinc-200"
		>
			{tool.label.charAt(0)}
		</span>
	);
}

/* A tile opens the AI tool's own page, when the tool has one. */
function Tile({ tool, href }: { tool: AiTool; href?: string }) {
	// Copilot is known by its one word, and a screen reader still gets the full name.
	const maker = tool.label.startsWith("Microsoft ") ? "Microsoft " : "";
	const face = (
		<>
			<Mark tool={tool} />
			<span className="min-w-0 leading-[1.2] text-pretty">
				{maker ? <span className="sr-only">{maker}</span> : null}
				{tool.label.slice(maker.length)}
			</span>
			<span className="ml-auto flex shrink-0 items-center gap-2">
				{tool.soon ? <SoonTag /> : null}
				{href ? <ArrowRight className="size-4 text-zinc-500" aria-hidden="true" /> : null}
			</span>
		</>
	);
	const tile =
		"flex h-full min-h-14 items-center gap-3 rounded-[14px] bg-white px-4 py-2.5 text-[15px] font-medium text-zinc-950 shadow-card ring-1 ring-zinc-200/70";
	return (
		<li className="min-w-0">
			{href ? (
				<a href={href} className={`${tile} ${LIFT} hover:text-blue-700 hover:ring-zinc-300 ${FOCUS}`}>
					{face}
				</a>
			) : (
				<div className={tile}>{face}</div>
			)}
		</li>
	);
}

export function Tools() {
	const { trackers } = useSiteMenu();
	return (
		<section className="border-t border-zinc-200/80 bg-zinc-50/70">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<SectionHeading
					title="Every AI tool your buyers ask"
					lede="Each of your questions is asked once a day on every AI tool in your plan, in the tool itself, so you see the answer a real person gets."
				/>

				<p className="mt-10 text-[13px]/5 font-medium text-zinc-600 lg:mt-14">
					<span className="whitespace-nowrap">{TOOL_COUNT} AI tools tracked</span> ·{" "}
					<span className="whitespace-nowrap">{SOON_COUNT} more soon</span> ·{" "}
					<span className="whitespace-nowrap">nothing to install</span>
				</p>
				<div className="mt-5 grid gap-2.5 min-[480px]:grid-cols-2 min-[480px]:gap-3 lg:mt-6 lg:grid-cols-4">
					<ul className="contents" aria-label="AI tools, tracked today or coming soon">
						{TOOLS.map((tool) => (
							<Tile key={tool.id} tool={tool} href={trackers[tool.id]} />
						))}
					</ul>
					<a
						href={`#${PRICE_SECTION_ID}`}
						className={`group flex flex-wrap items-center gap-x-4 gap-y-2.5 rounded-[14px] p-4 ${LIFT} hover:shadow-[0_14px_30px_-18px_rgb(26_25_23/0.4)] hover:ring-zinc-300 min-[480px]:col-span-2 min-[480px]:flex-nowrap min-[480px]:py-3 min-[480px]:pr-3.5 min-[480px]:pl-[18px] ${PRICE_TILE_SPAN} ${SURFACE} ${FOCUS}`}
					>
						<span className="text-[28px] font-semibold leading-none tracking-[-0.02em] text-blue-700 tabular-nums">
							${COST.toFixed(2)}
						</span>{" "}
						<span className="min-w-0 max-[479px]:basis-full">
							<span className="block text-balance text-[14.5px]/[1.3] font-semibold text-zinc-950">
								for every 1,000 AI answers on {TOP_PLAN.name}
							</span>{" "}
							<span className="mt-[3px] block text-pretty text-[12.5px]/[1.4] text-zinc-600">{DEARER_LINE}</span>
						</span>{" "}
						<span className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-white px-3.5 text-[13.5px] font-medium whitespace-nowrap text-zinc-950 ring-1 ring-inset ring-zinc-200 transition-colors group-hover:bg-zinc-50 group-hover:ring-zinc-300 max-[479px]:h-11 max-[479px]:w-full min-[480px]:ml-auto">
							Compare
							<ArrowRight className="size-3.5" aria-hidden="true" />
						</span>
					</a>
				</div>

				<div
					className={`mt-13 flex flex-col items-start gap-6 rounded-2xl px-6 py-7 md:flex-row md:items-center md:justify-between md:gap-8 md:px-[38px] md:py-[34px] lg:mt-18 ${SURFACE}`}
				>
					<div className="min-w-0 max-w-[630px]">
						<p className="text-balance text-xl/[1.25] font-semibold tracking-[-0.025em] text-zinc-950 md:text-[23px]/[1.25]">
							From numbers to next steps.
						</p>
						<p className="mt-1.5 text-pretty text-sm/[1.55] text-zinc-600">
							See every part of CiteRank.com, from tracking to actions, content and AI agents.
						</p>
					</div>
					<a
						href="/platform"
						className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-[21px] text-[15px] font-medium leading-none whitespace-nowrap text-white ${LIFT} hover:bg-blue-700 max-md:w-full ${FOCUS}`}
					>
						Explore all features
						<ArrowRight className="size-4" aria-hidden="true" />
					</a>
				</div>
			</div>
		</section>
	);
}
