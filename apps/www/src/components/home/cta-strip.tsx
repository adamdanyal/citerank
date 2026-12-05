import { Link } from "@tanstack/react-router";
import { cloudSignupUrl } from "@workspace/config/referrals";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/posthog";
import { TRIAL_BUTTON, TRIAL_NOTE } from "@/lib/sign-up";

const FROM = "marketing-page-cta";

const BUTTON =
	"inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 text-[15px] font-medium leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:w-auto";

/* The offer again, halfway down, for a visitor who has seen enough of the product: one bar, the words on its left and the two ways on, on its right. */
export function CtaStrip() {
	return (
		<section className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-12 md:px-6 lg:py-16">
				<div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-5 rounded-[20px] bg-blue-600/[0.04] px-5 py-[22px] ring-1 ring-blue-600/25 sm:px-7 sm:py-6">
					<div className="min-w-0">
						<h2 className="text-pretty text-[21px]/[1.3] font-semibold tracking-[-0.02em] text-zinc-950">
							Read your first AI answers today
						</h2>
						<p className="mt-1.5 text-pretty text-sm/[1.5] text-zinc-600">{TRIAL_NOTE} Cancel any time.</p>
					</div>
					<div className="flex w-full flex-wrap gap-2.5 sm:w-auto">
						<a
							href={cloudSignupUrl(FROM)}
							onClick={() => trackEvent("signup_click", { from: "home-strip" })}
							className={`${BUTTON} bg-blue-600 text-white hover:bg-blue-700`}
						>
							{TRIAL_BUTTON}
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
						<Link
							to="/pricing"
							className={`${BUTTON} bg-white text-zinc-950 ring-1 ring-inset ring-zinc-200 hover:bg-zinc-50 hover:ring-zinc-300`}
						>
							See pricing
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
