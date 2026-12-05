import { CARD_LIFT, PILL_QUIET, SMALL } from "@/components/citerank/v2/kit";
import { REPORT_SAMPLE } from "@/data/report";

/* The report's first page as HTML: its four opening figures, with made-up values and a tag that says so. */
export function SampleReport() {
	return (
		<figure className={`${CARD_LIFT} overflow-hidden`}>
			<figcaption className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 sm:px-8">
				<span className="font-medium text-ink">Page 1 of 4: where you stand</span>
				<span className={PILL_QUIET}>Sample figures</span>
			</figcaption>
			{/* The gaps show the grey behind the cells, which draws a hairline between them at any number of columns. */}
			<dl className="grid grid-cols-[minmax(0,1fr)] gap-px border-t border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-4">
				{REPORT_SAMPLE.map((figure) => (
					<div key={figure.label} className="min-w-0 bg-white px-6 py-6 sm:px-8">
						<dt className={`${SMALL} text-zinc-600`}>{figure.label}</dt>
						<dd className="mt-1 font-heading text-[1.75rem] leading-[1.15] font-bold tracking-[-0.02em] text-ink tabular-nums">
							{figure.value}
						</dd>
						<dd className={`${SMALL} mt-1 text-zinc-600`}>{figure.note}</dd>
					</div>
				))}
			</dl>
		</figure>
	);
}
