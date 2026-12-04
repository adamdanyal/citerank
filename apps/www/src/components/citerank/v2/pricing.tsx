import { Link } from "@tanstack/react-router";
import { cloudSignupUrl, type ReferralSource } from "@workspace/config/referrals";
import { type ReactNode, useState } from "react";
import {
	CUSTOM_PLAN,
	FIRST_MONTH_OFFER,
	PRODUCT_PLANS,
	type ProductPlan,
	planTools,
	TOP_PLAN,
	TRIAL,
	usd,
	YEARLY_PERCENT_OFF,
	yearlyPerMonthUsd,
	yearlySavingUsd,
} from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { TRIAL_BUTTON } from "@/lib/sign-up";
import { AppLogo, appIconId } from "./app-logo";
import {
	ACTION,
	ACTION_QUIET,
	BODY,
	FOCUS,
	LEAD,
	LINK,
	PANEL_PAD_WIDE,
	Page,
	PanelHead,
	SMALL,
	SUBHEAD,
	Tick,
} from "./kit";

export type PlanKey = ProductPlan["key"];

type Billing = "monthly" | "annual";

const BILLING: { value: Billing; label: string }[] = [
	{ value: "monthly", label: "Monthly" },
	{ value: "annual", label: `Yearly, ${YEARLY_PERCENT_OFF}% off` },
];

const SIGN_UP_FROM: Record<PlanKey, ReferralSource> = {
	starter: "marketing-plan-starter",
	growth: "marketing-page-cta",
};

const count = (amount: number) => amount.toLocaleString("en-US");

/* What differs between the plans, one line each, then what both share. A plan with none of something says so, and the lists stay level. */
const LINES: ((plan: ProductPlan) => { figure?: string; text: string; shared?: boolean })[] = [
	(plan) => ({ figure: String(plan.brands), text: plan.brands === 1 ? "brand" : "brands" }),
	(plan) => ({ figure: count(plan.prompts), text: "questions tracked" }),
	(plan) => ({ figure: count(plan.siteAuditsPerMonth), text: "site audits a month" }),
	(plan) => ({ figure: count(plan.contentBriefsPerMonth), text: "content briefs a month" }),
	() => ({ figure: "Unlimited", text: "team members" }),
	() => ({ text: "API and MCP access", shared: true }),
	(plan) => (plan.addOns ? { text: "Add-ons for more tracking and brands", shared: true } : { text: "No add-ons" }),
];

function BillingSwitch({ billing, onChange }: { billing: Billing; onChange: (billing: Billing) => void }) {
	return (
		<fieldset className="inline-flex w-fit max-w-full gap-1 rounded-[10px] bg-zinc-100 p-1">
			<legend className="sr-only">Billing period</legend>
			{BILLING.map((option) => (
				<button
					key={option.value}
					type="button"
					aria-pressed={billing === option.value}
					onClick={() => onChange(option.value)}
					className={`h-11 rounded-[6px] px-4 text-[0.9375rem] font-medium whitespace-nowrap transition-[background-color,color,box-shadow] duration-150 sm:px-5 ${FOCUS} ${
						billing === option.value
							? "bg-white text-ink shadow-card ring-1 ring-zinc-200"
							: "text-zinc-600 hover:text-ink"
					}`}
				>
					{option.label}
				</button>
			))}
		</fieldset>
	);
}

/*
 * A plan on a card: a name, a price, its lines and a button. The one to pick
 * stands a head taller under a band that says so. Nothing has to be read
 * across, so a visitor can choose from one card alone.
 */
export function PlanCard({
	name,
	price,
	from = false,
	note,
	band,
	action,
	apps,
	className = "",
	children,
}: {
	name: string;
	price: string;
	/** The price is where the plan starts, not what it costs. */
	from?: boolean;
	note: ReactNode;
	/** Set on the plan to pick: the words on the band over it. */
	band?: string;
	action: ReactNode;
	/** The AI apps the plan covers, under its lines. */
	apps?: ReactNode;
	className?: string;
	children: ReactNode;
}) {
	return (
		<article
			className={`flex min-w-0 flex-col rounded-card bg-white shadow-lift ${
				band ? "overflow-hidden ring-2 ring-rust" : "ring-1 ring-zinc-200 md:mt-10"
			} ${className}`}
		>
			{band ? (
				<p className="flex h-10 items-center justify-center bg-rust px-4 text-center text-[0.9375rem] leading-tight font-medium text-paper">
					{band}
				</p>
			) : null}
			<div className="flex flex-1 flex-col p-6 lg:p-8">
				<h3 className={`${SUBHEAD} text-ink`}>{name}</h3>
				<p className="mt-5 flex flex-wrap items-baseline gap-x-2">
					{from ? <span className={`${BODY} text-zinc-600`}>From</span> : null}
					<span className="font-mono text-[clamp(2.25rem,1.2vw+1.625rem,2.75rem)] leading-none font-bold tracking-[-0.025em] text-ink tabular-nums">
						{price}
					</span>
					<span className={`${BODY} text-zinc-600`}>a month</span>
				</p>
				<p className={`${SMALL} mt-3 text-zinc-600`}>{note}</p>
				<ul className={`mt-6 space-y-4 border-t border-zinc-200 pt-6 ${apps ? "" : "flex-1"}`}>{children}</ul>
				{apps ? <div className="mt-6 flex-1 border-t border-zinc-200 pt-6">{apps}</div> : null}
				<div className="mt-8">{action}</div>
			</div>
		</article>
	);
}

