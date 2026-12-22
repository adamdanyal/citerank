import { ArrowRight } from "lucide-react";
import { PricingPlans } from "@/components/citerank/pricing/plans";
import { ENTRY_PLAN, STARTER_PLAN, TOP_PLAN, usd } from "@/data/product";
import { SectionHeading } from "./ui";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";
const LINK = `inline-flex items-center gap-1 rounded-sm font-medium text-zinc-950 underline decoration-zinc-300 decoration-dotted underline-offset-4 hover:text-blue-700 ${FOCUS}`;

/*
 * What it costs, said in one paragraph before the plans, so a visitor has the
 * whole offer without reading a card. The cards are the pricing page's own.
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
				<div className="mt-10">
					<PricingPlans from="home" />
				</div>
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

/* A customer's path as three cards: the free first check, their brand, then the work the product does. */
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
