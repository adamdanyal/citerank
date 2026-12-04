import { appIconId } from "@/components/citerank/v2/app-logo";
import {
	type AiTool,
	answersPerMonth,
	ENTRY_PLAN,
	planTools,
	TOP_PLAN,
	type ToolTier,
	toolNames,
	toolsOnSale,
	usdPerThousandAnswers,
} from "@/data/product";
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

function Tile({ tool }: { tool: AiTool }) {
	return (
		<li className="flex h-14 items-center gap-3 rounded-xl bg-white px-4 text-[15px] font-medium text-zinc-900 shadow-card">
			<Mark tool={tool} />
			<span className="min-w-0">
				{/* The mark beside it already says Google. */}
				<span className="block truncate">{tool.label.replace(/^Google /, "")}</span>
				<span className="block text-xs/4 font-normal text-zinc-500">{TIER_NOTE[tool.tier]}</span>
			</span>
		</li>
	);
}

export function Tools() {
	const perThousand = usdPerThousandAnswers(TOP_PLAN).toFixed(2);
	return (
		<section className="border-t border-zinc-200/80 bg-zinc-50/70">
			<div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
				<div className="lg:col-span-5">
					<SectionHeading
						title="Every AI tool your buyers ask"
						lede="Each of your questions is asked once a day on every AI tool in your plan, in the tool itself, so you see the answer a real person gets."
					/>
				</div>
				<div className="lg:col-span-7">
					<ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3" aria-label="AI tools CiteRank.com tracks">
						{toolsOnSale().map((tool) => (
							<Tile key={tool.id} tool={tool} />
						))}
					</ul>
					<p className="mt-4 text-pretty text-sm/6 text-zinc-600">
						{ENTRY_PLAN.name} follows {toolNames(planTools(ENTRY_PLAN))}. {TOP_PLAN.name} follows{" "}
						{planTools(TOP_PLAN).length} AI tools and {answersPerMonth(TOP_PLAN).toLocaleString("en-US")} answers a
						month, which is ${perThousand} for every 1,000 answers.
					</p>
				</div>
			</div>
		</section>
	);
}
