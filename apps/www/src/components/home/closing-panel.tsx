import type { ReferralSource } from "@workspace/config/referrals";
import { usePhase } from "@/components/home/moving";
import { PanelDots } from "@/components/home/panel-dots";
import { QuickReportForm } from "@/components/report/quick-form";
import { HOME_REPORT_ID } from "@/lib/report";

/*
 * A page's last word: the question a visitor came with and the one box that
 * starts them, on the growth panel's white ground with its drifting dots.
 */
export function ClosingPanel({ from = "marketing-closing" }: { from?: ReferralSource }) {
	const { ref, phase } = usePhase<HTMLDivElement>();
	return (
		<section id={HOME_REPORT_ID} data-cta="closing" className="scroll-mt-20 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<div
					ref={ref}
					data-phase={phase}
					className="relative isolate overflow-hidden rounded-[1.25rem] bg-white px-6 py-14 text-center shadow-lift ring-1 ring-zinc-200 sm:px-12 sm:py-16 md:rounded-[1.75rem] lg:py-20"
				>
					<PanelDots />
					<div className="relative mx-auto max-w-[36rem]">
						<h2 className="mx-auto max-w-[16ch] text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-zinc-950 md:text-[2.75rem]">
							Is AI recommending your brand?
						</h2>
						<p className="mx-auto mt-4 max-w-[40ch] text-pretty text-base/7 text-zinc-600 md:text-lg/8">
							Enter your website and see what ChatGPT, Gemini and Google’s AI say about you.
						</p>
						<div className="mt-9 text-left">
							<QuickReportForm place="closing" strong source={from} />
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
