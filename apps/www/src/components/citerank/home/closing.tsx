import { Link } from "@tanstack/react-router";
import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight } from "lucide-react";
import { STARTER_PLAN } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { SIGN_UP_BUTTON } from "@/lib/sign-up";
import { Container, PRIMARY_BUTTON_LG, Reveal, SECONDARY_BUTTON_LG } from "../ui";

export function Closing({ from = "marketing-closing" }: { from?: ReferralSource }) {
	const signupUrl = cloudSignupUrl(from);
	return (
		<section className="relative overflow-hidden bg-paper">
			<div aria-hidden="true" className="pointer-events-none absolute inset-0" />
			<Container className="relative py-20 lg:py-24">
				<Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
					<h2 className="heading-2 text-zinc-950">Know where you stand in AI search</h2>
					<p className="body-8 mt-6 max-w-[60ch] text-zinc-600">
						Set up takes minutes. Plans from ${STARTER_PLAN.monthlyUsd} a month, cancel any time.
					</p>
					<div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
						<a href={signupUrl} onClick={() => trackEvent("signup_click", { from })} className={PRIMARY_BUTTON_LG}>
							{SIGN_UP_BUTTON}
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
						<Link to="/platform" className={SECONDARY_BUTTON_LG}>
							See how it works
						</Link>
					</div>
				</Reveal>
			</Container>
		</section>
	);
}
