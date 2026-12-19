import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight, Check } from "lucide-react";
import { Fragment } from "react";
import { QuickReportForm } from "@/components/report/quick-form";
import { ENTRY_PLAN, toolsOnSale, usd } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { HOME_REPORT_ID } from "@/lib/report";
import { TRIAL_BUTTON } from "@/lib/sign-up";

const PROMISES = [
	"Best-value AI tracking",
	`${toolsOnSale().length} AI platforms`,
	`Plans from ${usd(ENTRY_PLAN.monthlyUsd)}/mo`,
];

/*
 * The page's last word: the question a visitor came with and the one box that
 * answers it, on one panel in the brand's colour. The trial stands beside it
 * for a visitor who has already decided.
 */
export function ClosingPanel({ from = "marketing-closing" }: { from?: ReferralSource }) {
	return (
		<section id={HOME_REPORT_ID} data-cta="closing" className="scroll-mt-20 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<div className="relative isolate overflow-hidden rounded-3xl bg-blue-600 bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-14 sm:px-12 sm:py-16">
					<div
						aria-hidden="true"
						className="absolute inset-0 -z-10 opacity-35 [background-image:radial-gradient(var(--color-white)_1px,transparent_1.5px)] [background-size:14px_14px] [mask-image:radial-gradient(ellipse_at_88%_50%,black,transparent_58%)]"
					/>
					<h2 className="max-w-[16ch] text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-white md:text-[2.75rem]">
						Is AI recommending your brand?
					</h2>
					<p className="mt-4 max-w-[46ch] text-pretty text-base/7 text-white md:text-lg/8">
						Enter your website and see what ChatGPT, Gemini and Google’s AI say about you.
					</p>
					<div className="mt-8 max-w-[36rem]">
						<QuickReportForm place="closing" align="start" tone="rust" placeholder="yourcompany.com" />
					</div>
					<p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm/6 text-white">
						<a
							href={cloudSignupUrl(from)}
							onClick={() => trackEvent("signup_click", { from })}
							className="inline-flex items-center gap-1 rounded-sm font-medium underline decoration-white/60 decoration-dotted underline-offset-4 hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
						>
							{TRIAL_BUTTON}
							<ArrowRight className="size-3.5" aria-hidden="true" />
						</a>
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
		</section>
	);
}
