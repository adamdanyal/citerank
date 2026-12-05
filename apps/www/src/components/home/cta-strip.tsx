import { cloudSignupUrl } from "@workspace/config/referrals";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/posthog";
import { TRIAL_BUTTON, TRIAL_NOTE } from "@/lib/sign-up";

const FROM = "marketing-page-cta";

/* The offer again, halfway down, for a visitor who has seen enough of the product. */
export function CtaStrip() {
	return (
		<section className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-12 md:px-6 lg:py-16">
				<div className="flex flex-col gap-6 rounded-2xl bg-blue-600/[0.04] px-6 py-8 ring-1 ring-blue-600/25 md:flex-row md:items-center md:justify-between md:gap-10 md:px-10">
					<div className="min-w-0">
						<h2 className="text-2xl font-semibold tracking-[-0.025em] text-balance text-zinc-950 md:text-[1.75rem]">
							Read your first AI answers today
						</h2>
						<p className="mt-2 max-w-[52ch] text-pretty text-[15px]/6 text-zinc-600">
							Add your website and pick your questions. The first answers arrive the same day.
						</p>
					</div>
					<div className="shrink-0">
						<a
							href={cloudSignupUrl(FROM)}
							onClick={() => trackEvent("signup_click", { from: "home-strip" })}
							className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 text-base font-medium leading-none text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 md:w-auto"
						>
							{TRIAL_BUTTON}
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
						<p className="mt-3 text-sm text-zinc-500">{TRIAL_NOTE}</p>
					</div>
				</div>
			</div>
		</section>
	);
}
