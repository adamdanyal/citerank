import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { ArrowRight, Check } from "lucide-react";
import { ENTRY_PLAN, PRODUCT_PLANS, type ProductPlan, planTools, STARTER_PLAN, TOP_PLAN, usd } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { PLAN_BUTTON } from "@/lib/sign-up";
import { SectionHeading } from "./ui";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";
const LINK = `inline-flex items-center gap-1 rounded-sm font-medium text-zinc-950 underline decoration-zinc-300 decoration-dotted underline-offset-4 hover:text-blue-700 ${FOCUS}`;

const SIGN_UP_FROM: Record<ProductPlan["key"], ReferralSource> = {
	lite: "marketing-plan-lite",
	starter: "marketing-plan-starter",
	growth: "marketing-page-cta",
};

const BEST_FOR: Record<ProductPlan["key"], string> = {
	lite: "Best for keeping watch",
	starter: "Best for one brand",
	growth: "Best for several brands, and agencies",
};

function lines(plan: ProductPlan): string[] {
	const brands = `${plan.brands} ${plan.brands === 1 ? "brand" : "brands"}`;
	const tools = `${planTools(plan).length} AI tools on every question`;
	if (!plan.agentsAndContent) {
		return [brands, `${plan.prompts} questions asked every 7 days`, tools, "To look at only, no AI agents or content"];
	}
	return [
		brands,
		`${plan.prompts} questions asked every day`,
		tools,
		`${plan.contentBriefsPerMonth} content briefs a month`,
		`${plan.siteAuditsPerMonth} site audits a month`,
		"Unlimited users",
	];
}

/*
 * What it costs, said in one paragraph before the two plans, so a visitor has
 * the whole offer without reading a card. Each plan then says who it is for.
 */
export function HomePricing({ centered = false }: { centered?: boolean }) {
	return (
		<section id="price" className="scroll-mt-20 border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-24">
				<SectionHeading
					align={centered ? "center" : "left"}
					title={
						<>
							What it costs, <span className="text-blue-600">in plain words</span>
						</>
					}
					lede={`${ENTRY_PLAN.name} is ${usd(ENTRY_PLAN.monthlyUsd)} a month for ${ENTRY_PLAN.prompts} questions, asked every 7 days. ${STARTER_PLAN.name} is ${usd(STARTER_PLAN.monthlyUsd)} a month for ${STARTER_PLAN.prompts} questions, asked every day. ${TOP_PLAN.name} is ${usd(TOP_PLAN.monthlyUsd)} a month for ${TOP_PLAN.brands} brands and ${TOP_PLAN.prompts} questions. Your first check is free, with no card, and you can cancel any time.`}
				/>
				<ul className="mt-10 grid gap-5 lg:grid-cols-3">
					{PRODUCT_PLANS.map((plan) => {
						const top = plan.key === STARTER_PLAN.key;
						return (
							<li
								key={plan.key}
								className={`flex min-w-0 flex-col rounded-2xl p-6 ring-1 sm:p-8 ${top ? "bg-blue-50/60 ring-blue-200" : "bg-white ring-zinc-200"}`}
							>
								<p className="text-[15px] font-semibold text-zinc-950">{plan.name}</p>
								<p className="mt-1 text-sm text-zinc-600">{BEST_FOR[plan.key]}</p>
								<p className="mt-5 flex items-baseline gap-1.5">
									<span className="text-[2.5rem] leading-none font-semibold tracking-[-0.03em] text-zinc-950 tabular-nums">
										{usd(plan.monthlyUsd)}
									</span>
									<span className="text-sm text-zinc-600">a month</span>
								</p>
								<ul className="mt-6 space-y-2.5">
									{lines(plan).map((line) => (
										<li key={line} className="flex gap-2.5 text-[15px]/6 text-zinc-700">
											<Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-blue-600" />
											{line}
										</li>
									))}
								</ul>
								<a
									href={cloudSignupUrl(SIGN_UP_FROM[plan.key])}
									onClick={() => trackEvent("plan_click", { plan: plan.key, from: "home" })}
									className={`mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-[15px] font-medium transition-colors ${FOCUS} ${
										top
											? "bg-blue-600 text-white hover:bg-blue-700"
											: "bg-white text-zinc-950 ring-1 ring-inset ring-zinc-300 hover:bg-zinc-50"
									}`}
								>
									{PLAN_BUTTON}
									<ArrowRight aria-hidden="true" className="size-4" />
								</a>
								<p className="mt-3 text-center text-[13px] text-zinc-600">First check free. No card.</p>
							</li>
						);
					})}
				</ul>
				<p className={`mt-6 text-sm ${centered ? "text-center" : ""}`}>
					<a href="/pricing" className={LINK}>
						See everything in each plan
						<ArrowRight aria-hidden="true" className="size-3.5" />
					</a>
				</p>
			</div>
		</section>
	);
}

const STEPS: [string, string][] = [
	[
		"See your free first check",
		"Enter your website and create your account. Your questions are asked once, free and with no card.",
	],
	[
		"Tell us about your brand",
		"The app suggests your topics, buyer questions and competitors. Keep them or change them.",
	],
	[
		"Start monitoring, fixing and growing",
		"Pick a plan and your questions are asked again and again. On Starter and Growth, our AI agents write and update pages for your site.",
	],
];

/* A customer's path as three cards: the trial, their brand, then the work the product does. The first says a card is needed. */
export function HowStartingWorks() {
	return (
		<section className="border-t border-zinc-200/80 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-24">
				<SectionHeading align="center" title="How it works" />
				<ol className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-14">
					{STEPS.map(([lead, rest], index) => (
						<li key={lead} className="min-w-0 rounded-2xl bg-zinc-50 p-6 shadow-card ring-1 ring-zinc-200/80 sm:p-8">
							<span
								aria-hidden="true"
								className="grid size-10 place-items-center rounded-xl bg-blue-600 text-[1.0625rem] font-semibold text-white tabular-nums"
							>
								{index + 1}
							</span>
							<h3 className="mt-5 text-xl font-semibold tracking-[-0.01em] text-zinc-950">{lead}</h3>
							<p className="mt-2 text-pretty text-[15px]/6 text-zinc-600">{rest}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}

/* How a page ends before its questions: the three steps, then the price in plain words. */
export function StartAndPrice() {
	return (
		<>
			<HowStartingWorks />
			<HomePricing centered />
		</>
	);
}
