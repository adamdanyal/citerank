import type { ReferralSource } from "@workspace/config/referrals";
import { AgentBackdrop } from "@/components/citerank/agent-backdrop";
import { QuickReportForm } from "@/components/report/quick-form";
import { HOME_REPORT_ID } from "@/lib/report";

/*
 * A page's last word: the question a visitor came with and the one box that
 * starts them, on a bordered panel in the colour of the app's sign-in page.
 * Either side of them runs that page's animation: an agent winning prompt
 * dots for the AI tools named along the edges.
 */
export function ClosingPanel({ from = "marketing-closing" }: { from?: ReferralSource }) {
	return (
		<section id={HOME_REPORT_ID} data-cta="closing" className="scroll-mt-20 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<div className="relative isolate overflow-hidden rounded-3xl bg-sign-in px-6 py-14 text-center ring-1 ring-zinc-300 sm:px-12 sm:py-16 lg:py-20">
					<AgentBackdrop />
					<div className="relative mx-auto max-w-[36rem]">
						<h2
							data-keep-clear
							className="mx-auto max-w-[16ch] text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-zinc-950 md:text-[2.75rem]"
						>
							Is AI recommending your brand?
						</h2>
						<p data-keep-clear className="mx-auto mt-4 max-w-[40ch] text-pretty text-base/7 text-zinc-600 md:text-lg/8">
							Enter your website and see what ChatGPT, Gemini and Google’s AI say about you.
						</p>
						<div data-keep-clear className="mt-9 text-left">
							<QuickReportForm place="closing" strong source={from} />
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
