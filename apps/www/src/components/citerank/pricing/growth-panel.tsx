import type { ReferralSource } from "@workspace/config/referrals";
import { DISPLAY_S, LEAD, PILL_QUIET } from "../v2/kit";
import { TrialOrFeatures } from "./parts";

/* What the app counts, in the order it happens: first an answer that names the brand, last the money it brings. */
const GROWS = ["AI answers", "Mentions", "Citations", "Visibility score", "Share of voice", "AI traffic", "Revenue"];

export function GrowthPanel({ from = "marketing-page-cta" }: { from?: ReferralSource }) {
	return (
		<div className="rounded-[1.5rem] bg-white px-6 py-12 text-center shadow-lift ring-1 ring-zinc-200 sm:px-10 sm:py-16">
			<h2
				className={`${DISPLAY_S} mx-auto max-w-[20ch] text-ink max-sm:text-[length:min(2.25rem,calc((100vw_-_5rem)_/_8.6))]`}
			>
				Turn AI answers into growth
			</h2>
			<p className={`${LEAD} mx-auto mt-5 max-w-[46ch] text-zinc-600`}>Seven numbers show whether it is working.</p>
			{/* The pills sit in a line of text, so the browser can balance the rows and none ends up alone. */}
			<ul className="mx-auto mt-7 max-w-[44rem] text-balance">
				{GROWS.map((name) => (
					<li key={name} className={`${PILL_QUIET} m-1.5`}>
						{name}
					</li>
				))}
			</ul>
			<div className="mt-9">
				<TrialOrFeatures from={from} centered />
			</div>
		</div>
	);
}
