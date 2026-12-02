/**
 * /choose-plan — checkout-first cloud onboarding.
 *
 * An authenticated org with no active subscription lands here (redirected from
 * the app routes) and can't reach anything else until Stripe Checkout
 * completes. The plan catalog renders straight from packages/config/plans —
 * pricing changes never touch this file. After Checkout returns
 * (?status=success) the page polls until the webhook lands, then enters the
 * app.
 */

import { IconCheck } from "@tabler/icons-react";
import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { isPlanKey, PLANS, type PlanKey } from "@workspace/config/plans";
import { hasTrial, TRIAL_PLAN_NAMES, TRIAL_PLANS, TRIAL_RATE_NOTE } from "@workspace/config/trial";
import { authClient } from "@workspace/lib/auth/client";
import { Alert, AlertDescription } from "@workspace/ui/components/alert";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { Spinner } from "@workspace/ui/components/spinner";
import { Switch } from "@workspace/ui/components/switch";
import { trackAdConversion } from "@workspace/ui/lib/ad-tags";
import { useEffect, useState } from "react";
import { z } from "zod";
import { LegalConsentNotice } from "@/components/legal-consent-notice";
import { PlanComparison } from "@/components/plan-comparison";
import { forgetPaywall } from "@/lib/billing/queries";
import { invalidateOrganizations } from "@/lib/organizations/queries";
import { pageHead } from "@/lib/route-head";
import { getBillingStateFn, getPaywallStateFn, type PaywallRequired, type PaywallState } from "@/server/billing";

const searchSchema = z.object({
	status: z.enum(["success"]).optional(),
	org: z.string().optional(),
});

export const Route = createFileRoute("/_authed/choose-plan")({
	staticData: { crumb: "Choose a plan", shell: "account" },
	validateSearch: searchSchema,
	loaderDeps: ({ search }) => ({ status: search.status, org: search.org }),
	// The explicit return type breaks the type-inference cycle created by this
	// loader and the app loaders redirecting into each other's typed routes.
	loader: async ({ deps }): Promise<PaywallState> => {
		const paywall = await getPaywallStateFn({ data: { organizationId: deps.org } });
		// Already entitled (or not a cloud deployment): nothing to choose. Asking
		// about the same org the gate asked about is what keeps this from bouncing
		// the user back and forth with a gate that disagrees.
		if (!paywall.needsPlan && deps.status !== "success") {
			throw redirect({ to: "/app" });
		}
		return paywall;
	},
	head: pageHead({ description: "Pick a plan to start tracking how AI answer engines talk about your brand." }),
	component: ChoosePlanPage,
});

function ChoosePlanPage() {
	const paywall = Route.useLoaderData();
	const { status, org } = Route.useSearch();

	// The loader redirects an entitled org away unless it is returning from
	// checkout, which the first branch handles.
	const body =
		status === "success" ? (
			<ActivatingOrganization organizationId={org} />
		) : paywall.needsPlan ? (
			<PlanPicker paywall={paywall} />
		) : null;

	return body;
}

/** Read back what the webhook recorded rather than trusting the success URL. */
async function reportPurchase(organizationId: string, email: string): Promise<void> {
	const { subscription } = await getBillingStateFn({ data: { organizationId } });
	if (!subscription?.stripeSubscriptionId || !isPlanKey(subscription.plan)) return;
	// A trial has taken no money yet, so it isn't revenue to report.
	if (subscription.status === "trialing") return;
	const plan = PLANS[subscription.plan];
	trackAdConversion("purchase", {
		id: subscription.stripeSubscriptionId,
		valueUsd: subscription.billingInterval === "year" ? plan.annualPriceUsd : plan.monthlyPriceUsd,
		email,
	});
}

/** Post-checkout: wait for the Stripe webhook to record the subscription. */
function ActivatingOrganization({ organizationId }: { organizationId?: string }) {
	const { session } = Route.useRouteContext();
	const email = session.user.email;
	const navigate = useNavigate();
	const queryClient = useQueryClient();

	useEffect(() => {
		let cancelled = false;
		const poll = async () => {
			for (let i = 0; i < 30 && !cancelled; i++) {
				const state = await getPaywallStateFn({ data: { organizationId } });
				if (!state.needsPlan) {
					if (organizationId) void reportPurchase(organizationId, email);
					forgetPaywall(queryClient);
					// /app routes on whether the organization may create a brand, which the plan just changed.
					await invalidateOrganizations(queryClient);
					navigate({ to: "/app" });
					return;
				}
				await new Promise((resolve) => setTimeout(resolve, 2000));
			}
		};
		void poll();
		return () => {
			cancelled = true;
		};
	}, [navigate, organizationId, queryClient, email]);

	return (
		<div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-8 text-center">
			<Spinner className="size-8 text-muted-foreground" />
			<h1 className="text-2xl font-bold">Activating your organization…</h1>
			<p className="text-muted-foreground">Checkout complete. Finishing setup, which takes a few seconds.</p>
		</div>
	);
}

