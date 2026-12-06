import type { ReferralSource } from "@workspace/config/referrals";
import { DISPLAY_S, Tick } from "../v2/kit";
import { LABEL_PILL, TrialOrFeatures } from "./parts";

/* What a customer does in the app, in the order they do it. Each line is short, so it can stay on one line on a phone. */
const STEPS = [
	"Add your brand and website",
	"Pick the questions buyers ask",
	"Read every answer, every day",
	"See who is named and quoted",
	"Count the visits AI sends",
	"Get a ranked list of actions",
	"Audit your pages and fix them",
	"Let AI agents write new pages",
];

/*
 * On a phone the type gives way before a line breaks. What comes off the
 * screen's width is the padding either side, the tick and its gap, and the
 * divisor is the longest line's width in ems and a little over.
 */
const ONE_LINE =
	"whitespace-nowrap text-lead max-sm:text-[length:min(var(--text-lead),calc((100vw_-_7.25rem)_/_14.8))]";

export function ProductSteps({ from = "marketing-page-cta" }: { from?: ReferralSource }) {
	return (
		<div className="grid grid-cols-[minmax(0,1fr)] gap-10 rounded-[1.5rem] bg-paper-2 px-6 py-10 ring-1 ring-zinc-200 sm:px-10 sm:py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-14 lg:py-16">
			<div className="min-w-0">
				<p className={LABEL_PILL}>Eight steps, one app</p>
				<h2
					className={`${DISPLAY_S} mt-5 max-w-[17ch] text-ink max-sm:text-[length:min(2.25rem,calc((100vw_-_5rem)_/_8.6))]`}
				>
					See, measure and improve what AI says about you
				</h2>
				<div className="mt-8">
					<TrialOrFeatures from={from} />
				</div>
			</div>
			<ol className="min-w-0">
				{STEPS.map((step) => (
					<li
						key={step}
						className={`${ONE_LINE} flex items-center gap-3 border-t border-zinc-300 py-4 leading-snug font-medium text-ink first:border-t-0 first:pt-0 last:pb-0`}
					>
						<Tick tone="quiet" className="size-6" />
						{step}
					</li>
				))}
			</ol>
		</div>
	);
}
