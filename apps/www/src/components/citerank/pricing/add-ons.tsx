import type { ReactNode } from "react";
import {
	type AddOn,
	addOnsOnSale,
	allTools,
	ENTRY_PLAN,
	SLOT_DISCOUNT_STEPS,
	SLOTS_PER_PACK,
	TOP_PLAN,
	usd,
} from "@/data/product";
import { BODY, CARD_LIFT, LiftedRows, SMALL, SoonTag, SUBHEAD, Tick } from "../v2/kit";
import { NOTE_BOX, SectionHead } from "./parts";

interface PriceLevel {
	monthlyUsd: number;
	yearlyUsd: number;
	tools: string[];
}

/** Packs of extra tracking that cost the same stand on one card, the cheapest first. */
function priceLevels(slots: AddOn[]): PriceLevel[] {
	const prices = [...new Set(slots.map((addOn) => addOn.monthlyUsd ?? 0))].sort((a, b) => a - b);
	return prices.map((price) => {
		const packs = slots.filter((addOn) => addOn.monthlyUsd === price);
		return {
			monthlyUsd: price,
			yearlyUsd: packs[0]?.yearlyUsd ?? price * 10,
			tools: packs.map((addOn) => addOn.label),
		};
	});
}

const COLUMNS: Record<number, string> = {
	2: "md:grid-cols-2",
	3: "md:grid-cols-3",
	4: "md:grid-cols-2 xl:grid-cols-4",
};

const FIGURE =
	"block font-mono text-[clamp(2.25rem,1.2vw+1.625rem,2.75rem)] leading-none font-bold tracking-[-0.025em] text-ink tabular-nums";
/* Three across on a tablet the cards are narrow, so they take less padding and the names a smaller size, and each name keeps to one line. */
const PACK_CARD = `${CARD_LIFT} min-w-0 p-6 lg:p-8`;
const TOOL_LIST =
	"mt-6 space-y-3 border-t border-zinc-200 pt-6 text-[1rem] leading-snug text-ink md:max-lg:text-[0.875rem]";
const TOOL = "flex items-start gap-3";

/* Each step on a line of its own: the part of the month's packs it covers, then the rate. The first column has one width, so the rates line up. */
function DiscountSteps() {
	return (
		<>
			{SLOT_DISCOUNT_STEPS.map((step, index) => {
				const next = SLOT_DISCOUNT_STEPS[index + 1];
				return (
					<span key={step.fromMonthlyUsd} className="block text-ink tabular-nums">
						<span className="inline-block w-[9.5rem]">
							{next
								? `${usd(step.fromMonthlyUsd)} to ${usd(next.fromMonthlyUsd)}`
								: `Above ${usd(step.fromMonthlyUsd)}`}
						</span>
						{step.percentOff}% off
					</span>
				);
			})}
			<span className="mt-2 block">
				Counted on what your packs cost in a month, at list price. Each rate applies to its own part only, so the first{" "}
				{usd(SLOT_DISCOUNT_STEPS[0].fromMonthlyUsd)} has no discount.
			</span>
		</>
	);
}

function Lines({ lines, note }: { lines: string[]; note: string }) {
	return (
		<>
			{lines.map((line) => (
				<span key={line} className="block text-ink">
					{line}
				</span>
			))}
			<span className="mt-2 block">{note}</span>
		</>
	);
}

/*
 * Extra tracking first, a card for each price with the AI tools sold at it, and
 * one more for the tools that are not running yet. Then the discount, the
 * yearly price and the other add-ons, a row each. A kind with nothing on sale
 * is left out.
 */
