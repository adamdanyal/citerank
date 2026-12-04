import { Link } from "@tanstack/react-router";
import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight, Check } from "lucide-react";
import {
	CUSTOM_PLAN,
	FIRST_MONTH_OFFER,
	PRODUCT_PLANS,
	type ProductPlan,
	planTools,
	TRIAL,
	toolNames,
	usd,
	YEARLY_PERCENT_OFF,
} from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { CARD, SectionHeading } from "./ui";

const FROM: Record<ProductPlan["key"], ReferralSource> = {
	starter: "marketing-plan-starter",
	growth: "marketing-page-cta",
};

function planLines(plan: ProductPlan): string[] {
	const tools = planTools(plan);
	return [
		`${plan.brands} brand${plan.brands === 1 ? "" : "s"}, ${plan.prompts} questions`,
		tools.length <= 2 ? toolNames(tools) : `${tools.length} AI tools`,
		"Every question asked once a day",
		`${plan.siteAuditsPerMonth} site audits and ${plan.contentBriefsPerMonth} content briefs a month`,
		...plan.adds,
	];
}

/** The whole card is the link, so any click on a plan starts sign-up. */
function PlanCard({ plan }: { plan: ProductPlan }) {
	const from = FROM[plan.key];
	return (
		<a
			href={cloudSignupUrl(from)}
			onClick={() => trackEvent("signup_click", { from })}
			className={`group relative flex flex-col p-6 transition hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${CARD}`}
		>
			<span className="flex items-center justify-between text-base font-semibold text-zinc-950">
				{plan.name}
				<ArrowRight
					className="size-4 text-zinc-300 transition group-hover:translate-x-0.5 group-hover:text-blue-600"
					aria-hidden="true"
				/>
			</span>
			<span className="mt-2 flex items-baseline gap-1">
				<span className="text-4xl font-semibold tracking-[-0.035em] text-zinc-950 tabular-nums">
					{usd(plan.monthlyUsd)}
				</span>
				<span className="text-sm text-zinc-500">a month</span>
			</span>
			<span className="mt-1 text-[13px] text-zinc-500">
				or {usd(plan.yearlyUsd)} for a year, {YEARLY_PERCENT_OFF}% off
			</span>
			<ul className="mt-5 space-y-2.5 text-sm">
				{planLines(plan).map((line) => (
					<li key={line} className="flex items-start gap-2 text-zinc-700">
						<Check className="mt-0.5 size-4 shrink-0 text-blue-600" strokeWidth={2.5} aria-hidden="true" />
						{line}
					</li>
				))}
			</ul>
		</a>
	);
}

const LINK = "group inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700";

export function Plans() {
	return (
		<section id="pricing" className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-20 md:px-6 lg:py-28">
				<SectionHeading
					align="center"
					title="Two plans, and a custom one"
					lede={`Start with a ${TRIAL.days}-day free trial, or buy now and take ${FIRST_MONTH_OFFER.percentOff}% off your first month.`}
				/>

				<div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
					{PRODUCT_PLANS.map((plan) => (
						<PlanCard key={plan.key} plan={plan} />
					))}
				</div>

				<p className="mx-auto mt-4 max-w-4xl text-pretty text-center text-[13px]/5 text-zinc-500">
					The trial needs a card, and your plan starts when the {TRIAL.days} days end. The{" "}
					{FIRST_MONTH_OFFER.percentOff}% offer is for a monthly plan bought without the trial.
				</p>

				<div className="mx-auto mt-4 flex max-w-4xl flex-col gap-4 rounded-2xl bg-zinc-50/80 p-6 ring-1 ring-zinc-200/80 md:flex-row md:items-center md:justify-between md:gap-8">
					<div>
						<h3 className="text-base font-semibold text-zinc-950">
							{CUSTOM_PLAN.name}, from {usd(CUSTOM_PLAN.fromMonthlyUsd)} a month
						</h3>
						<p className="mt-2 text-pretty text-sm/6 text-zinc-600">
							By contract, from {CUSTOM_PLAN.prompts.toLocaleString("en-US")} questions. Claude tracking and single
							sign-on can be added.
						</p>
					</div>
					<a href="mailto:team@citerank.com?subject=Custom%20plan" className={`shrink-0 ${LINK}`}>
						Email us
						<ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
					</a>
				</div>

				<div className="mt-10 flex justify-center">
					<Link to="/pricing" className={LINK}>
						Compare the plans and add-ons
						<ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
					</Link>
				</div>
			</div>
		</section>
	);
}
