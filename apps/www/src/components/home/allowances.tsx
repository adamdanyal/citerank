import { planTools, STARTER_PLAN, TOOL_COUNT, TOP_PLAN, toolNames } from "@/data/product";
import { CARD, SectionHeading } from "./ui";

const count = (value: number) => value.toLocaleString("en-US");

const STARTER = STARTER_PLAN.name;
const GROWTH = TOP_PLAN.name;
const GROWTH_TOOLS = planTools(TOP_PLAN).length;
const EXTRA_TOOLS = TOOL_COUNT - GROWTH_TOOLS;

const FIGURES = [
	{
		value: count(TOP_PLAN.prompts),
		label: "questions tracked",
		note: `On ${GROWTH}, each asked once a day. ${STARTER} tracks ${count(STARTER_PLAN.prompts)}.`,
	},
	{
		value: count(GROWTH_TOOLS),
		label: "AI tools",
		note: `On ${GROWTH}${EXTRA_TOOLS > 0 ? `, with ${EXTRA_TOOLS} more as add-ons` : ""}. ${STARTER} follows ${toolNames(planTools(STARTER_PLAN))}.`,
	},
	{
		value: count(TOP_PLAN.siteAuditsPerMonth),
		label: "site audits a month",
		note: `On ${GROWTH}. ${STARTER} includes ${count(STARTER_PLAN.siteAuditsPerMonth)}.`,
	},
	{
		value: count(TOP_PLAN.contentBriefsPerMonth),
		label: "content briefs a month",
		note: `On ${GROWTH}. ${STARTER} includes ${count(STARTER_PLAN.contentBriefsPerMonth)}.`,
	},
];

/* The figures a visitor can check before paying: what a plan allows, not what a customer achieved. */
export function Allowances() {
	return (
		<section className="border-t border-zinc-200/80 bg-zinc-50/70">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<SectionHeading
					title="What a plan gives you each month"
					lede="These are the limits the product itself sets for each plan, before any add-on."
				/>
				<dl className="mt-10 grid gap-4 min-[400px]:grid-cols-2 lg:grid-cols-4">
					{FIGURES.map((figure) => (
						<div key={figure.label} className={`flex min-w-0 flex-col p-5 sm:p-6 ${CARD}`}>
							<dt className="order-2 mt-2 text-[15px] font-medium text-zinc-950">{figure.label}</dt>
							<dd className="order-1 text-[2.25rem] font-semibold leading-none tracking-[-0.04em] text-zinc-950 tabular-nums sm:text-[2.75rem]">
								{figure.value}
							</dd>
							<dd className="order-3 mt-2 text-pretty text-[13px]/5 text-zinc-600">{figure.note}</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
}