/** What the trial costs, when the card is charged and what the free days get, each on its own line. */
function TrialOffer({ days, annual }: { days: number; annual: boolean }) {
	const prices = TRIAL_PLANS.map((key) => {
		const plan = PLANS[key];
		const price = annual ? `$${plan.annualPriceUsd.toLocaleString()} a year` : `$${plan.monthlyPriceUsd} a month`;
		return `${plan.name} ${price}`;
	});
	const points = [
		// A no-break space, so the day number never drops onto a line of its own.
		`You pay $0 today. On day\u00a0${days + 1} your card is charged for the plan you chose: ${prices.join(", ")}.`,
		`Cancel in the first ${days} days and you pay nothing.`,
		TRIAL_RATE_NOTE,
	];
	return (
		<section className="mx-auto max-w-3xl rounded-lg border border-primary/40 bg-primary/5 px-5 py-4">
			<h2 className="text-lg font-semibold">
				Try {TRIAL_PLAN_NAMES} free for {days} days
			</h2>
			<ul className="mt-3 space-y-2">
				{points.map((point) => (
					<li key={point} className="flex items-start gap-2.5">
						<IconCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
						<span>{point}</span>
					</li>
				))}
			</ul>
		</section>
	);
}

function PlanPicker({ paywall }: { paywall: PaywallRequired }) {
	const { session } = Route.useRouteContext();
	const { id: userId, email } = session.user;
	const [annual, setAnnual] = useState(false);
	const [subscribing, setSubscribing] = useState<PlanKey | null>(null);
	const [error, setError] = useState<string | null>(null);
	const isAdmin = paywall.isOrgAdmin;
	const { trialDays } = paywall;

	// Every new cloud account lands here first, whether it signed up with a
	// password or with Google, so this is where a signup is complete.
	useEffect(() => {
		trackAdConversion("sign_up", { id: userId, email });
	}, [userId, email]);

	const subscribe = async (plan: PlanKey) => {
		setSubscribing(plan);
		setError(null);
		const origin = window.location.origin;
		const { error: upgradeError } = await authClient.subscription.upgrade({
			plan,
			annual,
			referenceId: paywall.organizationId,
			customerType: "organization",
			successUrl: `${origin}/choose-plan?status=success&org=${encodeURIComponent(paywall.organizationId)}`,
			cancelUrl: `${origin}/choose-plan?org=${encodeURIComponent(paywall.organizationId)}`,
			disableRedirect: false,
		});
		if (upgradeError) {
			setError(upgradeError.message ?? "Could not start checkout");
			setSubscribing(null);
		}
	};

	return (
		// `w-full`: centred with auto margins this box sizes to its content, and the
		// comparison table's minimum width would then stretch the whole page past a phone's screen.
		<div className="mx-auto w-full max-w-6xl space-y-8 p-8">
			<div className="space-y-2 text-center">
				<h1 className="text-3xl font-bold">Choose your plan</h1>
				<p className="text-muted-foreground">Start tracking how AI answer engines talk about your brand.</p>
				<div className="flex items-center justify-center gap-3 pt-2">
					<span className={annual ? "text-muted-foreground" : "font-medium"}>Monthly</span>
					<Switch checked={annual} onCheckedChange={setAnnual} aria-label="Annual billing" />
					<span className={annual ? "font-medium" : "text-muted-foreground"}>
						Annual <Badge variant="secondary">2 months free</Badge>
					</span>
				</div>
			</div>

			{trialDays !== null && <TrialOffer days={trialDays} annual={annual} />}
			{!isAdmin && (
				<Alert>
					<AlertDescription>
						Only an organization admin can choose a plan. Ask the person who created this organization.
					</AlertDescription>
				</Alert>
			)}
			{error && (
				<Alert variant="destructive">
					<AlertDescription>{error}</AlertDescription>
				</Alert>
			)}

			<PlanComparison
				annual={annual}
				highlightPlan="pro"
				renderAction={(plan) => {
					const action = trialDays !== null && hasTrial(plan.key) ? "Start Free Trial" : "Subscribe";
					return (
						<Button
							className="w-full"
							size="sm"
							// The column header carries the plan name; a screen reader
							// reaching the button on its own would hear four of "Subscribe".
							aria-label={action === "Subscribe" ? `Subscribe to ${plan.name}` : `${action} on ${plan.name}`}
							disabled={!isAdmin || subscribing !== null}
							onClick={() => subscribe(plan.key)}
						>
							{subscribing === plan.key ? <Spinner /> : action}
						</Button>
					);
				}}
			/>

			<LegalConsentNotice action="subscribing" />

			<p className="text-center text-sm text-muted-foreground">
				Need more brands, any other models, higher numbers of samples, SSO, white label, or custom limits?{" "}
				<a className="underline" href="mailto:team@citerank.com?subject=CiteRank.com%20custom%20plan">
					Talk to us about a custom plan
				</a>
				.
			</p>
		</div>
	);
}
