import { Check } from "lucide-react";
import { StackedReportForm } from "@/components/report/quick-form";
import { EXAMPLE_REPORT_PATH, HOME_REPORT_ID } from "@/lib/report";

/* What the free report holds, as the box beside it says before a website is typed. */
const GETS = [
	"Up to 25 buyer questions asked in ChatGPT, Gemini and Google’s AI",
	"Your visibility score, the competitors AI names and the sites it cites",
	"What to fix first, free and ready in minutes",
];

/*
 * The free report's offer in one card: the question, what the report holds
 * and the website field on white, and the first page of the example report on
 * the brand's colour. The home page shows it before its questions, and the
 * window that opens over the page shows the same card.
 */
export function ReportPitch({
	place,
	headingId,
	onStart,
}: {
	/** Names this card in what we keep of where a request came from. */
	place: string;
	headingId: string;
	/** Told when a website is on its way to the report's steps. */
	onStart?: () => void;
}) {
	return (
		<div className="grid overflow-hidden rounded-[22px] bg-white text-left ring-1 ring-zinc-200 md:grid-cols-2">
			<div className="p-6 sm:p-9">
				<h2
					id={headingId}
					className="max-w-[18ch] text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-zinc-950 sm:text-[2.125rem]"
				>
					Is AI recommending your brand?
				</h2>
				<p className="mt-6 text-[13px] font-medium text-zinc-950">In your free report</p>
				<ul className="mt-2.5 space-y-2.5">
					{GETS.map((line) => (
						<li key={line} className="flex gap-2.5 text-sm/5 text-zinc-700">
							<span
								aria-hidden="true"
								className="mt-px grid size-[18px] shrink-0 place-items-center rounded-full bg-blue-600 text-white"
							>
								<Check className="size-3" strokeWidth={3} />
							</span>
							<span className="min-w-0 text-pretty">{line}</span>
						</li>
					))}
				</ul>
				<div className="mt-7">
					<StackedReportForm place={place} onStart={onStart} />
				</div>
			</div>
			<a
				href={EXAMPLE_REPORT_PATH}
				className="relative overflow-hidden bg-blue-600 bg-gradient-to-br from-blue-500 to-blue-700 max-md:hidden"
			>
				<span className="sr-only">See an example report</span>
				<img
					src="/report/example-cover.jpg"
					alt=""
					width={760}
					height={1075}
					loading="lazy"
					decoding="async"
					className="absolute top-10 left-1/2 w-[76%] max-w-none -translate-x-1/2 rotate-[4deg] rounded-md shadow-[0_30px_60px_-20px_rgb(26_25_23/0.6)]"
				/>
			</a>
		</div>
	);
}

/* The offer as a part of the home page, before the questions. */
export function ReportOffer() {
	return (
		<section id={HOME_REPORT_ID} data-cta="home-report" className="border-t border-zinc-200/80 bg-zinc-50/70">
			<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 lg:py-20">
				<ReportPitch place="home-report" headingId="home-report-head" />
			</div>
		</section>
	);
}
