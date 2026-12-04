import { Link } from "@tanstack/react-router";
import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight, Check } from "lucide-react";
import { trackEvent } from "@/lib/posthog";
import { BUY_NOW_LINE, TRIAL_BUTTON, TRIAL_NOTE } from "@/lib/sign-up";

const INCLUDED = ["No sales call", "Unlimited users", "Works with Claude and ChatGPT"];

const BUTTON =
	"inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 text-base font-medium leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

/** `from` tags the sign-up link so each page's closing band shows up separately in analytics. */
export function Closing({ from = "marketing-closing" }: { from?: ReferralSource }) {
	const signupUrl = cloudSignupUrl(from);
	return (
		<section className="relative overflow-hidden border-t border-zinc-200/80 bg-white">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgb(0_0_0/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.04)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_top,black,transparent_85%)]"
			/>
			<div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center md:px-6 lg:py-28">
				<h2 className="text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.03em] text-balance text-zinc-950 md:text-[3.5rem]">
					Start tracking your brand in AI today
				</h2>
				<p className="mt-5 max-w-[52ch] text-pretty text-base/7 text-zinc-600 md:text-lg/8">
					Add your website and see what AI says about you.
				</p>
				<div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
					<a
						href={signupUrl}
						onClick={() => trackEvent("signup_click", { from })}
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
				<p className="mt-5 text-balance text-sm text-zinc-500">
					{TRIAL_NOTE} {BUY_NOW_LINE}
				</p>
				<ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-zinc-600">
					{INCLUDED.map((item) => (
						<li key={item} className="inline-flex items-center gap-1.5">
							<Check className="size-4 text-blue-600" strokeWidth={2.5} aria-hidden="true" />
							{item}
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