/** One line of a plan. A plan with none of something says so with a dash, and the lists stay level. */
export function PlanLine({ children, none = false }: { children: ReactNode; none?: boolean }) {
	return (
		<li className={`flex items-start gap-3 text-[1.0625rem] leading-snug ${none ? "text-zinc-500" : "text-zinc-700"}`}>
			{none ? (
				<span
					aria-hidden="true"
					className="mt-px grid size-6 shrink-0 place-items-center rounded-full bg-paper-2 before:h-0.5 before:w-2.5 before:rounded-full before:bg-zinc-400"
				/>
			) : (
				<Tick tone="quiet" className="mt-px size-6" />
			)}
			<span>{children}</span>
		</li>
	);
}

export const PLAN_GRID = "grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6";

/* The AI apps a plan asks, each once a day. */
function PlanApps({ plan }: { plan: ProductPlan }) {
	const tools = planTools(plan);
	return (
		<>
			<p className="text-[1rem] leading-snug font-medium text-ink">{tools.length} AI tools, each asked once a day</p>
			<ul className="mt-4 space-y-2">
				{tools.map((tool) => (
					<li key={tool.id} className={`${SMALL} flex items-center gap-2.5 text-zinc-700`}>
						{tool.icon ? <AppLogo id={appIconId(tool.icon)} className="size-4" /> : null}
						{tool.label}
					</li>
				))}
			</ul>
		</>
	);
}

export function PlanTable({
	from = "home",
	recommended,
	children,
}: {
	from?: string;
	recommended?: { plan: PlanKey; label: string };
	/** More to say in the note under the cards, after the currency. */
	children?: ReactNode;
}) {
	const [billing, setBilling] = useState<Billing>("monthly");
	const recommendedKey = recommended?.plan ?? TOP_PLAN.key;
	const recommendedLabel = recommended?.label ?? "Recommended";

	return (
		<div>
			<BillingSwitch billing={billing} onChange={setBilling} />

			<div className={`mt-8 ${PLAN_GRID}`}>
				{PRODUCT_PLANS.map((plan) => {
					const isRecommended = plan.key === recommendedKey;
					const signupUrl = cloudSignupUrl(SIGN_UP_FROM[plan.key]);
					return (
						<PlanCard
							key={plan.key}
							name={plan.name}
							price={usd(billing === "monthly" ? plan.monthlyUsd : yearlyPerMonthUsd(plan))}
							apps={<PlanApps plan={plan} />}
							note={
								billing === "annual"
									? `Billed ${usd(plan.yearlyUsd)} a year, saves ${usd(yearlySavingUsd(plan))}`
									: `Or ${usd(yearlyPerMonthUsd(plan))} a month, billed yearly`
							}
							band={isRecommended ? recommendedLabel : undefined}
							action={
								<>
									<a
										href={signupUrl}
										onClick={() => trackEvent("plan_click", { plan: plan.key, from })}
										className={`w-full ${isRecommended ? ACTION : ACTION_QUIET}`}
									>
										{TRIAL_BUTTON}
									</a>
									<p className={`${SMALL} mt-3 text-center text-zinc-600`}>Card required</p>
								</>
							}
						>
							{LINES.map((line) => {
								const { figure, text, shared } = line(plan);
								return (
									<PlanLine key={text} none={!figure && !shared}>
										{figure ? <strong className="font-medium text-ink tabular-nums">{figure}</strong> : null}
										{figure ? " " : null}
										{text}
									</PlanLine>
								);
							})}
						</PlanCard>
					);
				})}
				<PlanCard
					name={CUSTOM_PLAN.name}
					price={usd(CUSTOM_PLAN.fromMonthlyUsd)}
					from
					note="Sold by contract"
					className="md:max-xl:col-span-2"
					action={
						<a href="mailto:team@citerank.com?subject=Custom%20plan" className={`w-full ${ACTION_QUIET}`}>
							Email us
						</a>
					}
				>
					<PlanLine>
						From <strong className="font-medium text-ink tabular-nums">{count(CUSTOM_PLAN.prompts)}</strong> questions
						tracked
					</PlanLine>
					<PlanLine>More brands, by contract</PlanLine>
					<PlanLine>Claude tracking can be added</PlanLine>
					<PlanLine>Single sign-on</PlanLine>
					<PlanLine>Every add-on</PlanLine>
				</PlanCard>
			</div>
			<p className={`${SMALL} mt-8 max-w-[80ch] text-zinc-600`}>
				Prices in US dollars. The trial lasts {TRIAL.days} days, and your plan starts when it ends. Or buy now and take{" "}
				{FIRST_MONTH_OFFER.percentOff}% off your first month on a monthly plan, with no trial.
				{children ? <> {children}</> : null}
			</p>
		</div>
	);
}

export function Pricing({
	lede = `Start with a ${TRIAL.days}-day free trial. Cancel any time.`,
	recommended,
}: {
	lede?: ReactNode;
	recommended?: { plan: PlanKey; label: string };
} = {}) {
	return (
		<section id="pricing" className={`relative bg-white ${PANEL_PAD_WIDE}`}>
			<Page>
				<PanelHead title="Simple pricing">
					<p className={`${LEAD} text-zinc-600`}>{lede}</p>
				</PanelHead>

				<div className="mt-8 lg:mt-10">
					<PlanTable recommended={recommended}>
						<Link to="/pricing" className={`${LINK} text-ink`}>
							Compare the plans and add-ons
						</Link>
						.
					</PlanTable>
				</div>
			</Page>
		</section>
	);
}
