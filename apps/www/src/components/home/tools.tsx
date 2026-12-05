import { appIconId } from "@/components/citerank/v2/app-logo";
import { SoonTag } from "@/components/citerank/v2/kit";
import {
	type AiTool,
	allTools,
	answersPerMonth,
	ENTRY_PLAN,
	planTools,
	TOP_PLAN,
	type ToolTier,
	toolNames,
	usdPerThousandAnswers,
} from "@/data/product";
import { useSiteMenu } from "@/lib/site-menu";
import { EngineIcon } from "./engines";
import { SectionHeading } from "./ui";

const TIER_NOTE: Record<ToolTier, string> = {
	starter: ENTRY_PLAN.name,
	growth: TOP_PLAN.name,
	extra: "Add-on",
};

function Mark({ tool }: { tool: AiTool }) {
	return (
		<span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-zinc-50 text-[13px] font-semibold text-zinc-600 ring-1 ring-zinc-200/70">
			{tool.icon ? <EngineIcon iconId={appIconId(tool.icon)} className="size-[18px]" /> : tool.label.charAt(0)}
		</span>
	);
}

const TILE = "flex h-14 items-center gap-3 rounded-xl bg-white px-4 text-[15px] font-medium text-zinc-900 shadow-card";
const TEXT_LINK =
	"rounded-sm font-medium text-blue-700 underline decoration-dotted underline-offset-4 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

/* A tile opens the AI tool's own page, when the tool has one. A tool that is not running yet says so where the others name their plan. */
function Tile({ tool, href }: { tool: AiTool; href?: string }) {
	const face = (
		<>
			<Mark tool={tool} />
			<span className="min-w-0">
				{/* The mark beside it stands for the maker, and the full name would be cut short on a phone. */}
				<span className="block truncate">{tool.label.replace(/^(Google|Microsoft) /, "")}</span>
				{tool.soon ? (
					<span className="flex h-4 items-center">
						<SoonTag />
					</span>
				) : (
					<span className="block text-xs/4 font-normal text-zinc-500">{TIER_NOTE[tool.tier]}</span>
				)}
			</span>
		</>
	);
	return (
		<li className="min-w-0">
			{href ? (
				<a
					href={href}
					aria-label={`${tool.label} tracker, ${tool.soon ? "coming soon" : TIER_NOTE[tool.tier]}`}
					className={`${TILE} transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`}
				>
					{face}
				</a>
			) : (
				<div className={TILE}>{face}</div>
			)}
		</li>
	);
}

export function Tools() {
	const perThousand = usdPerThousandAnswers(TOP_PLAN).toFixed(2);
	const { trackers } = useSiteMenu();
	return (
		<section className="border-t border-zinc-200/80 bg-zinc-50/70">
			<div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
				<div className="lg:col-span-5">
					<SectionHeading
						label="AI tools"
						title="Every AI tool your buyers ask"
						lede="Each of your questions is asked once a day on every AI tool in your plan, in the tool itself, so you see the answer a real person gets."
					/>
				</div>
				<div className="lg:col-span-7">
					<ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3" aria-label="AI tools, tracked today or coming soon">
						{allTools().map((tool) => (
							<Tile key={tool.id} tool={tool} href={trackers[tool.id]} />
						))}
					</ul>
					<p className="mt-4 text-pretty text-sm/6 text-zinc-600">
						{ENTRY_PLAN.name} follows {toolNames(planTools(ENTRY_PLAN))}. {TOP_PLAN.name} follows{" "}
						{planTools(TOP_PLAN).length} AI tools and {answersPerMonth(TOP_PLAN).toLocaleString("en-US")} answers a
						month, which is ${perThousand} for every 1,000 answers. A tool marked Soon is not tracked yet.
					</p>
					<p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm/6">
						<a href="/ai-visibility-methodology" className={TEXT_LINK}>
							How the answers are collected
						</a>
						<a href="/ai-visibility-cost-calculator" className={TEXT_LINK}>
							Work out your cost per answer
						</a>
						<a href="/features" className={TEXT_LINK}>
							Explore all features
						</a>
					</p>
				</div>
			</div>
		</section>
	);
}
