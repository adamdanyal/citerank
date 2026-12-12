import { ACTION, FOCUS, SMALL } from "@/components/citerank/v2/kit";
import { ScoreCard } from "@/components/report/online/status";
import { EXAMPLE_REPORT } from "@/data/report-example";
import { EXAMPLE_REPORT_PATH } from "@/lib/report";
import { STATUS } from "@/lib/report-card/copy";

/*
 * The example report's opening, drawn still and cut to one height: the whole
 * block is one link to the full example. What it shows is the report's own
 * parts with the example's figures, so it can never drift from the real page.
 */
export function ExamplePreview() {
	const card = EXAMPLE_REPORT;
	return (
		<a
			href={EXAMPLE_REPORT_PATH}
			className={`group relative block overflow-hidden rounded-card bg-paper-2 ring-1 ring-zinc-200 ${FOCUS}`}
		>
			<span className="sr-only">Open the example report for Brewline Coffee, a made-up coffee shop</span>
			{/* Cut below the score's own sentence, so the dial and what it means are whole and the figures under them fade out. */}
			<div aria-hidden="true" className="pointer-events-none max-h-[41rem] overflow-hidden px-5 pt-8 sm:px-10 sm:pt-12">
				<div className="mx-auto max-w-[52rem]">
					<p className="font-heading text-display-s leading-[1.06] font-bold tracking-[-0.02em] text-balance text-ink">
						{STATUS.title(card.companyName)}
					</p>
					<div className="mt-8">
						<ScoreCard card={card} />
					</div>
				</div>
			</div>
			{/* The cut edge fades into the panel's own paper, and the button stands on it. */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-paper-2 from-45% to-transparent"
			/>
			<div aria-hidden="true" className="absolute inset-x-0 bottom-7 flex flex-col items-center gap-3 px-5">
				<span className={`${ACTION} transition-colors group-hover:bg-blue-700`}>Open the example report</span>
				<span className={`${SMALL} text-zinc-700`}>Made-up figures for a made-up coffee shop</span>
			</div>
		</a>
	);
}
