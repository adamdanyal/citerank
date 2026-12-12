import { Link } from "@tanstack/react-router";
import { MARKET_LEDE, MARKET_TITLE, MarketChart } from "@/components/citerank/pricing/market";
import { SectionHeading } from "./ui";

/** Where the price tile among the AI tools sends a visitor: down to the chart. */
export const PRICE_SECTION_ID = "price";

const LINK =
	"rounded-sm text-[15px] font-medium text-zinc-950 underline decoration-zinc-400 decoration-dotted underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

/* What 1,000 AI answers cost here and on the other tools that publish a price, on one chart. */
export function PriceComparison() {
	return (
		<section id={PRICE_SECTION_ID} className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<SectionHeading title={MARKET_TITLE} lede={MARKET_LEDE} />
				<div className="cr-v2 mt-10 lg:mt-14">
					<MarketChart />
				</div>
				<p className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
					<Link to="/compare" className={LINK}>
						See all comparisons
					</Link>
					<Link to="/ai-visibility-cost-calculator" className={LINK}>
						Work out your own cost
					</Link>
				</p>
			</div>
		</section>
	);
}
