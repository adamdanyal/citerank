import type { ReactNode } from "react";
import { type AddOn, addOnsOnSale, SLOTS_PER_PACK, usd } from "@/data/product";
import { LiftedRows } from "../v2/kit";

const list = new Intl.ListFormat("en", { style: "long", type: "conjunction" });

/** Packs of extra tracking that cost the same, named together: "$15 a month for ChatGPT, Gemini and …". */
function slotLines(slots: AddOn[]): string[] {
	const prices = [...new Set(slots.map((addOn) => addOn.monthlyUsd ?? 0))].sort((a, b) => a - b);
	return prices.map((price) => {
		const tools = slots.filter((addOn) => addOn.monthlyUsd === price).map((addOn) => addOn.label);
		return `${usd(price)} a month for ${list.format(tools)}`;
	});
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

/* Each kind of add-on on one row: what it adds, then what it costs. A kind with nothing on sale is left out. */
export function AddOns() {
	const slots = addOnsOnSale("slots");
	const brand = addOnsOnSale("brand")[0];
	const aiUsage = addOnsOnSale("ai-usage");
	const storage = addOnsOnSale("storage");

	const rows: { title: string; body: ReactNode }[] = [];
	if (slots.length > 0) {
		rows.push({
			title: "More tracking on one AI tool",
			body: (
				<Lines
					lines={slotLines(slots)}
					note={`Each pack adds ${SLOTS_PER_PACK} tracked questions on that AI tool, asked once a day. A year costs ten months.`}
				/>
			),
		});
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
					note="One payment each. 5x is five times Starter’s AI usage."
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

	return <LiftedRows ticked={false} items={rows} />;
}