export function AddOns() {
	const levels = priceLevels(addOnsOnSale("slots"));
	const soonTools = allTools().filter((tool) => tool.soon);
	const brand = addOnsOnSale("brand")[0];
	const aiUsage = addOnsOnSale("ai-usage");
	const storage = addOnsOnSale("storage");
	const cards = levels.length + (soonTools.length > 0 ? 1 : 0);

	const rows: { title: string; body: ReactNode }[] = [];
	if (levels.length > 0) {
		rows.push(
			{
				title: "Volume discount on extra tracking",
				body: <DiscountSteps />,
			},
			{
				title: "Pay by the year",
				body: (
					<Lines
						lines={["A year costs ten months"]}
						note="On a yearly plan, extra tracking and extra brands are paid by the year, so two months in twelve are free."
					/>
				),
			},
		);
	}
	if (brand?.monthlyUsd && brand.yearlyUsd) {
		rows.push({
			title: "Extra brand",
			body: (
				<Lines
					lines={[`${usd(brand.monthlyUsd)} a month, or ${usd(brand.yearlyUsd)} a year`]}
					note="For each brand beyond the ones in your plan."
				/>
			),
		});
	}
	if (aiUsage.length > 0) {
		rows.push({
			title: "AI usage top-up",
			body: (
				<Lines
					lines={aiUsage.map((addOn) => `${addOn.label.replace("AI usage ", "")} for ${usd(addOn.onceUsd ?? 0)}`)}
					note={`One payment each. 5x is five times ${ENTRY_PLAN.name}’s AI usage.`}
				/>
			),
		});
	}
	if (storage.length > 0) {
		rows.push({
			title: "Storage",
			body: (
				<Lines
					lines={storage.map(
						(addOn) => `${addOn.label.replace("Storage ", "")} for ${usd(addOn.monthlyUsd ?? 0)} a month`,
					)}
					note="For the files your workspace keeps."
				/>
			),
		});
	}

	return (
		<div>
			<SectionHead label="Add-ons" title="Add more tracking, tool by tool">
				Buy only the extra you need, on {TOP_PLAN.name} and custom plans.
			</SectionHead>

			{levels.length > 0 ? (
				<p className={`${NOTE_BOX} mt-6`}>
					Each pack adds {SLOTS_PER_PACK} tracked questions on one AI tool, asked once a day.
				</p>
			) : null}
			{cards > 0 ? (
				<ul className={`mt-10 grid grid-cols-[minmax(0,1fr)] gap-5 lg:gap-8 ${COLUMNS[cards] ?? ""}`}>
					{levels.map((level) => (
						<li key={level.monthlyUsd} className={PACK_CARD}>
							<h3>
								<span className={FIGURE}>{usd(level.monthlyUsd)}</span>{" "}
								<span className={`${BODY} mt-3 block font-medium text-ink`}>
									per {SLOTS_PER_PACK} questions a month
								</span>
							</h3>
							<p className={`${SMALL} mt-1 text-zinc-600`}>or {usd(level.yearlyUsd)} a year</p>
							<ul className={TOOL_LIST}>
								{level.tools.map((tool) => (
									<li key={tool} className={TOOL}>
										<Tick tone="quiet" className="mt-px size-5" />
										<span className="min-w-0">{tool}</span>
									</li>
								))}
							</ul>
						</li>
					))}
					{soonTools.length > 0 ? (
						<li className={PACK_CARD}>
							<h3 className={`${SUBHEAD} text-ink`}>Not on sale yet</h3>
							<p className={`${BODY} mt-2 text-zinc-600`}>
								A tool marked Soon is not tracked yet, so it has no pack to buy.
							</p>
							<ul className={TOOL_LIST}>
								{soonTools.map((tool) => (
									<li key={tool.id}>
										{tool.label}
										<SoonTag />
									</li>
								))}
							</ul>
						</li>
					) : null}
				</ul>
			) : null}

			{rows.length > 0 ? (
				<div className="mt-5 lg:mt-8">
					<LiftedRows ticked={false} items={rows} />
				</div>
			) : null}

			<p className={`${SMALL} mt-6 text-center text-zinc-600`}>Buy add-ons in the app, from your billing settings.</p>
		</div>
	);
}
