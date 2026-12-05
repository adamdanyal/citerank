import { cloudSignupUrl } from "@workspace/config/referrals";
import { ChevronDown, Minus } from "lucide-react";
import { useId, useState } from "react";
import { type Cell, type CompareGroup, PLAN_COMPARISON } from "@/data/plan-comparison";
import { CUSTOM_PLAN, ENTRY_PLAN, TOP_PLAN, usd } from "@/data/product";
import { trackEvent } from "@/lib/posthog";
import { ACTION_SM, BODY, FOCUS, HEADING, LEAD, SMALL, Tick } from "../v2/kit";

const COLUMNS = "grid grid-cols-3 gap-x-3 sm:grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(0,1fr))] sm:gap-x-6";

const PLANS = [
	{
		name: ENTRY_PLAN.name,
		price: `${usd(ENTRY_PLAN.monthlyUsd)} a month`,
		href: cloudSignupUrl("marketing-plan-starter"),
	},
	{ name: TOP_PLAN.name, price: `${usd(TOP_PLAN.monthlyUsd)} a month`, href: cloudSignupUrl("marketing-page-cta") },
	{ name: CUSTOM_PLAN.name, price: "Billed yearly", href: "mailto:team@citerank.com?subject=Custom%20plan" },
];

const QUIET_BUTTON = `inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-[0.9375rem] font-medium text-ink ring-1 ring-zinc-200 transition-colors hover:bg-zinc-50 ${FOCUS}`;

function Value({ cell }: { cell: Cell }) {
	if (cell === true) {
		return (
			<>
				<Tick tone="quiet" className="mx-auto size-5" />
				<span className="sr-only">Included</span>
			</>
		);
	}
	if (cell === false) {
		return (
			<>
				<Minus className="mx-auto size-4 text-zinc-400" aria-hidden="true" />
				<span className="sr-only">Not included</span>
			</>
		);
	}
	return <span className="font-medium text-ink">{cell}</span>;
}

function Group({ group, open, onToggle }: { group: CompareGroup; open: boolean; onToggle: () => void }) {
	const id = useId();
	return (
		<section className="border-t border-zinc-200">
			<h3>
				<button
					type="button"
					aria-expanded={open}
					aria-controls={id}
					onClick={onToggle}
					className={`flex w-full items-center gap-3 py-5 text-left ${FOCUS}`}
				>
					<span className="text-[1.0625rem] font-semibold text-ink">{group.title}</span>
					<span className={`${SMALL} text-zinc-500`}>{group.rows.length} rows</span>
					<ChevronDown
						className={`ml-auto size-5 shrink-0 text-zinc-500 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
						aria-hidden="true"
					/>
				</button>
			</h3>
			<ul id={id} hidden={!open}>
				{group.rows.map((row) => (
					<li key={row.label} className={`${COLUMNS} items-center gap-y-2 border-t border-zinc-100 py-3.5`}>
						<p className="col-span-3 text-[0.9375rem] leading-snug text-zinc-700 sm:col-span-1">{row.label}</p>
						{row.cells.map((cell, index) => (
							<p key={PLANS[index].name} className="min-w-0 text-center text-[0.9375rem] leading-snug">
								<span className="block text-[0.75rem] text-zinc-500 sm:sr-only">{PLANS[index].name}</span>
								<Value cell={cell} />
							</p>
						))}
					</li>
				))}
			</ul>
		</section>
	);
}

/*
 * Every limit and feature, plan by plan. From a tablet up the plans' names stay
 * on screen while the rows scroll under them. On a phone a row is its name with
 * the three values under it, each under its plan's name, so nothing scrolls
 * sideways at any width.
 */
export function Compare() {
	const [shown, setShown] = useState(true);
	const [closed, setClosed] = useState<ReadonlySet<string>>(new Set());
	const allClosed = closed.size === PLAN_COMPARISON.length;
	const tableId = useId();

	function toggle(title: string) {
		setClosed((current) => {
			const next = new Set(current);
			if (next.has(title)) next.delete(title);
			else next.add(title);
			return next;
		});
	}

	return (
		<div>
			<div className="mx-auto max-w-[46rem] text-center">
				<p className="mx-auto w-fit rounded-full bg-white px-3 py-1 text-[0.8125rem] font-medium text-zinc-600 ring-1 ring-zinc-200">
					{ENTRY_PLAN.name}, {TOP_PLAN.name} and {CUSTOM_PLAN.name}
				</p>
				<h2 className={`${HEADING} mt-5 text-ink`}>Compare plans and features</h2>
				<p className={`${LEAD} mt-4 text-zinc-600`}>
					Every plan has the core features. The limits and the AI tools differ.
				</p>
				<button
					type="button"
					aria-expanded={shown}
					aria-controls={tableId}
					onClick={() => setShown((current) => !current)}
					className={`${QUIET_BUTTON} mt-6`}
				>
					{shown ? "Hide plan comparison" : "Show plan comparison"}
					<ChevronDown
						className={`size-4 transition-transform duration-200 ${shown ? "rotate-180" : ""}`}
						aria-hidden="true"
					/>
				</button>
			</div>

			<div
				id={tableId}
				hidden={!shown}
				className="mt-10 rounded-card bg-white px-4 shadow-lift ring-1 ring-zinc-200 sm:px-8"
			>
				<div className={`${COLUMNS} z-10 items-end rounded-t-card bg-white py-5 sm:sticky sm:top-14`}>
					<div className="col-span-3 sm:col-span-1 sm:self-center">
						<button
							type="button"
							onClick={() => setClosed(allClosed ? new Set() : new Set(PLAN_COMPARISON.map((group) => group.title)))}
							className={QUIET_BUTTON}
						>
							{allClosed ? "Expand all" : "Collapse all"}
						</button>
					</div>
					{PLANS.map((plan, index) => (
						<div key={plan.name} className="min-w-0 text-center">
							<p className="text-[1rem] font-semibold text-ink">{plan.name}</p>
							<p className={`${SMALL} text-zinc-600`}>{plan.price}</p>
							<a
								href={plan.href}
								onClick={() => trackEvent("plan_click", { plan: plan.name.toLowerCase(), from: "pricing-compare" })}
								className={`${ACTION_SM} mt-3 max-sm:hidden`}
							>
								{index === PLANS.length - 1 ? "Contact us" : "Get started"}
							</a>
						</div>
					))}
				</div>
				{PLAN_COMPARISON.map((group) => (
					<Group key={group.title} group={group} open={!closed.has(group.title)} onToggle={() => toggle(group.title)} />
				))}
			</div>
			<p className={`${BODY} sr-only`}>A tick means the plan includes the feature. A dash means it does not.</p>
		</div>
	);
}
