import { Link } from "@tanstack/react-router";
import { MARKET_READ_IN, MARKET_TOOLS, marketUsdPerThousand } from "@/data/market-costs";
import { TOP_PLAN, usd, usdPerThousandAnswers } from "@/data/product";
import { CARD, LINK, SMALL, SUBHEAD } from "../v2/kit";
import { NOTE_BOX, SectionHead } from "./parts";

interface Row {
	tool: string;
	/** The plan the cost is worked out on, and the cost. A tool with no public price has neither. */
	plan?: string;
	cost?: number;
	ours?: true;
}

const cents = (value: number) => `$${value.toFixed(2)}`;
const planLine = (name: string, monthlyUsd: number) => `${name} plan, ${usd(monthlyUsd)} a month`;

const OUR_COST = usdPerThousandAnswers(TOP_PLAN);

const OTHERS: Row[] = MARKET_TOOLS.map(
	({ tool, plan }): Row =>
		plan ? { tool, plan: planLine(plan.name, plan.monthlyUsd), cost: marketUsdPerThousand(plan) } : { tool },
).sort((a, b) => (a.cost ?? Number.POSITIVE_INFINITY) - (b.cost ?? Number.POSITIVE_INFINITY));

const ROWS: Row[] = [
	{ tool: "CiteRank.com", plan: planLine(TOP_PLAN.name, TOP_PLAN.monthlyUsd), cost: OUR_COST, ours: true },
	...OTHERS,
];
const HIGHEST = Math.max(...ROWS.map((row) => row.cost ?? 0));

/* On a phone the name stands over its bar, and the figure ends the bar's line. From a tablet up the three stand in a row. */
function CostRow({ row }: { row: Row }) {
	return (
		<li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-t border-zinc-200 py-4 first:border-t-0 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_auto] sm:gap-x-6">
			<p className="min-w-0 max-sm:col-span-2">
				<span className="block text-[1rem] leading-snug font-medium text-ink">{row.tool}</span>
				{row.plan ? <span className={`${SMALL} block text-zinc-600`}>{row.plan}</span> : null}
			</p>
			{row.cost === undefined ? (
				<p className={`${SMALL} col-span-2 text-zinc-600 sm:text-right`}>No public price</p>
			) : (
				<>
					<span aria-hidden="true" className="h-3 overflow-hidden rounded-full bg-paper-2">
						<span
							className={`block h-full rounded-full ${row.ours ? "bg-rust" : "bg-zinc-400"}`}
							style={{ width: `${(row.cost / HIGHEST) * 100}%` }}
						/>
					</span>
					<p className="min-w-[4.5rem] text-right text-[1rem] leading-snug font-medium text-ink tabular-nums">
						{cents(row.cost)}
						<span className="sr-only"> for 1,000 AI answers</span>
					</p>
				</>
			)}
		</li>
	);
}

export const MARKET_TITLE = "How our price compares";
export const MARKET_LEDE = "What each tool’s middle plan charges for 1,000 AI answers.";

/* The same sum for every tool, so the bars can be compared. Ours comes first, in the brand colour. */
export function MarketChart({ className = "" }: { className?: string }) {
	return (
		<figure className={`${CARD} ${className}`}>
			<figcaption>
				<h3 className={`${SUBHEAD} text-ink`}>Cost of 1,000 AI answers on the middle plan</h3>
				<p className={`${SMALL} mt-1 text-zinc-600`}>Lower is better.</p>
			</figcaption>
			<ul className="mt-5">
				{ROWS.map((row) => (
					<CostRow key={row.tool} row={row} />
				))}
			</ul>
			<p className={`${SMALL} border-t border-zinc-200 pt-5 text-zinc-600`}>
				AI answers = questions × AI tools × days tracked, with 30 days to a month. Where a tool’s own page gives its
				answers a month, we use that figure. List prices were read on each tool’s own site in {MARKET_READ_IN}, on its
				middle plan or its only priced one. We did not test these tools.
			</p>
		</figure>
	);
}

/* The chart as a part of the pricing page, with the way on to every comparison and to the cost calculator. */
export function MarketComparison() {
	return (
		<div>
			<SectionHead title={MARKET_TITLE}>{MARKET_LEDE}</SectionHead>
			<MarketChart className="mx-auto mt-10 max-w-[60rem] lg:mt-12" />

			<p className={`${SMALL} mt-6 text-center`}>
				<Link to="/compare" className={`${LINK} text-ink`}>
					See all comparisons
				</Link>
			</p>
			<p className={`${NOTE_BOX} mt-5`}>
				{TOP_PLAN.name} works out to {cents(OUR_COST)} for every 1,000 AI answers.{" "}
				<Link to="/ai-visibility-cost-calculator" className={`${LINK} whitespace-nowrap text-ink`}>
					Work out your own cost
				</Link>
			</p>
		</div>
	);
}
