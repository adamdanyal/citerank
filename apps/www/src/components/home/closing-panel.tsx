import type { ReferralSource } from "@workspace/config/referrals";
import { Check } from "lucide-react";
import { Fragment } from "react";
import { AgentBackdrop } from "@/components/citerank/agent-backdrop";
import { QuickReportForm } from "@/components/report/quick-form";
import { ENTRY_PLAN, toolsOnSale, usd } from "@/data/product";
import { HOME_REPORT_ID } from "@/lib/report";

const PROMISES = [
	"Best-value AI tracking",
	`${toolsOnSale().length} AI platforms`,
	`Plans from ${usd(ENTRY_PLAN.monthlyUsd)}/mo`,
];

/*
 * A page's last word: the question a visitor came with and the one box that
 * starts them, in the middle of a panel in the brand's colour. Either side of
 * them runs the animation of the app's sign-in page: an agent winning prompt
 * dots for the AI tools named along the edges.
 */
export function ClosingPanel({ from = "marketing-closing" }: { from?: ReferralSource }) {
	return (
		<section id={HOME_REPORT_ID} data-cta="closing" className="scroll-mt-20 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<div className="relative isolate overflow-hidden rounded-3xl bg-blue-600 bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-14 text-center sm:px-12 sm:py-16 lg:py-20">
					<AgentBackdrop tone="rust" />
					<div className="relative mx-auto max-w-[36rem]">
						<h2
							data-keep-clear
							className="mx-auto max-w-[16ch] text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-white md:text-[2.75rem]"
						>
							Is AI recommending your brand?
						</h2>
						<p data-keep-clear className="mx-auto mt-4 max-w-[40ch] text-pretty text-base/7 text-white md:text-lg/8">
							Enter your website and see what ChatGPT, Gemini and Google’s AI say about you.
						</p>
						<div data-keep-clear className="mt-8 text-left">
							<QuickReportForm place="closing" tone="rust" source={from} />
						</div>
						<p
							data-keep-clear
							className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm/6 text-white"
						>
							<span>
								Questions first? Email{" "}
								<a
									href="mailto:team@citerank.com"
									className="rounded-sm font-medium underline decoration-white/60 decoration-dotted underline-offset-4 hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
								>
									team@citerank.com
								</a>
							</span>
							<span>
								<Check className="mr-1.5 inline size-4 align-[-0.2em]" aria-hidden="true" />
								{PROMISES.map((promise, index) => (
									<Fragment key={promise}>
										{index > 0 ? " · " : null}
										<span className="whitespace-nowrap">{promise}</span>
									</Fragment>
								))}
							</span>
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
