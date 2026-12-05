import { BODY, CARD_LIFT, SMALL } from "@/components/citerank/v2/kit";
import type { GlanceRow } from "@/data/integrations";

/** An integration's facts, a row each on one lifted card: what the row is about, then the answer. */
export function GlanceTable({ rows }: { rows: GlanceRow[] }) {
	return (
		<dl className={`${CARD_LIFT} max-w-[88ch] px-6 sm:px-8`}>
			{rows.map((row) => (
				<div
					key={row.label}
					className="grid gap-x-8 gap-y-1 border-t border-zinc-200 py-5 first:border-t-0 sm:grid-cols-12"
				>
					<dt className={`${SMALL} pt-0.5 font-medium text-ink sm:col-span-4`}>{row.label}</dt>
					<dd className={`${BODY} min-w-0 text-zinc-700 sm:col-span-8`}>{row.value}</dd>
				</div>
			))}
		</dl>
	);
}
