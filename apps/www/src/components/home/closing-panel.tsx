import { Link } from "@tanstack/react-router";
import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight, Check } from "lucide-react";
import { Fragment } from "react";
import { ENTRY_PLAN, toolsOnSale, usd } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { TRIAL_BUTTON } from "@/lib/sign-up";

const BUTTON =
	"inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-[15px] font-medium leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const PROMISES = [
	"Best-value AI tracking",
	`${toolsOnSale().length} AI platforms`,
	`Plans from ${usd(ENTRY_PLAN.monthlyUsd)}/mo`,
];

/* The home page's last word: the offer once more, on one panel in the brand's colour. */
export function ClosingPanel({ from = "marketing-closing" }: { from?: ReferralSource }) {
	return (
		<section data-cta="closing" className="bg-white">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<div className="relative isolate overflow-hidden rounded-3xl bg-blue-600 bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-14 sm:px-12 sm:py-16">
					<div
						aria-hidden="true"
						className="absolute inset-0 -z-10 opacity-35 [background-image:radial-gradient(var(--color-white)_1px,transparent_1.5px)] [background-size:14px_14px] [mask-image:radial-gradient(ellipse_at_88%_50%,black,transparent_58%)]"
					/>
					<h2 className="max-w-[16ch] text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-white md:text-[2.75rem]">
						Start tracking your brand in AI today
					</h2>
					<p className="mt-4 max-w-[46ch] text-pretty text-base/7 text-white md:text-lg/8">
						Add your website and see what AI says about you.
					</p>
					<div className="mt-8 flex flex-col gap-3 sm:flex-row">
						<a
							href={cloudSignupUrl(from)}
							onClick={() => trackEvent("signup_click", { from })}
							className={`${BUTTON} bg-white text-zinc-950 hover:bg-zinc-100`}
						>
							{TRIAL_BUTTON}
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
						<Link to="/pricing" className={`${BUTTON} text-white ring-1 ring-inset ring-white/70 hover:bg-white/10`}>
							See all plans
						</Link>
					</div>
					<p className="mt-6 text-sm/6 text-white">
						<Check className="mr-1.5 inline size-4 align-[-0.2em]" aria-hidden="true" />
						{PROMISES.map((promise, index) => (
							<Fragment key={promise}>
								{index > 0 ? " · " : null}
								<span className="whitespace-nowrap">{promise}</span>
							</Fragment>
						))}
					</p>
				</div>
			</div>
		</section>
	);
}
